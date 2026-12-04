import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildSlackPayload, GET, parseFeedback, POST, resetRateLimit } from '../api/feedback.js';

const valid = {
  kind: 'content',
  message: '訳が少し違う気がします',
  page: '/topics/topic-venus-day?s=2',
  topicId: 'topic-venus-day',
  topicTitle: '金星の1日は1年よりも長い',
  sentenceOrder: 2,
  sentenceText: 'However, it travels around the Sun in just 225 Earth days.',
};

function request(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://curio.example/api/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('parseFeedback', () => {
  it('accepts a valid report and trims the message', () => {
    expect(parseFeedback({ ...valid, message: '  hi  ' })).toMatchObject({
      kind: 'content',
      message: 'hi',
      topicId: 'topic-venus-day',
      sentenceOrder: 2,
    });
  });

  it('rejects bad kinds, empty or long messages, and odd ids', () => {
    expect(parseFeedback({ ...valid, kind: 'other' })).toBeNull();
    expect(parseFeedback({ ...valid, message: '   ' })).toBeNull();
    expect(parseFeedback({ ...valid, message: 'a'.repeat(2001) })).toBeNull();
    expect(parseFeedback({ ...valid, topicId: '../x' })).toBeNull();
    expect(parseFeedback({ ...valid, page: 'https://evil.example' })).toBeNull();
    expect(parseFeedback(null)).toBeNull();
  });

  it('flags the honeypot field as spam', () => {
    expect(parseFeedback({ ...valid, website: 'http://spam' })).toBe('spam');
  });
});

describe('buildSlackPayload', () => {
  it('links the article and escapes Slack markup', () => {
    const input = parseFeedback({ ...valid, message: '<!channel> & co' });
    if (!input || input === 'spam') throw new Error('expected valid input');
    const payload = buildSlackPayload(input, 'https://curio.example');
    const text = JSON.stringify(payload);
    expect(text).toContain('&lt;!channel&gt; &amp; co');
    expect(text).not.toContain('<!channel>');
    expect(text).toContain('<https://curio.example/topics/topic-venus-day?s=2|');
    expect(payload.blocks[0]).toMatchObject({ text: { text: '📝 記事の誤り' } });
  });
});

describe('POST /api/feedback', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    resetRateLimit();
    vi.stubEnv('SLACK_WEBHOOK_URL', 'https://hooks.slack.example/T/B/X');
    fetchMock.mockReset().mockResolvedValue(new Response('ok', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('posts to the webhook and answers ok', async () => {
    const res = await POST(request(valid));
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0][0]).toBe('https://hooks.slack.example/T/B/X');
  });

  it('answers 503 when the webhook is not configured', async () => {
    vi.stubEnv('SLACK_WEBHOOK_URL', '');
    expect((await POST(request(valid))).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rejects invalid JSON, invalid input and other origins', async () => {
    expect((await POST(request('{nope'))).status).toBe(400);
    expect((await POST(request({ ...valid, kind: 'x' }))).status).toBe(400);
    expect((await POST(request(valid, { Origin: 'https://evil.example' }))).status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('silently drops honeypot submissions', async () => {
    const res = await POST(request({ ...valid, website: 'x' }));
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rate limits a client after five posts', async () => {
    const headers = { 'X-Forwarded-For': '203.0.113.7' };
    for (let i = 0; i < 5; i++) {
      expect((await POST(request(valid, headers))).status).toBe(200);
    }
    expect((await POST(request(valid, headers))).status).toBe(429);
  });

  it('answers 502 when Slack fails', async () => {
    fetchMock.mockResolvedValue(new Response('no', { status: 500 }));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect((await POST(request(valid))).status).toBe(502);
  });
});

describe('GET /api/feedback', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('reports availability without exposing the webhook URL', async () => {
    vi.stubEnv('SLACK_WEBHOOK_URL', 'https://hooks.slack.example/T/B/X');
    const on = await GET().text();
    expect(JSON.parse(on)).toEqual({ available: true });
    expect(on).not.toContain('hooks.slack');

    vi.stubEnv('SLACK_WEBHOOK_URL', '');
    expect(await GET().json()).toEqual({ available: false });
  });
});
