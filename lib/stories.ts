import { CORRECTIONS } from '@/content/corrections';
import { all, get, run } from './db';
import { PROFESSIONAL_TOPICS, type Topic, type Treatment } from './site';
import { list, plain, slugify } from './text';

/** How many times a story that fails is written again before it is left for a person. */
export const MAX_ATTEMPTS = 3;

interface Row {
  id: number;
  slug: string;
  title: string;
  summary: string;
  plain: string;
  pro: string;
  unknowns: string;
  disagreement: string;
  topic: Topic;
  process: string | null;
  /** What it changes about a treatment, when it tells an official decision on one. */
  treatment: Treatment | null;
  weight: number;
  sensitive: string;
  status: 'draft' | 'published' | 'held' | 'hidden';
  hold_reason: string;
  happened_on: string;
  updated_at: string;
  published_at: string | null;
  reviewed_at: string | null;
}

export type Story = Omit<Row, 'plain' | 'pro' | 'unknowns' | 'sensitive'> & {
  plain: string[];
  pro: string[];
  unknowns: string[];
  sensitive: string[];
};
export interface StorySource {
  id: number;
  source: string;
  url: string;
  title: string;
  published_at: string;
}
export interface Claim {
  text: string;
  quote: string;
  item_id: number;
}

const read = (row: Row): Story => ({
  ...row,
  plain: list(row.plain),
  pro: list(row.pro),
  unknowns: list(row.unknowns),
  sensitive: list(row.sensitive),
});

export const PAGE_SIZE = 20;

/** Words as an FTS5 query that needs all of them; quotes make any input safe. */
export const ftsQuery = (words: string) =>
  plain(words)
    .replace(/[^a-z0-9ñ ]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 8)
    .map((word) => `"${word}"*`)
    .join(' ');

export interface StoryQuery {
  topics?: readonly Topic[];
  words?: string;
  process?: string;
  /** Some kinds of decision about treatments, or `true` for all of them. */
  treatment?: readonly Treatment[] | true;
  since?: string;
  page?: number;
  size?: number;
}

export function findStories({ topics = [], words = '', process, treatment, since, page = 1, size = PAGE_SIZE }: StoryQuery = {}) {
  const where = ["status = 'published'"];
  const params: (string | number)[] = [];
  if (topics.length) {
    where.push(`topic IN (${topics.map(() => '?').join(',')})`);
    params.push(...topics);
  }
  const query = ftsQuery(words);
  if (query) {
    where.push('id IN (SELECT rowid FROM stories_fts WHERE stories_fts MATCH ?)');
    params.push(query);
  }
  if (process) {
    where.push('process = ?');
    params.push(process);
  }
  if (treatment === true) where.push('treatment IS NOT NULL');
  else if (treatment?.length) {
    where.push(`treatment IN (${treatment.map(() => '?').join(',')})`);
    params.push(...treatment);
  }
  if (since) {
    where.push('happened_on >= ?');
    params.push(since);
  }
  const filter = where.join(' AND ');
  const total = get<{ n: number }>(`SELECT count(*) n FROM stories WHERE ${filter}`, ...params)?.n ?? 0;
  const rows = all<Row>(
    `SELECT * FROM stories WHERE ${filter} ORDER BY happened_on DESC, weight DESC, id DESC LIMIT ? OFFSET ?`,
    ...params,
    size,
    (page - 1) * size,
  );
  return { total, pages: Math.max(1, Math.ceil(total / size)), stories: rows.map(read) };
}

/** In the order asked for. One that is no longer public is left out. */
export function storiesById(ids: number[]) {
  const rows = all<Row>("SELECT * FROM stories WHERE status = 'published' AND id IN (SELECT value FROM json_each(?))", JSON.stringify(ids));
  const found = new Map(rows.map((row) => [row.id, read(row)]));
  return ids.flatMap((id) => found.get(id) ?? []);
}

/** Notes when readers could first see a story. Whatever happens to it later, that day stays. */
export const notePublished = (id: number) =>
  run("UPDATE stories SET published_at = updated_at WHERE id = ? AND status = 'published' AND published_at IS NULL", id);

/** Counting further tells a reader nothing. */
export const NEWS_MAX = 99;
/**
 * Of the subjects somebody follows, what came out after a moment, the newest first. A release from before `published_at`
 * leaves it empty, and one can still be at work, or come back: those count from the day they were noted.
 */
