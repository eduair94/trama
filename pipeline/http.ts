/** Says who reads and where to complain. */
const USER_AGENT = 'Mozilla/5.0 (compatible; TramaBot/1.0; +https://github.com/eduair94/trama)';

/** The official gazette still writes in Latin-1, and says so in its header. */
const charsetOf = (response: Response) => /charset=["']?([\w-]+)/i.exec(response.headers.get('content-type') ?? '')?.[1] ?? 'utf-8';

/** A page that did not come, with the seconds the site asks to wait when it says so. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly wait?: number,
  ) {
    super(`HTTP ${status}`);
  }
}

async function request(url: string, init: RequestInit = {}, timeout = 25_000) {
  const response = await fetch(url, {
    ...init,
    headers: { 'User-Agent': USER_AGENT, 'Accept-Language': 'es-UY,es;q=0.9', ...init.headers },
    signal: AbortSignal.timeout(timeout),
  });
  if (!response.ok) throw new HttpError(response.status, Number(response.headers.get('retry-after')) || undefined);
  return response;
}
/** What an address gives, for who does not know yet whether it is a page or a file. */
export async function fetchDocument(url: string, init?: RequestInit, timeout?: number) {
  const response = await request(url, init, timeout);
  const bytes = await response.arrayBuffer();
  return { bytes, text: () => new TextDecoder(charsetOf(response)).decode(bytes) };
}
export const fetchText = async (url: string, init?: RequestInit, timeout?: number) => (await fetchDocument(url, init, timeout)).text();
export const fetchBytes = async (url: string) => (await request(url)).arrayBuffer();
export const fetchJson = async <T>(url: string, init?: RequestInit, timeout?: number) =>
  JSON.parse(await fetchText(url, init, timeout)) as T;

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
