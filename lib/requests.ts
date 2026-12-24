import { createHash, timingSafeEqual } from 'node:crypto';
import { SITE } from './site';

/** Same-site form posts only: browsers always say where a cross-site post comes from. */
export function isOwnForm(request: Request) {
  const origin = request.headers.get('origin');
  const site = request.headers.get('sec-fetch-site');
  return (origin === null || origin === SITE.url || origin === new URL(request.url).origin) && (site === null || site === 'same-origin');
}

const digest = (text: string) => createHash('sha256').update(text).digest();
export const sameSecret = (given: string, expected: string | undefined) =>
  Boolean(expected && expected.length >= 24) && timingSafeEqual(digest(given), digest(expected!));

const hits = new Map<string, { count: number; until: number }>();
/** At most `max` tries per visitor and window. In memory: there is one web process, and nothing about visitors is stored. */
export function tooMany(request: Request, name: string, max: number, minutes = 10) {
  const visitor = request.headers.get('cf-connecting-ip') ?? 'local';
  const key = `${name}:${visitor}`;
  const time = Date.now();
  if (hits.size > 5_000) for (const [old, hit] of hits) if (hit.until < time) hits.delete(old);
  const hit = hits.get(key);
  if (!hit || hit.until < time) {
    hits.set(key, { count: 1, until: time + minutes * 60_000 });
    return false;
  }
  return ++hit.count > max;
}

/** After a form: 303, so a reload does not send it again. Relative, because the proxy hides the public host. */
export const goTo = (path: string, headers: Record<string, string> = {}) =>
  new Response(null, { status: 303, headers: { Location: path, ...headers } });

export const field = (form: FormData, name: string, max: number) => {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
};
