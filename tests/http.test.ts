import { afterEach, describe, expect, it, vi } from 'vitest';
import { HttpError, fetchText, patiently } from '@/pipeline/http';

/** Fails with each error in turn, and then answers. */
function site(...errors: Error[]) {
  const waits: number[] = [];
  let asked = 0;
  const ask = async () => {
    const error = errors[asked++];
    if (error) throw error;
    return 'texto';
  };
  return { waits, asked: () => asked, read: () => patiently(ask, async (ms) => waits.push(ms / 1000)) };
}

describe('patiently', () => {
  it('asks again when an answer is late, and gives what came', async () => {
    const { read, waits } = site(new DOMException('late', 'TimeoutError'), new HttpError(503));
    expect(await read()).toBe('texto');
    expect(waits).toEqual([5, 30]);
  });
  it('gives up after the third time', async () => {
    const { read, asked } = site(...Array.from({ length: 4 }, () => new HttpError(502)));
    await expect(read()).rejects.toThrow('HTTP 502');
    expect(asked()).toBe(3);
  });
  it('does not insist on a no', async () => {
    const { read, asked } = site(new HttpError(403));
    await expect(read()).rejects.toThrow('HTTP 403');
    expect(asked()).toBe(1);
  });
  it('waits what the site asks, unless it is for another day', async () => {
    const busy = site(new HttpError(429, 60));
    expect(await busy.read()).toBe('texto');
    expect(busy.waits).toEqual([60]);
    await expect(site(new HttpError(429, 3600)).read()).rejects.toThrow('HTTP 429');
  });
});

describe('a site that says no', () => {
  afterEach(() => vi.unstubAllGlobals());
  it.each([
    [Response.json({ error: { code: 'device_verification_required' } }, { status: 403 }), 'HTTP 403 (device_verification_required)'],
    [new Response('<html>', { status: 403, headers: { 'cf-mitigated': 'challenge' } }), 'HTTP 403 (Cloudflare: challenge)'],
    [new Response('No', { status: 500 }), 'HTTP 500'],
    [Response.json(null, { status: 404 }), 'HTTP 404'],
  ])('tells why when it does (%#)', async (answer, message) => {
    vi.stubGlobal('fetch', async () => answer);
    await expect(fetchText('https://sitio.example/')).rejects.toMatchObject({ message });
  });
});
