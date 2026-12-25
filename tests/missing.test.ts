import { globSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, expect, test, vi } from 'vitest';

const folder = mkdtempSync(join(tmpdir(), 'trama-'));
vi.stubEnv('TRAMA_DATA', folder);
const { db } = await import('@/lib/db');
const { HAS, isMissing } = await import('@/lib/missing');
const sitemap = (await import('@/app/sitemap')).default;
afterAll(() => {
  db().close();
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});

const routes = globSync('app/**/page.tsx').map((file) => file.replaceAll('\\', '/').replace(/^app(.*)\/page\.tsx$/, '$1') || '/');

test('every list of pages knows what it has', () => {
  const lists = routes.filter((route) => route.includes('[')).map((route) => route.replace(/\/\[[^/]*\]$/, ''));
  expect(Object.keys(HAS).sort()).toEqual(lists.sort());
  for (const list of lists) expect(isMissing(`${list}/no-existe`), list).toBe(true);
});

test('no page that exists is taken for a missing one', () => {
  const fixed = routes.filter((route) => !route.includes('['));
  expect([...fixed, ...sitemap().map(({ url }) => new URL(url).pathname)].filter((path) => isMissing(path))).toEqual([]);
});

test('a published story, and one that moved, are there; a withdrawn one is not', () => {
  const insert = db().prepare(
    "INSERT INTO stories (id, slug, title, topic, status, happened_on, created_at, updated_at) VALUES (?, ?, 'A', 'normas', ?, '2026-01-01', '', '')",
  );
  insert.run(1, 'publicada', 'published');
  insert.run(2, 'retirada', 'hidden');
  db().prepare('INSERT INTO aliases (slug, story_id) VALUES (?, 1)').run('antes');
  expect(['publicada', 'antes', 'retirada', 'constructor', '%E0%A4%A'].map((slug) => isMissing(`/noticias/${slug}`))).toEqual([
    false,
    false,
    true,
    true,
    true,
  ]);
});

test('an issue is there only in the edition that had one', () => {
  const insert = db().prepare("INSERT INTO issues (day, edition, subject, content, created_at) VALUES (?, ?, 'A', '{}', '')");
  insert.run('2026-01-02', 'general');
  insert.run('2026-01-09', 'profesional');
  const missing = (address: string) => {
    const { pathname, searchParams } = new URL(address, 'https://example.org');
    return isMissing(pathname, searchParams);
  };
  expect(
    [
      '/boletin/2026-01-02',
      '/boletin/2026-01-02?edicion=profesional',
      '/boletin/2026-01-09',
      '/boletin/2026-01-09?edicion=profesional',
    ].map(missing),
  ).toEqual([false, true, true, false]);
});
