# /// script
# requires-python = ">=3.12"
# dependencies = [
#     "pydantic>=2.14,<3",
#     "openai>=3.60,<4",
# ]
# ///
"""Fact-check one topic and decide whether it can be published without review.

    uv run scripts/verify_topic.py content/topics/topic-<slug>.json
                                   [--report PATH] [--provider NAME] [--model NAME]

Two kinds of checks:

- Mechanical: every vocabulary word appears in its English sentence.
- Facts and translation: an LLM with web search checks each sentence (English,
  extra info, and the Japanese translation) and cites the pages it relied on.

The topic passes only if every check passes (sentences that are common
knowledge pass without a source) and at least one source was cited. The result is written as Markdown (for the pull request) and,
on GitHub Actions, as the `verdict` output: `pass` or `review`.

The LLM is VERIFY_PROVIDER/VERIFY_MODEL, falling back to LLM_PROVIDER/LLM_MODEL
(default: OpenRouter with the latest DeepSeek Flash). Use a different model from
the generator to get a second opinion. The provider must support web search.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, Field

from llm import GenerationError, get_provider, supports_web_search

Verdict = Literal["ok", "doubtful", "wrong"]


class SentenceCheck(BaseModel):
    sentence: int = Field(description="1-based sentence number")
    verdict: Verdict = Field(
        description="ok = supported by sources or standard textbook knowledge, nothing contradicts it, "
        "and the Japanese matches; doubtful = a specific claim that cannot be confirmed, a myth, disputed or "
        "outdated; wrong = contradicted by sources"
    )
    issue: str = Field(
        description='Written in Japanese. For doubtful/wrong: what is wrong or doubtful. '
        'For ok: "" or a short note on a minor point that does not need fixing.'
    )
    sources: list[str] = Field(description="URLs of the pages that support or contradict the claims")


class Verification(BaseModel):
    sentences: list[SentenceCheck]
    summary: str = Field(description="One or two sentences on the topic as a whole, written in Japanese")


VERDICT_LABELS = {"ok": "✅ OK", "doubtful": "⚠️ 要確認", "wrong": "❌ 誤り"}


def vocabulary_issues(topic: dict) -> list[str]:
    """Vocabulary words that do not appear in their sentence."""
    issues = []
    for index, sentence in enumerate(topic["sentences"], start=1):
        for item in sentence["vocabulary"]:
            pattern = r"(?<![A-Za-z])" + re.escape(item["word"]) + r"(?![A-Za-z])"
            if not re.search(pattern, sentence["english"], flags=re.IGNORECASE):
                issues.append(f'文{index}: 単語 "{item["word"]}" が英文に含まれていません')
    return issues


def build_prompt(topic: dict) -> str:
    sentences = "\n\n".join(
        f"""Sentence {index}
- English: {s['english']}
- Japanese: {s['japanese']}
- Extra info (English): {s['additionalInfoEn']}
- Extra info (Japanese): {s['additionalInfoJa']}"""
        for index, s in enumerate(topic["sentences"], start=1)
    )
    return f"""You are a careful fact-checker for Curio, an English reading app for Japanese learners.
Your job is to catch real errors, not to demand a citation for every everyday detail.

Check the topic "{topic['titleEn']}" ({topic['titleJa']}) sentence by sentence. For each sentence:
1. Check every factual claim in the English sentence and its extra info against the web search results and reliable sources (encyclopedias, official sites, academic or major news sources). Numbers, dates, names and records must match.
2. For quotes, check that the person really said it (misattributed and invented quotes are common).
3. Check that the Japanese says the same thing as the English.

Write "issue" and "summary" in Japanese (日本語で書くこと).

