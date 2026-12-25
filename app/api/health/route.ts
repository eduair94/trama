import { get } from '@/lib/db';

/** What a deploy waits for, and what a monitor reads: the live commit, whether the site is gathering and how much waits, for a person or for the model. */
export function GET() {
  const stories = get<{ n: number; last: string | null }>(
    "SELECT count(*) n, max(updated_at) last FROM stories WHERE status = 'published'",
  );
  const sources = get<{ failing: number; last: string | null }>(
    'SELECT coalesce(sum(failures >= 6), 0) failing, max(ok_at) last FROM sources',
  );
  const waiting = get<{ messages: number; held: number; unsorted: number }>(
    `SELECT (SELECT count(*) FROM messages WHERE done_at IS NULL) messages,
            (SELECT count(*) FROM stories WHERE status = 'held') held,
            (SELECT count(*) FROM items WHERE state = 'new' AND body <> '' AND seen_at < ?) unsorted`,
    new Date(Date.now() - 86_400_000).toISOString(),
  );
  return Response.json(
    {
      ok: true,
      commit: process.env.TRAMA_COMMIT ?? '',
      stories: stories?.n ?? 0,
      lastStory: stories?.last ?? null,
      lastRead: sources?.last ?? null,
      failingSources: sources?.failing ?? 0,
      waiting,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
