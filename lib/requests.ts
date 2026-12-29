import { createHash, timingSafeEqual } from 'node:crypto';
import type { FormAnswer } from '@/components/post-form';
import { SITE } from './site';

/** Same-site form posts only: browsers always say where a cross-site post comes from. */
export function isOwnForm(request: Request) {
  const origin = request.headers.get('origin');
  const site = request.headers.get('sec-fetch-site');
  return (origin === null || origin === SITE.url || origin === new URL(request.url).origin) && (site === null || site === 'same-origin');
}

/** What follows the "?" of an address: a word can come once, several times or not at all. */
export type Search = Promise<Record<string, string | string[] | undefined>>;
export const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? '';
export const pageOf = (value: string | string[] | undefined) => Math.min(500, Math.max(1, Math.floor(Number(one(value))) || 1));

/** The text for a word of the address, only when the list has it: "constructor" is in every object and is no message. */
export const textFor = (texts: Record<string, string>, word: string) => (Object.hasOwn(texts, word) ? texts[word] : undefined);

const digest = (text: string) => createHash('sha256').update(text).digest();
export const sameSecret = (given: string, expected: string | undefined) =>
  Boolean(expected && expected.length >= 24) && timingSafeEqual(digest(given), digest(expected!));

const hits = new Map<string, { count: number; until: number }>();
/** At most `max` times per key and window. In memory: there is one web process, and nothing about visitors is stored. */
export function tooOften(key: string, max: number, minutes: number) {
  const time = Date.now();
  if (hits.size > 5_000) for (const [old, hit] of hits) if (hit.until < time) hits.delete(old);
  const hit = hits.get(key);
  if (!hit || hit.until < time) {
    hits.set(key, { count: 1, until: time + minutes * 60_000 });
    return false;
  }
  return ++hit.count > max;
}
export const tooMany = (request: Request, name: string, max: number, minutes = 10) =>
  tooOften(`${name}:${request.headers.get('cf-connecting-ip') ?? 'local'}`, max, minutes);

/** After a form: 303, so a reload does not send it again. Relative, because the proxy hides the public host. */
export const goTo = (path: string, headers: Record<string, string> = {}) =>
  new Response(null, { status: 303, headers: { Location: path, ...headers } });

/**
 * The same for a form sent by `PostForm`, which stays on the page: it is told where to go. `taken`: what was written was
 * kept. `changed`: pages seen a moment ago would now say something else, so they are asked for again. `stays`: the button is on
 * the page it leads to, and nothing else happens there.
 */
export const answerForm = (
  request: Request,
  to: string,
  taken = false,
  { changed, stays, cookies = [] }: { changed?: boolean; stays?: boolean; cookies?: string[] } = {},
) => {
  const response =
    request.headers.get('accept') === 'application/json' ? Response.json({ to, taken, changed, stays } satisfies FormAnswer) : goTo(to);
  for (const cookie of cookies) response.headers.append('Set-Cookie', cookie);
  return response;
};

/** The page of this site a form was sent from, as a path: never an address of another site. */
export function cameFrom(request: Request) {
  const page = URL.parse(request.headers.get('referer') ?? '');
  const ours = page && [SITE.url, new URL(request.url).origin].includes(page.origin);
  return ours && !page.pathname.startsWith('//') ? page.pathname + page.search : '/';
}

/** An address given by whoever asks, only when it is a page of this site. */
export function ownPath(address: string) {
  const url = address.startsWith('/') ? URL.parse(address, SITE.url) : null;
  return url?.origin === new URL(SITE.url).origin && !url.pathname.startsWith('//') && !url.pathname.startsWith('/api/')
    ? url.pathname + url.search
    : undefined;
}

/**
 * What came with a request, up to `max` bytes, or nothing when there is more. It stops there: whoever sends without end
 * would fill the memory of the server before anybody looked at the size.
 */
export async function bytesOf(request: Request, max: number) {
  if (Number(request.headers.get('content-length')) > max) return undefined;
  const parts: Uint8Array[] = [];
  let size = 0;
  const reader = request.body?.getReader();
  for (let next = await reader?.read(); next?.value; next = await reader!.read()) {
    size += next.value.length;
    if (size > max) {
      // Not waited for: whoever sends without end may never answer this either.
      void reader!.cancel().catch(() => {});
      return undefined;
    }
    parts.push(next.value);
  }
  return Buffer.concat(parts);
}

/** More than the longest message of the site, in any letters. */
const MAX_FORM = 100_000;
/** What a form sent. A body that is no form counts as an empty one: each endpoint already says what is missing. */
export async function formOf(request: Request, max = MAX_FORM) {
  const body = await bytesOf(request, max).catch(() => undefined);
  if (!body) return new FormData();
  const headers = { 'Content-Type': request.headers.get('content-type') ?? '' };
  return new Response(body, { headers }).formData().catch(() => new FormData());
}

export const field = (form: FormData, name: string, max: number) => {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
};

/**
 * Unsubscribing: the button of our page, and the one-click that mail programs post on their own (RFC 8058). The key
 * comes in the address, and the answer is the same whether it was there or not.
 */
export async function leaving(request: Request, leave: (token: string) => unknown, done: string) {
  const token = new URL(request.url).searchParams.get('t')?.slice(0, 64) ?? '';
  const form = await formOf(request);
  const oneClick = form.get('List-Unsubscribe') === 'One-Click';
  if (!oneClick && !isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  leave(token);
  return oneClick ? new Response(null, { status: 200 }) : goTo(done);
}
