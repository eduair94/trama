/** Says who reads and where to complain. */
const USER_AGENT = 'Mozilla/5.0 (compatible; TramaBot/1.0; +https://github.com/eduair94/trama)';

export async function fetchText(url: string, init: RequestInit = {}, timeout = 25_000) {
  const response = await fetch(url, {
    ...init,
    headers: { 'User-Agent': USER_AGENT, 'Accept-Language': 'es-UY,es;q=0.9', ...init.headers },
    signal: AbortSignal.timeout(timeout),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}
export const fetchJson = async <T>(url: string, init?: RequestInit) => JSON.parse(await fetchText(url, init)) as T;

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
