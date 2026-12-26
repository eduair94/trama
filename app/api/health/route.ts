import { ARTICLES_READ } from '@/lib/articles';
import { get } from '@/lib/db';
import { today } from '@/lib/dates';
import { fridayOf, waitingFor } from '@/lib/newsletter';
import { mailReady } from '@/lib/settings';
import { MAX_ATTEMPTS, uncorrected } from '@/lib/stories';

/** What a deploy waits for, and what a monitor reads: the live commit, whether the site is gathering and how much waits, for a person or for the model. */
export function GET() {
  const stories = get<{ n: number; last: string | null }>(
    "SELECT count(*) n, max(updated_at) last FROM stories WHERE status = 'published'",
  );
  const sources = get<{ failing: number; last: string | null }>(
    'SELECT coalesce(sum(failures >= 6), 0) failing, max(ok_at) last FROM sources',
  );
  const waiting = get<{ messages: number; held: number; unwritten: number; unsorted: number }>(
    `SELECT (SELECT count(*) FROM messages WHERE done_at IS NULL) messages,
            (SELECT count(*) FROM stories WHERE status = 'held') held,
            (SELECT count(*) FROM stories WHERE status IN ('draft', 'published') AND attempts >= ?) unwritten,
            (SELECT count(*) FROM items WHERE state = 'new' AND body <> '' AND coalesce(text_at, seen_at) < ?) unsorted`,
    MAX_ATTEMPTS,
    new Date(Date.now() - 86_400_000).toISOString(),
  );
  const articles = get<{ published: number; refused: number; last: string | null }>(
    `SELECT (SELECT count(*) FROM articles) published,
            (SELECT count(*) FROM article_files WHERE error <> '') refused,
            (SELECT value FROM settings WHERE name = ?) last`,
    ARTICLES_READ,
  );
  // The issue goes out on its Friday; the day after, whoever is still waiting for it is a problem.
  const friday = fridayOf(today());
  const unsent = mailReady() && today() > friday ? waitingFor(friday) : 0;
  // A new one can take the place of one just closed: the count alone would not show it.
  const newest = get<{ messages: number | null; held: number | null; unwritten: number | null }>(
    `SELECT (SELECT max(id) FROM messages WHERE done_at IS NULL) messages,
            (SELECT max(id) FROM stories WHERE status = 'held') held,
            (SELECT max(id) FROM stories WHERE status IN ('draft', 'published') AND attempts >= ?) unwritten`,
    MAX_ATTEMPTS,
  );
  return Response.json(
    {
      ok: true,
      commit: process.env.TRAMA_COMMIT ?? '',
      stories: stories?.n ?? 0,
      lastStory: stories?.last ?? null,
      articles: articles?.published ?? 0,
      lastArticles: articles?.last ?? null,
      lastRead: sources?.last ?? null,
      failingSources: sources?.failing ?? 0,
      waiting: { ...waiting, unwritten: (waiting?.unwritten ?? 0) + uncorrected(), unsent, articles: articles?.refused ?? 0 },
      newest,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
