"""OpenRouter (OpenAI-compatible Chat Completions). Auth: OPENROUTER_API_KEY.

The default model is OpenRouter's `~deepseek/deepseek-flash-latest` alias, which
OpenRouter points at the newest DeepSeek Flash release, so new versions are
picked up without changing anything here. Pin a dated slug (for example
`deepseek/deepseek-v4.1-flash-1214`) in LLM_MODEL to stop following updates.

`web_search=True` turns on OpenRouter's web plugin: search results are added to
the prompt, so the model can check facts against current pages.
"""

from __future__ import annotations

import os
from typing import Any

import openai

from llm import GenerationError, T

DEFAULT_MODEL = "~deepseek/deepseek-flash-latest"
BASE_URL = "https://openrouter.ai/api/v1"
WEB_SEARCH_RESULTS = 5


def strict_json_schema(schema: dict[str, Any]) -> dict[str, Any]:
    """Pydantic's JSON schema, tightened for strict structured outputs."""

    def tighten(node: Any) -> None:
        if isinstance(node, dict):
            if node.get("type") == "object":
                node["additionalProperties"] = False
                node["required"] = list(node.get("properties", {}))
            node.pop("title", None)
            node.pop("default", None)
            for value in node.values():
                tighten(value)
        elif isinstance(node, list):
            for value in node:
                tighten(value)

    tighten(schema)
    return schema


class Provider:
    name = "openrouter"
    supports_web_search = True

    def __init__(self, model: str | None = None) -> None:
        self.model = model or DEFAULT_MODEL

    def generate(self, prompt: str, schema: type[T], *, web_search: bool = False) -> T:
        api_key = os.environ.get("OPENROUTER_API_KEY")
        if not api_key:
            raise GenerationError("Set OPENROUTER_API_KEY to use the openrouter provider")

        extra_body: dict[str, Any] = {
            # Only route to hosts that honour the JSON schema below.
            "provider": {"require_parameters": True},
        }
        if web_search:
            extra_body["plugins"] = [{"id": "web", "max_results": WEB_SEARCH_RESULTS}]

        try:
            response = openai.OpenAI(base_url=BASE_URL, api_key=api_key).chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                response_format={
                    "type": "json_schema",
                    "json_schema": {
                        "name": schema.__name__,
                        "strict": True,
                        "schema": strict_json_schema(schema.model_json_schema()),
                    },
                },
                extra_body=extra_body,
                extra_headers={"X-Title": "Curio content pipeline"},
            )
        except openai.OpenAIError as error:
            raise GenerationError(f"OpenRouter API error: {error}") from error

        if not response.choices:
            raise GenerationError("OpenRouter returned no choices")
        message = response.choices[0].message
        if getattr(message, "refusal", None):
            raise GenerationError(f"The model declined the request: {message.refusal}")
        try:
            return schema.model_validate_json(message.content or "")
        except ValueError as error:
            raise GenerationError(
                f"Could not parse the response of {response.model} "
                f"(finish_reason: {response.choices[0].finish_reason}): {error}"
            ) from error
