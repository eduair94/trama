import { createHash } from 'node:crypto';
import { z } from 'zod';
import { all, now, run } from './db';
import { SITE } from './site';

/* What people say of this site on Trustpilot. The server reads it, so the reader's browser asks nothing of any other company. */

export interface Opinion {
  id: string;
  rating: number;
  text: string;
  lang: string;
  at: string;
}
export interface Opinions {
  score: number | null;
  total: number;
  /** The latest ones, for a person to check: see `checkedOpinions`. Never who wrote them: it could be a patient. */
  latest: Opinion[];
}

const SHOWN = 8;

const HOST = new URL(SITE.url).host;
export const TRUSTPILOT = {
  page: `https://www.trustpilot.com/review/${HOST}`,
  write: `https://www.trustpilot.com/evaluate/${HOST}`,
} as const;

const Review = z.object({
  id: z.string().min(1),
  rating: z.int().min(1).max(5),
  title: z.string().nullish(),
  text: z.string().nullish(),
  language: z.string().nullish(),
  isPending: z.boolean().nullish(),
  dates: z.object({ publishedDate: z.iso.datetime({ offset: true }) }),
});
const Answer = z.object({
  data: z.object({
    pageProps: z.object({
      businessUnit: z.object({ numberOfReviews: z.int().min(0), trustScore: z.number().nullish() }),
      reviews: z.array(z.unknown()),
    }),
  }),
});

const tidy = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim();
/** Trustpilot makes a missing title out of the first words of the text, cut with «…». */
const whole = (title: string, text: string) =>
  !title || text.startsWith(title.replace(/…$/, '').trimEnd()) ? text : text ? `${title.replace(/[.\s]+$/, '')}. ${text}` : title;

/** Nothing when the answer is not a page of Trustpilot. An opinion that cannot be read stays out, not all of them. */
export function parseOpinions(body: unknown): Opinions | undefined {
  const answer = Answer.safeParse(body);
  if (!answer.success) return undefined;
  const { businessUnit, reviews } = answer.data.data.pageProps;
  const latest = reviews
    .flatMap((raw) => {
      const { data } = Review.safeParse(raw);
      const text = data && !data.isPending ? whole(tidy(data.title), tidy(data.text)) : '';
      return data && text ? [{ id: data.id, rating: data.rating, text, lang: data.language || 'es', at: data.dates.publishedDate }] : [];
    })
    .sort((a, b) => b.at.localeCompare(a.at));
  // Their own count can lag behind their list.
  return {
    score: (businessUnit.numberOfReviews && businessUnit.trustScore) || null,
    total: Math.max(businessUnit.numberOfReviews, latest.length),
    latest,
  };
}

/** The owner's reader of Trustpilot. It asks no key of box13 and answers 401 to everybody else. */
const READER = 'https://trustpilot.digitalshopuy.com';
const HOUR = 60 * 60 * 1000;
const TIMEOUT_MS = 15_000;

let known: Opinions | undefined;
let nextRead = 0;

/** Reads the page again. Without an answer what was known stays, and it is asked again in an hour. Only the public site asks. */
export async function readOpinions(at = Date.now()) {
  nextRead = at + HOUR;
  if (!SITE.url.startsWith('https://') && !process.env.TRUSTPILOT_READER_URL) return;
  try {
    const response = await fetch(
      `${process.env.TRUSTPILOT_READER_URL || READER}/trustpilot/feedbacks/filtered?domain=${encodeURIComponent(HOST)}`,
      { headers: { 'User-Agent': `Trama/1.0 (+${SITE.url})` }, cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    if (response.status === 404) known = undefined;
    else if (response.ok) {
      known = parseOpinions(await response.json()) ?? known;
      nextRead = at + 6 * HOUR;
    }
  } catch {
    // Opinions are not worth an alert: the page goes on without them.
  }
}

/**
 * What is known now, or nothing while Trustpilot has no page for this site: its links would lead to an error. No page
 * waits for it: what is old is read again behind, for whoever comes next.
 */
export function opinions(at = Date.now()) {
  if (at >= nextRead) void readOpinions(at);
  return known;
}

/**
 * Strangers write there about suicide, about somebody by name or about their own illness, and no list of words finds it all.
 * So a person reads each one in the review panel, and until then only the count and the score show. The decision is about
 * those very words: Trustpilot lets people change theirs, and then it is asked again.
 */
export const wordsOf = ({ text }: Pick<Opinion, 'text'>) => createHash('sha256').update(text).digest('hex');

const decisions = () =>
  new Map(all<{ id: string; words: string; shown: number }>('SELECT id, words, shown FROM opinions').map((row) => [row.id, row]));

export function checkedOpinions({ latest }: Opinions) {
  const decided = decisions();
  return latest.filter((one) => decided.get(one.id)?.shown && decided.get(one.id)?.words === wordsOf(one)).slice(0, SHOWN);
}

export function opinionsToCheck() {
  const decided = decisions();
  return (opinions()?.latest ?? []).filter((one) => decided.get(one.id)?.words !== wordsOf(one));
}

export function decideOpinion(id: string, words: string, shown: boolean) {
  run(
    'INSERT INTO opinions (id, words, shown, checked_at) VALUES (?, ?, ?, ?) ON CONFLICT (id) DO UPDATE SET words = excluded.words, shown = excluded.shown, checked_at = excluded.checked_at',
    id,
    words,
    Number(shown),
    now(),
  );
}