How to judge:
- "ok": the sentence is supported by the sources, OR it is standard, widely accepted knowledge (what a textbook or encyclopedia would say) and nothing in the sources contradicts it. A detail that is not spelled out in the search results is still "ok" when it is common knowledge (for example, that a charging coil is made of copper wire, or that some energy is lost as heat). You may add a short note in "issue" for a minor point.
- "doubtful": only for a SPECIFIC claim you cannot confirm and that is not common knowledge (numbers, dates, names, records, "first/largest/only" claims, who said a quote), for popular myths, and for disputed or outdated claims.
- "wrong": sources contradict it, or the Japanese says something different from the English.
Cite the URLs you relied on whenever you have them; a common-knowledge sentence may have none. Return exactly {len(topic['sentences'])} entries, one per sentence, in order.

{sentences}"""


def verify(topic: dict, provider: str | None, model: str | None) -> tuple[bool, str, str]:
    """Returns (passed, report markdown, model used)."""
    llm = get_provider(provider, model)
    if not supports_web_search(llm):
        raise GenerationError(f"The {llm.name} provider has no web search; use openrouter for verification")
    result = llm.generate(build_prompt(topic), Verification, web_search=True)

    checks = {check.sentence: check for check in result.sentences}
    problems = vocabulary_issues(topic)
    rows = []
    for index, sentence in enumerate(topic["sentences"], start=1):
        check = checks.get(index)
        if check is None:
            problems.append(f"文{index}: 事実確認の結果がありません")
            rows.append(f"| {index} | ❔ 未確認 | {sentence['english']} | | |")
            continue
        if check.verdict != "ok":
            problems.append(f"文{index}: {check.issue or VERDICT_LABELS[check.verdict]}")
        sources = " ".join(f"[{n}]({url})" for n, url in enumerate(check.sources, start=1))
        issue = check.issue.replace("|", "\\|").replace("\n", " ")
        rows.append(f"| {index} | {VERDICT_LABELS[check.verdict]} | {sentence['english']} | {issue} | {sources} |")

    if not any(check.sources for check in result.sentences):
        problems.append("どの文にも出典がありません（ウェブ検索の結果を使えていない可能性があります）")

    passed = not problems
    used = f"{llm.name}/{llm.model}"
    report = "\n".join(
        [
            "### 自動の事実確認",
            "",
            f"**判定: {'✅ 問題なし' if passed else '⚠️ 要確認（人の確認が必要です）'}**",
            "",
            f"{result.summary}",
            "",
            *([*(f"- {p}" for p in problems), ""] if problems else []),
            "| 文 | 判定 | 英文 | 指摘 | 出典 |",
            "| --- | --- | --- | --- | --- |",
            *rows,
            "",
            f"確認したモデル: `{used}`（ウェブ検索あり）",
        ]
    )
    return passed, report, used


def write_github_output(values: dict[str, str]) -> None:
    path = os.environ.get("GITHUB_OUTPUT")
    if not path:
        return
    with open(path, "a", encoding="utf-8") as f:
        for key, value in values.items():
            f.write(f"{key}={value}\n")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("topic", type=Path, help="path to content/topics/topic-<slug>.json")
    parser.add_argument("--report", type=Path, help="write the Markdown report here (default: print it)")
    parser.add_argument("--provider", help="default: $VERIFY_PROVIDER, $LLM_PROVIDER or openrouter")
    parser.add_argument("--model", help="default: $VERIFY_MODEL, $LLM_MODEL or the provider's default")
    args = parser.parse_args()

    topic = json.loads(args.topic.read_text(encoding="utf-8"))
    provider = args.provider or os.environ.get("VERIFY_PROVIDER") or None
    model = args.model or os.environ.get("VERIFY_MODEL") or None
    generator = os.environ.get("LLM_PROVIDER") or "openrouter"
    if provider and provider != generator:
        # LLM_MODEL names a model of the generator's provider, not this one.
        os.environ.pop("LLM_MODEL", None)
    print(f"Verifying {topic['id']}...")
    passed, report, used = verify(topic, provider, model)

    if args.report:
        args.report.write_text(report + "\n", encoding="utf-8")
    else:
        print(report)
    print(f"Verdict: {'pass' if passed else 'review'} ({used})")
    write_github_output({"verdict": "pass" if passed else "review"})
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except RuntimeError as error:  # includes GenerationError
        print(f"error: {error}", file=sys.stderr)
        sys.exit(1)
