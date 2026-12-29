import { globSync, readFileSync } from 'node:fs';
import { ImageResponse } from 'next/og';
import { createElement } from 'react';
import { describe, expect, test, vi } from 'vitest';
import { ShareCard } from '@/components/share-card';
import { BENEFITS } from '@/content/benefits';
import { PROCESSES } from '@/content/processes';
import { cardAddress, cardOf, cardPath, CARD_SIZE, cardVersion, drawable } from '@/lib/cards';
import { pageMetadata } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';
import { isPrivate } from '@/lib/share';
import { TITLE_ROOM } from '@/lib/site';

const files = globSync('app/**/page.tsx').map((file) => file.replaceAll('\\', '/'));
const pathOf = (file: string) => file.replace(/^app/, '').replace(/\/page\.tsx$/, '') || '/';

describe('pages', () => {
  test('the title of each benefit fits in a search result: the rest would be cut', () => {
    const cut = BENEFITS.filter(({ name, searchTitle }) => (searchTitle ?? name).length > TITLE_ROOM).map(({ slug }) => slug);
    expect(cut).toEqual([]);
  });

  test('each one with a fixed address is in the register, and nothing else is', () => {
    const fixed = files.map(pathOf).filter((path) => !path.includes('[') && !isPrivate(path));
    expect(Object.keys(PAGES).sort()).toEqual(fixed.sort());
  });

  test('titles and descriptions fit in a search result', () => {
    for (const [path, page] of Object.entries(PAGES)) {
      expect(page.title.length, path).toBeLessThanOrEqual(60);
      expect(page.description.length, path).toBeLessThanOrEqual(170);
    }
    for (const process of PROCESSES) expect(process.searchTitle.length, process.slug).toBeLessThanOrEqual(60);
  });

  test('the name of the site never goes before a colon: Google turns it around and leaves the rest in lower case', () => {
    for (const [path, { title }] of Object.entries(PAGES)) expect(title, path).toMatch(/^(?!Trama:)¿?\p{Lu}/u);
  });

  /** What `components/` already has. A page that writes it again is how pages start to look different. */
  const SHARED = {
    Inside: /className="(link|way)"|<(a|Link)\b[^>]*className="[^"]*\b(link|action|way)\b|items-center[^"]* link"/,
    Small: /className="[^"]*text-small text-muted/,
    Bullets: /list-\[square\]/,
    Row: /<li[^>]*border-t border-hair/,
    Box: /<(section|div)[^>]*rounded-card/,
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
  test('letters the font does not have are written another way', () => {
    expect(drawable('Post\u2011alta: ≥\u202f12 años, β-bloqueantes y Kovač 🧠 (N\u0303)')).toBe(
      'Post-alta: >= 12 años, beta-bloqueantes y Kovac (Ñ)',
    );
    expect(drawable('¿Qué cambió? «Ley 19.529», 1.º–3.º…')).toBe('¿Qué cambió? «Ley 19.529», 1.º–3.º…');
  });
  test('drawing any letter we let through asks nobody for a font', async () => {
    const asked: string[] = [];
    const { fetch } = globalThis;
    vi.stubGlobal('fetch', async (address: string | URL | Request, init?: RequestInit) => {
      const url = address instanceof Request ? address.url : String(address);
      // The drawing engine loads itself from a `data:` address.
      if (url.startsWith('data:')) return fetch(address, init);
      asked.push(url);
      throw new Error('no network');
    });
    const font = (file: string, weight: 400 | 700) => ({ name: 'Rambla', data: readFileSync(`assets/fonts/${file}`), weight });
    const fonts = [font('Rambla-Regular.ttf', 400), font('Rambla-Bold.ttf', 700)];
    const draw = (words: string) =>
      new ImageResponse(createElement(ShareCard, { card: { ...cardOf('/datos')!, title: words, note: words } }), {
        ...CARD_SIZE,
        fonts,
      }).arrayBuffer();
    const all = Array.from({ length: 0x3000 }, (_, code) => String.fromCodePoint(code)).filter(
      (letter) => drawable(`a${letter}`) === `a${letter}`,
    );
    expect(all.length).toBeGreaterThan(190);
    expect((await draw(all.join(''))).byteLength).toBeGreaterThan(10_000);
    expect(asked).toEqual([]);
    // And it would have been seen.
    await draw('≥').catch(() => undefined);
    expect(asked).not.toEqual([]);
    vi.unstubAllGlobals();
  }, 30_000);
  test('delicate subjects carry the help line', () => {
    expect(cardOf('/datos')!.sensitive).toBe(true);
    expect(cardOf('/seguimiento/prevencion-suicidio')!.sensitive).toBe(true);
  });
});

test('a long title goes without the name of the site, which would only cut it', () => {
  expect(pageMetadata('/noticias', { title: 'Noticias' }).title).toBe('Noticias');
  const long = 'El MSP habilita al médico general a indicar sertralina, fluoxetina y escitalopram';
  expect(pageMetadata('/noticias', { title: long }).title).toEqual({ absolute: long });
});

test('a page keeps the site name, the feed and the image whatever it changes', () => {
  const meta = pageMetadata('/noticias', { title: 'Otro', canonical: '/noticias?pagina=2' });
  expect(meta.openGraph).toMatchObject({ siteName: 'Trama', title: 'Otro', url: '/noticias?pagina=2' });
  expect(meta.alternates).toMatchObject({ canonical: '/noticias?pagina=2', types: { 'application/rss+xml': '/feed.xml' } });
});