export const publishedSince = ({ tema, proceso }: { tema: string[]; proceso: string[] }, since: string, limit: number) =>
  all<Row>(
    `SELECT * FROM stories WHERE status = 'published' AND coalesce(published_at, created_at) > ?
       AND (topic IN (SELECT value FROM json_each(?)) OR process IN (SELECT value FROM json_each(?)))
     ORDER BY coalesce(published_at, created_at) DESC, id DESC LIMIT ?`,
    since,
    JSON.stringify(tema),
    JSON.stringify(proceso),
    limit,
  ).map(read);

/** The story that opens the front page: the weightiest of the last days, then the newest. */
export function leadStory(since: string) {
  const row =
    get<Row>(
      `SELECT * FROM stories WHERE status = 'published' AND happened_on >= ? AND topic NOT IN ('llamados', 'agenda', 'investigacion')
       ORDER BY weight DESC, happened_on DESC, id DESC LIMIT 1`,
      since,
    ) ?? get<Row>("SELECT * FROM stories WHERE status = 'published' ORDER BY happened_on DESC, weight DESC, id DESC LIMIT 1");
  return row && read(row);
}

export function storyBySlug(slug: string) {
  const row = get<Row>("SELECT * FROM stories WHERE slug = ? AND status = 'published'", slug);
  return row && read(row);
}

/** The current address of a story that was joined to another one. */
export const movedTo = (slug: string) =>
  get<{ slug: string }>(
    "SELECT s.slug FROM aliases a JOIN stories s ON s.id = a.story_id WHERE a.slug = ? AND s.status = 'published'",
    slug,
  )?.slug;

/** `own` is the story that will carry it: its present address does not count as taken. */
export function freeSlug(title: string, own = 0) {
  const base = slugify(title);
  const taken = new Set(
    all<{ slug: string }>(
      'SELECT slug FROM stories WHERE slug LIKE ?1 AND id != ?2 UNION SELECT slug FROM aliases WHERE slug LIKE ?1',
      `${base}%`,
      own,
    ).map((row) => row.slug),
  );
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  return slug;
}

export const storiesToReview = () =>
  all<Row>(
    `SELECT * FROM stories WHERE status = 'held' OR (status = 'published' AND reviewed_at IS NULL)
     ORDER BY status = 'held' DESC, weight DESC, updated_at DESC LIMIT 60`,
  ).map(read);

export const unreviewed = () => get<{ n: number }>("SELECT count(*) n FROM stories WHERE status = 'published' AND reviewed_at IS NULL")!.n;

export const storySources = (id: number) =>
  all<StorySource>('SELECT id, source, url, title, published_at FROM items WHERE story_id = ? ORDER BY published_at, id', id);

export const storyClaims = (id: number) => all<Claim>('SELECT text, quote, item_id FROM claims WHERE story_id = ? ORDER BY id', id);

/** Source ids of many stories in one query, for lists. */
export function sourcesOf(ids: number[]) {
  const found = new Map<number, string[]>();
  if (!ids.length) return found;
  const rows = all<{ story_id: number; source: string }>(
    `SELECT DISTINCT story_id, source FROM items WHERE story_id IN (${ids.map(() => '?').join(',')}) ORDER BY id`,
    ...ids,
  );
  for (const row of rows) found.set(row.story_id, [...(found.get(row.story_id) ?? []), row.source]);
  return found;
}

export const isProfessional = (story: Story) => PROFESSIONAL_TOPICS.includes(story.topic);

export const slugOf = (page: string) => page.replace('/noticias/', '');
/** What was found wrong in a story: whoever writes it again must know it. */
export const correctionsOf = (slug: string) => CORRECTIONS.filter((correction) => slugOf(correction.page) === slug);

const HOURS_TO_REWRITE = 2;
/** Stories told as corrected whose old text is still live, because no new version passed the checks. */
export const uncorrected = (at = new Date()) =>
  CORRECTIONS.filter(
    ({ page, rewrite }) =>
      rewrite &&
      at.getTime() - Date.parse(rewrite) > HOURS_TO_REWRITE * 3_600_000 &&
      get("SELECT id FROM stories WHERE slug = ? AND status = 'published' AND updated_at < ?", slugOf(page), rewrite),
  ).length;
