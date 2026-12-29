import { setTimeout as sleep } from 'node:timers/promises';

/** Says who reads and where to complain. */
const USER_AGENT = 'Mozilla/5.0 (compatible; TramaBot/1.0; +https://github.com/eduair94/trama)';

/** The official gazette still writes in Latin-1, and says so in its header. */
const charsetOf = (response: Response) => /charset=["']?([\w-]+)/i.exec(response.headers.get('content-type') ?? '')?.[1] ?? 'utf-8';

/** A page that did not come, with the seconds the site asks to wait when it says so. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly wait?: number,
    readonly reason = '',
  ) {
    super(`HTTP ${status}${reason && ` (${reason})`}`);
  }
}

/** A no, and not a site that is busy or down: asking again would not change it. */
export const isRefusal = (error: unknown) => error instanceof HttpError && error.status < 500 && error.status !== 429;

/** Why a site says no, when it does: the wall of Cloudflare, or the code that an API gives. */
async function reasonOf(response: Response) {
  const wall = response.headers.get('cf-mitigated');
  if (wall) return `Cloudflare: ${wall}`;
  const { error } = ((await response.json().catch(() => undefined)) ?? {}) as { error?: { code?: unknown } };
  return typeof error?.code === 'string' ? error.code.slice(0, 60) : '';
}
async function request(url: string, init: RequestInit = {}, timeout = 25_000) {
  const response = await fetch(url, {
    ...init,
    headers: { 'User-Agent': USER_AGENT, 'Accept-Language': 'es-UY,es;q=0.9', ...init.headers },
    signal: AbortSignal.timeout(timeout),
  });
  const isSentOn = init.redirect === 'manual' && response.status >= 300 && response.status < 400;
  if (!response.ok && !isSentOn)
    throw new HttpError(response.status, Number(response.headers.get('retry-after')) || undefined, await reasonOf(response));
  return response;
}
/** What an address gives, for who does not know yet whether it is a page or a file. `to`: where it sends whoever asked with `redirect: 'manual'`. */
export async function fetchDocument(url: string, init?: RequestInit, timeout?: number) {
  const response = await request(url, init, timeout);
  const bytes = await response.arrayBuffer();
  // Header bytes arrive one by one, and some sites send the accents of an address as they are.
  const to = response.headers.get('location');
  return { bytes, to: to && Buffer.from(to, 'latin1').toString(), text: () => new TextDecoder(charsetOf(response)).decode(bytes) };
}
export const fetchText = async (url: string, init?: RequestInit, timeout?: number) => (await fetchDocument(url, init, timeout)).text();
export const fetchBytes = async (url: string) => (await request(url)).arrayBuffer();
export const fetchJson = async <T>(url: string, init?: RequestInit, timeout?: number) =>
  JSON.parse(await fetchText(url, init, timeout)) as T;

/** Asks up to twice more for what did not come in time: one slow answer must not lose the hours of reading around it. */
export async function patiently<T>(ask: () => Promise<T>, pause: (ms: number) => Promise<unknown> = sleep): Promise<T> {
  for (const seconds of [5, 30])
    try {
      return await ask();
    } catch (error) {
      if (isRefusal(error)) throw error;
      const wait = error instanceof HttpError ? (error.wait ?? 0) : 0;
      if (wait > 120) throw error;
      await pause(Math.max(seconds, wait) * 1000);
    }
  return ask();
}

/** Runs `work` over `items` with at most `limit` at a time. */
export async function mapLimit<T, R>(items: T[], limit: number, work: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const lane = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await work(items[index]!);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, lane));
  return results;
}
