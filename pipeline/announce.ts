import sitemap from '@/app/sitemap';
import { get, run } from '@/lib/db';
import { KEY_PATH, ownKey } from '@/lib/indexnow';
import { absolute, SITE } from '@/lib/site';
import { plural } from '@/lib/text';
import { fetchDocument } from './http';

const TOLD = 'indexnow_told';
/** What one message can carry. */
const MOST = 10_000;

export interface Message {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}
type Send = (message: Message) => Promise<unknown>;
const send: Send = (message) =>
  fetchDocument('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(message),
  });

/**
 * Tells the search engines of IndexNow what is new or gone in the sitemap since the last time, and what changed among the
 * pages that have a date there; the others (the home, the guides, each psychiatrist) are told once. Gone matters most:
 * a person who asked to leave the directory should leave their results too. Nothing about readers is sent.
 */
export async function announce(deliver: Send = send, site: string = SITE.url) {
  if (!site.startsWith('https://')) return ['buscadores: sólo se les avisa desde el sitio público'];
  const now = Object.fromEntries(sitemap().map(({ url, lastModified }) => [url, String(lastModified ?? '')]));
  const told = JSON.parse(get<{ value: string }>('SELECT value FROM settings WHERE name = ?', TOLD)?.value ?? '{}') as typeof now;
  const changed = [...new Set([...Object.keys(now), ...Object.keys(told)])].filter((url) => now[url] !== told[url]).slice(0, MOST);
  if (!changed.length) return ['buscadores: nada nuevo para avisar'];
  try {
    await deliver({ host: new URL(site).host, key: ownKey(), keyLocation: absolute(KEY_PATH), urlList: changed });
  } catch (error) {
    // Theirs to mend: the news of the site do not depend on it, and the next run tells the same again.
    return [`buscadores: no se les pudo avisar (${(error as Error).message})`];
  }
  for (const url of changed)
    if (url in now) told[url] = now[url]!;
    else delete told[url];
  run('INSERT INTO settings (name, value) VALUES (?1, ?2) ON CONFLICT (name) DO UPDATE SET value = ?2', TOLD, JSON.stringify(told));
  return [`buscadores: ${plural(changed.length, 'página avisada', 'páginas avisadas')}`];
}
