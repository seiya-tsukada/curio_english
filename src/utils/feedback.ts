import type { FeedbackKind } from '../../api/feedback.js';

export type { FeedbackKind };
export { MESSAGE_MAX_LENGTH } from '../../api/feedback.js';

/** What the user was looking at, attached to the report automatically. */
export interface FeedbackContext {
  topicId: string;
  topicTitle: string;
  sentenceOrder?: number;
  sentenceText?: string;
}

export type FeedbackResult = 'ok' | 'unavailable' | 'rate_limited' | 'error';

export type FeedbackAvailability = 'checking' | 'available' | 'unavailable';

let availabilityRequest: Promise<boolean> | null = null;

/**
 * Asks the server once per page load whether sending is switched on
 * (SLACK_WEBHOOK_URL set). Anything unexpected — including `npm run dev`,
 * where /api does not exist — counts as unavailable.
 */
export function fetchFeedbackAvailable(): Promise<boolean> {
  availabilityRequest ??= fetch('/api/feedback', { headers: { Accept: 'application/json' } })
    .then((response) => (response.ok ? response.json() : null))
    .then((data: unknown) => (data as { available?: unknown } | null)?.available === true)
    .catch(() => false);
  return availabilityRequest;
}

/** For tests: forget the cached answer. */
export function resetFeedbackAvailability(): void {
  availabilityRequest = null;
}

export async function sendFeedback(
  kind: FeedbackKind,
  message: string,
  context?: FeedbackContext,
  honeypot = ''
): Promise<FeedbackResult> {
  try {
    const response = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind,
        message,
        page: window.location.pathname + window.location.search,
        ...context,
        website: honeypot,
      }),
    });
    if (response.ok) return 'ok';
    if (response.status === 503) return 'unavailable';
    if (response.status === 429) return 'rate_limited';
    return 'error';
  } catch {
    return 'error';
  }
}
