import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchFeedbackAvailable, resetFeedbackAvailability } from './feedback';

function stubFetch(response: Response | Error) {
  const fn = vi.fn(() => (response instanceof Error ? Promise.reject(response) : Promise.resolve(response)));
  vi.stubGlobal('fetch', fn);
  return fn;
}

describe('fetchFeedbackAvailable', () => {
  afterEach(() => {
    resetFeedbackAvailability();
    vi.unstubAllGlobals();
  });

  it('is true only when the API says available: true', async () => {
    stubFetch(new Response('{"available":true}', { status: 200 }));
    expect(await fetchFeedbackAvailable()).toBe(true);
  });

  it('is false when the webhook is not configured', async () => {
    stubFetch(new Response('{"available":false}', { status: 200 }));
    expect(await fetchFeedbackAvailable()).toBe(false);
  });

  it('is false without the API (dev server serves index.html), on errors and on network failure', async () => {
    stubFetch(new Response('<!doctype html>', { status: 200 }));
    expect(await fetchFeedbackAvailable()).toBe(false);
    resetFeedbackAvailability();
    stubFetch(new Response('nope', { status: 404 }));
    expect(await fetchFeedbackAvailable()).toBe(false);
    resetFeedbackAvailability();
    stubFetch(new Error('offline'));
    expect(await fetchFeedbackAvailable()).toBe(false);
  });

  it('asks the server only once per page load', async () => {
    const fn = stubFetch(new Response('{"available":true}', { status: 200 }));
    await Promise.all([fetchFeedbackAvailable(), fetchFeedbackAvailable()]);
    expect(fn).toHaveBeenCalledOnce();
  });
});
