import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, test, vi } from 'vitest';
import { APPS } from '@/content/apps';

const folder = mkdtempSync(join(tmpdir(), 'trama-'));
vi.stubEnv('TRAMA_DATA', folder);
const { db } = await import('@/lib/db');
const { searchSite } = await import('@/lib/search');
const { HAS } = await import('@/lib/missing');
const { pageInfo } = await import('@/lib/pages');
afterAll(() => {
  db().close();
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});

const all = (q: string) => searchSite(q).groups.flatMap(({ found }) => found.map(({ href }) => href));
const first = (q: string) => searchSite(q).groups[0]?.found[0]?.href;

describe('what people type leads to its page', () => {
  test.each([
    ['depresión', '/trastornos/depresion'],
    ['DEPRESION', '/trastornos/depresion'],
    ['toc', '/trastornos/toc'],
    ['cocaina', '/adicciones/cocaina-y-pasta-base'],
    ['pensión por invalidez', '/beneficios/pension-por-invalidez'],
    ['quiero solicitar una pensión por invalidez', '/beneficios/pension-por-invalidez'],
    ['como pido la pensión por invalidez', '/beneficios/pension-por-invalidez'],
    ['subsidio por enfermedad', '/beneficios/subsidio-por-enfermedad'],
    ['ley de salud mental', '/ley-de-salud-mental'],
    ['psiquiatras en paysandú', '/psiquiatras?depto=Paysand%C3%BA'],
  ])('%s', (q, href) => expect(first(q)).toBe(href));

  test.each([
    ['historia clínica', '/guia'],
    ['ludopatía', '/adicciones/juego-y-apuestas'],
    ['vilardebó', '/seguimiento/vilardebo'],
    ['insomnio', '/apps'],
  ])('%s is among what is found', (q, href) => expect(all(q).some((found) => found.startsWith(href))).toBe(true));
});

test('whoever may be in danger gets who works on it, in any wording', () => {
  expect(all('me quiero morir')).toEqual(all('suicidio'));
  expect(all('me quiero morir').length).toBeGreaterThan(3);
});

test('a short word is a word and not the start of another', () => {
  // "sol" is in "solo" and "solución", which are in most pages.
  expect(searchSite('sol').total).toBeLessThan(10);
  expect(searchSite('solo').total).toBeGreaterThan(20);
});

test('with a word that nothing has, what has the others is shown and said', () => {
  const { nearly, total } = searchSite('pensión invalidez xyzxyz');
  expect(nearly).toBe(true);
  expect(total).toBeGreaterThan(0);
  expect(searchSite('xyzxyz')).toEqual({ groups: [], total: 0, nearly: false });
});

test('nothing typed, signs and words that say nothing do not fail', () => {
  for (const q of ['', '   ', '"*()', '%%%']) expect(searchSite(q).total, q).toBe(0);
  expect(() => searchSite('de la')).not.toThrow();
  expect(() => searchSite('a" OR 1=1 --')).not.toThrow();
});

test('everything it can answer is a page that exists', () => {
  const hrefs = [...new Set(['salud', 'psiquiatra', 'app', 'uruguay', 'apoyo', 'maria', 'compromiso', 'bps'].flatMap(all))];
  expect(hrefs.length).toBeGreaterThan(150);
  const gone = hrefs.filter((href) => {
    const { pathname, hash } = new URL(href, 'https://trama.invalid');
    if (hash) return !APPS.some((app) => `#${app.slug}` === hash);
    const cut = pathname.lastIndexOf('/');
    return !pageInfo(pathname) && !HAS[pathname.slice(0, cut)]?.(pathname.slice(cut + 1), new URLSearchParams());
  });
  expect(gone).toEqual([]);
});

test('an answer takes a few thousandths of a second over the whole site', () => {
  searchSite('calentar');
  const start = performance.now();
  for (let turn = 0; turn < 20; turn++) searchSite('como pido una pensión por invalidez en montevideo');
  const each = (performance.now() - start) / 20;
  console.log(`search: ${each.toFixed(1)} ms each`);
  expect(each).toBeLessThan(100);
});
