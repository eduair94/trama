import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, test, vi } from 'vitest';
import { ALSO_NAMED, PAGE_NAMES } from '@/content/also-named';
import { BENEFITS } from '@/content/benefits';
import { CONCERNS } from '@/content/concerns';
import { AUDIENCES, GUIDE } from '@/content/guide';
import { LAW_PARTS } from '@/content/law';
import { SITUATIONS } from '@/content/situations';
import { pathOf } from '@/lib/concerns';
import { PAGES } from '@/lib/pages';
import { guidePath } from '@/lib/situations';
import { stem, tellingOf, wordsOf } from '@/lib/words';

const folder = mkdtempSync(join(tmpdir(), 'trama-'));
vi.stubEnv('TRAMA_DATA', folder);
const { db } = await import('@/lib/db');
const { fromFolder, loadArticles } = await import('@/pipeline/articles');
const { subjectsByLetter } = await import('@/lib/subjects');
afterAll(() => {
  db().close();
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});

const lines = () => subjectsByLetter().flatMap(([, subjects]) => subjects);
const lineOf = (name: string) => lines().find((line) => line.name === name);

describe('the index from A to Z', () => {
  test('has every trastorno, adicción, benefit and guide under its own name', () => {
    const listed = new Set(lines().map(({ href, name }) => `${href} ${name}`));
    const missing = [
      ...CONCERNS.map((concern) => `${pathOf(concern)} ${concern.name}`),
      ...BENEFITS.map(({ slug, name }) => `/beneficios/${slug} ${name}`),
      ...SITUATIONS.map((situation) => `${guidePath(situation)} ${situation.name}`),
    ].filter((line) => !listed.has(line));
    expect(missing).toEqual([]);
  });
  test('every line leads to a page that exists', () => {
    const real = new Set([
      ...Object.keys(PAGES),
      ...CONCERNS.map(pathOf),
      ...BENEFITS.map(({ slug }) => `/beneficios/${slug}`),
      ...SITUATIONS.map((situation) => guidePath(situation)),
    ]);
    const places = new Set([
      ...Object.keys(AUDIENCES).map((id) => `/guia#${id}`),
      ...Object.keys(LAW_PARTS).map((id) => `/ley-de-salud-mental#${id}`),
    ]);
    for (const href of [...Object.keys(ALSO_NAMED), ...Object.keys(PAGE_NAMES)])
      expect(real.has(href) || places.has(href), href).toBe(true);
  });
  test('no name is there twice, and another name says which page it opens', () => {
    const names = lines().map(({ name }) => name);
    expect(names.filter((name, at) => names.indexOf(name) !== at)).toEqual([]);
    expect(lineOf('Ludopatía')).toEqual({ href: '/adicciones/juego-y-apuestas', name: 'Ludopatía', within: 'Juego y apuestas' });
    for (const [href, others] of Object.entries(ALSO_NAMED)) for (const name of others) expect(lineOf(name)?.within, href).toBeTruthy();
  });
  test('letters go in order, and an accent does not make another one', () => {
    const letters = subjectsByLetter().map(([letter]) => letter);
    expect(letters).toEqual([...letters].sort());
    expect(letters.every((letter) => /^[A-Z]$/.test(letter))).toBe(true);
    expect(subjectsByLetter().find(([letter]) => letter === 'E')![1]).toContainEqual(expect.objectContaining({ name: 'Éxtasis' }));
  });
  test('a page speaks of each name it is listed under', () => {
    const texts = new Map<string, unknown>([
      ...CONCERNS.map((concern) => [pathOf(concern), concern] as const),
      ...BENEFITS.map((benefit) => [`/beneficios/${benefit.slug}`, benefit] as const),
      ...SITUATIONS.map((situation) => [guidePath(situation), situation] as const),
      ...Object.entries(GUIDE).map(([audience, steps]) => [`/guia#${audience}`, steps] as const),
    ]);
    const silent = [...texts].flatMap(([href, content]) => {
      const said = ` ${wordsOf(JSON.stringify(content)).join(' ')}`;
      return (ALSO_NAMED[href] ?? []).filter((name) => !tellingOf(name).every((word) => said.includes(` ${stem(word)}`)));
    });
    expect(silent).toEqual([]);
  });
  test('the pages of /temas are there under their subject, without a new build', async () => {
    expect(lineOf('Melatonina')).toBeUndefined();
    await loadArticles(fromFolder());
    expect(lineOf('Melatonina')?.href).toBe('/temas/melatonina-para-dormir');
    const names = lines().map(({ name }) => name);
    expect(names.filter((name, at) => names.indexOf(name) !== at)).toEqual([]);
  });
});
