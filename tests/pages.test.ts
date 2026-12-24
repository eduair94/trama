import { globSync, readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { PROCESSES } from '@/content/processes';
import { cardAddress, cardOf, cardPath, cardVersion } from '@/lib/cards';
import { pageMetadata } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';

const files = globSync('app/**/page.tsx').map((file) => file.replaceAll('\\', '/'));
const pathOf = (file: string) => file.replace(/^app/, '').replace(/\/page\.tsx$/, '') || '/';
/** Steps of a form and the panel: they stay out of search engines, and nobody shares them. */
const PRIVATE = ['/boletin/baja', '/boletin/confirmar', '/revision'];

describe('pages', () => {
  test('each one with a fixed address is in the register, and nothing else is', () => {
    const fixed = files.map(pathOf).filter((path) => !path.includes('[') && !PRIVATE.includes(path));
    expect(Object.keys(PAGES).sort()).toEqual(fixed.sort());
  });

  test('titles and descriptions fit in a search result', () => {
    for (const [path, page] of Object.entries(PAGES)) {
      expect(page.title.length, path).toBeLessThanOrEqual(60);
      expect(page.description.length, path).toBeLessThanOrEqual(170);
    }
    for (const process of PROCESSES) expect(process.searchTitle.length, process.slug).toBeLessThanOrEqual(60);
  });

  /** What `components/` already has. A page that writes it again is how pages start to look different. */
  const SHARED = {
    Inside: /className="(link|link-plain)"|items-center[^"]* link"/,
    Small: /className="[^"]*font-sans text-small text-muted/,
    Bullets: /list-\[square\]/,
    Row: /<li[^>]*border-t border-hair/,
    Box: /<(section|div)[^>]*border-3 border-line/,
    pageMetadata: /openGraph:|alternates:/,
  };
  test.each(files)('%s uses the shared pieces', (file) => {
    const text = readFileSync(file, 'utf8');
    expect(Object.entries(SHARED).flatMap(([name, pattern]) => (pattern.test(text) ? [`use ${name}`] : []))).toEqual([]);
  });
});

describe('share images', () => {
  test('the address leads back to the same page', () => {
    for (const path of [...Object.keys(PAGES), ...PROCESSES.map((process) => `/seguimiento/${process.slug}`)]) {
      const address = cardAddress(path, cardOf(path)!);
      expect(
        cardPath(
          address
            .replace(/^\/og\//, '')
            .replace(/\?.*/, '')
            .split('/'),
        ),
      ).toBe(path);
    }
  });
  test('new words make a new address', () => {
    const card = cardOf('/datos')!;
    expect(cardVersion({ ...card, title: 'Otro' })).not.toBe(cardVersion(card));
  });
  test('a psychiatrist has no image of their own', () => expect(cardOf('/psiquiatras/alguien')).toBeUndefined());
  test('the date of a commitment comes with what is due', () => {
    const { note } = cardOf('/seguimiento/vilardebo')!;
    if (note) expect(note).toMatch(/\d{4}( \(estimada\))?: .{10,}/);
  });
  test('delicate subjects carry the help line', () => {
    expect(cardOf('/datos')!.sensitive).toBe(true);
    expect(cardOf('/seguimiento/prevencion-suicidio')!.sensitive).toBe(true);
  });
});

test('a page keeps the site name, the feed and the image whatever it changes', () => {
  const meta = pageMetadata('/noticias', { title: 'Otro', canonical: '/noticias?pagina=2' });
  expect(meta.openGraph).toMatchObject({ siteName: 'Trama', title: 'Otro', url: '/noticias?pagina=2' });
  expect(meta.alternates).toMatchObject({ canonical: '/noticias?pagina=2', types: { 'application/rss+xml': '/feed.xml' } });
});
