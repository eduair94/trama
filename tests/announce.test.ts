import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, expect, test, vi } from 'vitest';
import type { Message } from '@/pipeline/announce';

const HERE = 'https://trama.example';
const folder = mkdtempSync(join(tmpdir(), 'trama-'));
vi.stubEnv('TRAMA_DATA', folder);
vi.stubEnv('SITE_URL', HERE);
const { db } = await import('@/lib/db');
const { announce } = await import('@/pipeline/announce');
const { GET } = await import('@/app/indexnow.txt/route');
const { fromFolder, loadArticles } = await import('@/pipeline/articles');
const { default: sitemap } = await import('@/app/sitemap');
afterAll(() => {
  db().close();
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});

/** What was sent, without anybody to receive it. */
const sent: Message[] = [];
const receive = async (message: Message) => void sent.push(message);
const said = async (deliver = receive) => (await announce(deliver)).join('\n');

test('search engines hear once of each page, and again only of what changed or is gone', async () => {
  expect(GET().status).toBe(404);
  // They did not answer: nothing counts as told.
  expect(await said(() => Promise.reject(new Error('HTTP 503')))).toMatch(/no se les pudo avisar \(HTTP 503\)/);

  const pages = sitemap().map(({ url }) => url);
  await said();
  expect(sent.at(-1)).toMatchObject({ host: 'trama.example', keyLocation: `${HERE}/indexnow.txt` });
  expect(sent.at(-1)!.urlList.toSorted()).toEqual([...new Set(pages)].toSorted());
  expect(await GET().text()).toBe(sent.at(-1)!.key);
  expect(await said()).toMatch(/nada nuevo/);
  expect(sent).toHaveLength(1);

  const melatonin = `${HERE}/temas/melatonina-para-dormir`;
  await loadArticles(fromFolder());
  await said();
  expect(sent.at(-1)!.urlList).toContain(melatonin);
  expect(sent.at(-1)!.urlList).not.toContain(`${HERE}/ayuda`);

  db().exec("DELETE FROM articles WHERE slug = 'melatonina-para-dormir'");
  await said();
  expect(sent.at(-1)!.urlList).toContain(melatonin);
  expect(await said()).toMatch(/nada nuevo/);
});

test('a copy of the site on somebody else’s machine tells nobody', async () => {
  const before = sent.length;
  await announce(receive, 'http://localhost:3000');
  expect(sent).toHaveLength(before);
});
