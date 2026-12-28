import { globSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { NextRequest } from 'next/server';
import { afterAll, expect, test, vi } from 'vitest';

const folder = mkdtempSync(join(tmpdir(), 'trama-'));
vi.stubEnv('TRAMA_DATA', folder);
const { db } = await import('@/lib/db');
const { HAS, isMissing, meantPath } = await import('@/lib/missing');
const { proxy } = await import('@/proxy');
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

test('an address written by a phone, a chat or a hand leads to the page it meant', () => {
  const written = {
    '/Ayuda': '/ayuda',
    '/AYUDA': '/ayuda',
    '/ayuda.': '/ayuda',
    '/ayuda.html': '/ayuda',
    '/ayuda),': '/ayuda',
    '/ayuda%E2%80%9D': '/ayuda',
    '/Que-Hacer/Ideas-De-Morir': '/que-hacer/ideas-de-morir',
    '/que-h%C3%A1cer': '/que-hacer',
    '/servicios/SUAMOC': '/servicios/suamoc',
    '/Cuenta': '/cuenta',
    '/.': '/',
    '/%20': '/',
    '/temas/': undefined,
  };
  for (const [path, page] of Object.entries(written)) expect(meantPath(path), path).toBe(page);
});
test('only a page that exists is guessed, and one that is well written stays where it is', () => {
  const pages = [...routes.filter((route) => !route.includes('[')), ...sitemap().map(({ url }) => new URL(url).pathname)];
  expect(pages.filter((path) => meantPath(path))).toEqual([]);
  for (const path of [
    '/Nada',
    '/servicios/Nada',
    '/API/health',
    '/%E0%A4%A',
    '/Constructor',
    '//example.org',
    '/Revision',
    '/servicios/a%20b',
    '/noticias/%C3%9F',
  ])
    expect(meantPath(path), path).toBeUndefined();
});
test('the proxy sends it there with what follows the "?", and leaves a right address alone', () => {
  const answer = (address: string) => proxy(new NextRequest(new URL(address, 'https://example.org')));
  const moved = answer('/Psiquiatras.?depto=Salto&depto=Rivera');
  expect(moved.status).toBe(308);
  expect(moved.headers.get('location')).toBe('https://example.org/psiquiatras?depto=Salto&depto=Rivera');
  expect(answer('/psiquiatras?depto=Salto').headers.get('location')).toBeNull();
});
test('a very long address costs nothing', () => {
  const start = performance.now();
  for (let n = 0; n < 50; n++) meantPath(`/${'.'.repeat(15_000)}x`);
  // The pattern alone took 300 ms for each one.
  expect(performance.now() - start).toBeLessThan(100);
});
test('what is guessed is never guessed again, so nobody goes round in circles', () => {
  for (const path of ['/noticias/a%20b', '/noticias/%C3%9F', '/noticias/x.']) {
    const page = meantPath(path);
    if (page) expect(meantPath(page), path).toBeUndefined();
  }
});
