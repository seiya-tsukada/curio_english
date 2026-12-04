/**
 * POST /api/feedback — forwards in-app feedback to Slack via an Incoming Webhook.
 * GET  /api/feedback — { available } so the app can show "準備中" until it is set up.
 *
 * Env: SLACK_WEBHOOK_URL (Vercel project settings). Without it GET reports
 * available: false and POST answers 503.
 *
 * The webhook URL must never reach the browser, which is why this hop exists.
 *
 * Plain JavaScript on purpose: Vercel compiles .ts functions with the project's
 * `typescript` package, and TypeScript 7 no longer ships the JS compiler API.
 * Types are given in JSDoc and checked by `npm run typecheck` (checkJs).
 */

/** @typedef {'content' | 'bug' | 'idea'} FeedbackKind */

/** @type {readonly FeedbackKind[]} */
export const FEEDBACK_KINDS = ['content', 'bug', 'idea'];

export const MESSAGE_MAX_LENGTH = 2000;
const BODY_MAX_BYTES = 10_000;
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };

/**
 * @typedef {object} FeedbackInput
 * @property {FeedbackKind} kind
 * @property {string} message
 * @property {string} page
 * @property {string} [topicId]
 * @property {string} [topicTitle]
 * @property {number} [sentenceOrder]
 * @property {string} [sentenceText]
 */

/** @type {Record<FeedbackKind, string>} */
const KIND_LABELS = {
  content: '📝 記事の誤り',
  bug: '🐞 不具合',
  idea: '💬 ご意見・要望',
};

/**
 * @param {unknown} value
 * @param {number} max
 * @returns {string | undefined}
 */
function optionalString(value, max) {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : undefined;
}

/**
 * Validates the request body. Returns null for invalid input, and 'spam' when
 * the honeypot field (invisible to people) was filled in by a bot.
 *
 * @param {unknown} body
 * @returns {FeedbackInput | 'spam' | null}
 */
export function parseFeedback(body) {
  if (!body || typeof body !== 'object') return null;
  const data = /** @type {Record<string, unknown>} */ (body);

  if (typeof data.website === 'string' && data.website !== '') return 'spam';

  const kind = /** @type {FeedbackKind} */ (data.kind);
  if (!FEEDBACK_KINDS.includes(kind)) return null;

  const message = typeof data.message === 'string' ? data.message.trim() : '';
  if (!message || message.length > MESSAGE_MAX_LENGTH) return null;

  const page = optionalString(data.page, 300) ?? '/';
  if (!page.startsWith('/')) return null;

  const topicId = optionalString(data.topicId, 100);
  if (topicId && !/^[a-z0-9-]+$/.test(topicId)) return null;

  const order = data.sentenceOrder;
  const sentenceOrder =
    typeof order === 'number' && Number.isInteger(order) && order >= 1 && order <= 20
      ? order
      : undefined;

  return {
    kind,
    message,
    page,
    topicId,
    topicTitle: optionalString(data.topicTitle, 200),
    sentenceOrder,
    sentenceText: optionalString(data.sentenceText, 500),
  };
}

/**
 * Escapes the three characters Slack treats as markup in mrkdwn text.
 * @param {string} text
 */
function escapeSlack(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** @param {string} text */
function quote(text) {
  return escapeSlack(text)
    .split('\n')
    .map((line) => `>${line}`)
    .join('\n');
}

/**
 * @param {FeedbackInput} input
 * @param {string} siteOrigin
 * @param {Date} [now]
 */
export function buildSlackPayload(input, siteOrigin, now = new Date()) {
  const label = KIND_LABELS[input.kind];
  const sentAt = now.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });

  /** @type {string[]} */
  const details = [];
  if (input.topicId) {
    const query = input.sentenceOrder && input.sentenceOrder > 1 ? `?s=${input.sentenceOrder}` : '';
    const url = `${siteOrigin}/topics/${input.topicId}${query}`;
    const title = escapeSlack(input.topicTitle ?? input.topicId);
    const order = input.sentenceOrder ? `（${input.sentenceOrder}文目）` : '';
    details.push(`*記事:* <${url}|${title}>${order}  \`${input.topicId}\``);
  }
  if (input.sentenceText) {
    details.push(`*文:* ${escapeSlack(input.sentenceText)}`);
  }
  details.push(`*ページ:* ${escapeSlack(input.page)}　*送信:* ${sentAt}`);

  return {
    // Shown in notifications and as a fallback for clients without blocks.
    text: `${label}: ${escapeSlack(input.message.slice(0, 100))}`,
    blocks: [
      { type: 'header', text: { type: 'plain_text', text: label, emoji: true } },
      { type: 'section', text: { type: 'mrkdwn', text: quote(input.message) } },
      {
        type: 'context',
        elements: details.map((text) => ({ type: 'mrkdwn', text })),
      },
    ],
  };
}

// Best effort only: the map lives per function instance, which is enough to
// stop a single client from flooding the channel.
/** @type {Map<string, number[]>} */
const recentByClient = new Map();

/**
 * @param {string} clientKey
 * @param {number} [now]
 * @returns {boolean}
 */
export function isRateLimited(clientKey, now = Date.now()) {
  const since = now - RATE_LIMIT.windowMs;
  const recent = (recentByClient.get(clientKey) ?? []).filter((t) => t > since);
  if (recent.length >= RATE_LIMIT.max) {
    recentByClient.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  recentByClient.set(clientKey, recent);
  return false;
}

export function resetRateLimit() {
  recentByClient.clear();
}

/**
 * @param {number} status
 * @param {Record<string, unknown>} body
 */
function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

/**
 * GET /api/feedback — tells the app whether sending is switched on, so the
 * buttons can show "準備中" until SLACK_WEBHOOK_URL is set. Never reveals the URL.
 * @returns {Response}
 */
export function GET() {
  return json(200, { available: Boolean(process.env.SLACK_WEBHOOK_URL) });
}

/**
 * @param {Request} request
 * @returns {Promise<Response>}
 */
export async function POST(request) {
  const requestUrl = new URL(request.url);

  // Only accept posts from our own pages.
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== requestUrl.host) {
    return json(403, { error: 'forbidden' });
  }

  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (!webhookUrl) return json(503, { error: 'unavailable' });

  const raw = await request.text();
  if (raw.length > BODY_MAX_BYTES) return json(413, { error: 'too_large' });

  /** @type {unknown} */
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: 'invalid' });
  }

  const input = parseFeedback(body);
  if (input === 'spam') return json(200, { ok: true });
  if (!input) return json(400, { error: 'invalid' });

  const clientKey = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(clientKey)) return json(429, { error: 'rate_limited' });

  const slackResponse = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildSlackPayload(input, requestUrl.origin)),
  }).catch(() => null);

  if (!slackResponse?.ok) {
    console.error('Slack webhook failed', slackResponse?.status);
    return json(502, { error: 'upstream' });
  }
  return json(200, { ok: true });
}
