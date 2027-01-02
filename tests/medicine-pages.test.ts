import { describe, expect, test } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import known from '@/content/medicine-pages.json';
import { MEDICINES } from '@/content/medicines';
import { ASSIGNED, FOLLOW } from '@/content/spending';
import type { Article } from '@/lib/articles';
import { linkingMedicines, medlineOf, medlineUrl, mostBought, namingMedicines } from '@/lib/medicine-pages';
import { boughtFrom, mostOften, pagesIn } from '@/pipeline/medicine-pages';

const slugs = MEDICINES.map(({ slug }) => slug);
const named = (...texts: string[]) =>
  namingMedicines(texts).map((pieces) => pieces.flatMap((piece) => (typeof piece === 'string' ? [] : [piece.slug])));

describe('the pages of other sites about a medicine', () => {
  test('belong to a medicine of the list, each one its own', () => {
    for (const slug of [...Object.keys(known.medline), ...Object.keys(known.bought)]) expect(slugs).toContain(slug);
    const ids = Object.values(known.medline).map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(medlineUrl(medlineOf('sertralina')!)).toBe('https://medlineplus.gov/spanish/druginfo/meds/a697048-es.html');
    expect(medlineUrl(medlineOf('melatonina')!)).toBe('https://medlineplus.gov/spanish/druginfo/natural/940.html');
  });
  test('are about that medicine: its name starts as the title, or is in it', () => {
    const bare = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    for (const { slug, name } of MEDICINES) {
      const page = medlineOf(slug);
      if (page && slug !== 'nicotina-en-parches-o-chicles') expect(bare(page.title), name).toContain(bare(name).slice(0, 5));
    }
  });
  test('what was bought most often goes first', () => {
    const times = mostBought().map(({ times }) => times);
    expect(times).toEqual([...times].sort((a, b) => b - a));
  });
});

describe('a medicine named in a text', () => {
  test('leads to its page the first time it is named, whatever its accents, and the text stays the same', () => {
    expect(named('La Sertralina y el litio.', 'Otra vez sertralina, y bupropion.')).toEqual([['sertralina', 'litio'], ['bupropion']]);
    const text = 'Ácido valproico, ESKETAMINA y nada más.';
    const pieces = namingMedicines([text])[0]!;
    expect(pieces.map((piece) => (typeof piece === 'string' ? piece : piece.words)).join('')).toBe(text);
    expect(named(text)).toEqual([['valproato-y-divalproato', 'esketamina']]);
  });
  test('is the whole word, and the longest name', () => {
    expect(named('La ketamina, los litios y el desvenlafaxina-algo.')).toEqual([[]]);
    expect(named('Dextrometorfano con bupropión.')).toEqual([['dextrometorfano-con-bupropion']]);
    expect(named('La nicotina y una tianeptina sin página.')).toEqual([[]]);
  });
  test('in an article does not touch a link, a source or bold letters', () => {
    const sections = [
      {
        id: 'a',
        title: 'Clonazepam',
        blocks: [{ type: 'text', text: ['[La sertralina](/temas/x) y **la sertralina**.[^sertralina]', 'Sertralina y litio.'] }],
      },
    ] as unknown as Article['sections'];
    const { sections: linked, some } = linkingMedicines(sections);
    expect(some).toBe(true);
    expect(linked[0]!.title).toBe('Clonazepam');
    expect((linked[0]!.blocks[0] as { text: string[] }).text).toEqual([
      '[La sertralina](/temas/x) y **la [sertralina](https://medlineplus.gov/spanish/druginfo/meds/a697048-es.html)**.[^sertralina]',
      'Sertralina y [litio](https://medlineplus.gov/spanish/druginfo/meds/a681039-es.html).',
    ]);
  });
  test('nor a link with brackets in its address, which the page reads in the same way', () => {
    const text = '[el litio](https://x.org/Litio_(medicamento)) y la sertralina';
    const sections = [{ id: 'a', title: 'A', blocks: [{ type: 'text', text: [text] }] }] as unknown as Article['sections'];
    const [linked] = (linkingMedicines(sections).sections[0]!.blocks[0] as { text: string[] }).text;
    expect(linked).toMatch(/^\[el litio\]\(https:\/\/x\.org\/Litio_\(medicamento\)\) y la \[sertralina\]/);
  });
  test('the pages for a crisis never use these links', () => {
    for (const file of ['components/situation.tsx', 'components/concern.tsx', 'app/ayuda/page.tsx', 'components/answer.tsx'])
      expect(readFileSync(file, 'utf8'), file).not.toMatch(/\.\/medicine'|components\/medicine'| medicines /);
    for (const file of readdirSync('app/que-hacer', { recursive: true, encoding: 'utf8' }).filter((name) => name.endsWith('.tsx')))
      expect(readFileSync(`app/que-hacer/${file}`, 'utf8'), file).not.toContain('components/medicine');
  });
});

describe('the weekly reading', () => {
  test('takes the pages of an index, in Spanish only', () => {
    const html = `<li><a href="./meds/a697048-es.html">Sertralina</a></li><li><a href="./meds/a1.html">English</a></li>`;
    expect([...pagesIn(html)]).toEqual([['a697048', 'Sertralina']]);
  });
  test('gives a price only with enough purchases in pesos, by the unit with more of them', () => {
    const product = { canonicalName: 'X', lineCount: 9, buyerCount: 2, firstYear: 2005, lastYear: 2026 };
    const price = (currency: string, unitName: string, n: number, p50: number, p75 = p50) => ({
      currency,
      unitName,
      n,
      p25: p50,
      p50,
      p75,
    });
    expect(boughtFrom('1', { ...product, priceUnits: [price('UYU', 'comprimido', 4, 1), price('USD', 'comprimido', 90, 1)] })).toEqual({
      code: '1',
      name: 'X',
      times: 9,
      buyers: 2,
      from: 2005,
      to: 2026,
    });
    expect(
      boughtFrom('1', { ...product, priceUnits: [price('UYU', 'caja', 6, 80), price('UYU', 'comprimido (cp)', 50, 2.904)] }).price,
    ).toEqual({ middle: 2.9, unit: 'comprimido', of: 50 });
    // Tablets and ampoules noted as one thing: no price is better than one in between.
    expect(boughtFrom('1', { ...product, priceUnits: [price('UYU', 'ampolla', 12, 4, 690)] }).price).toBeUndefined();
  });
  test('looks for the form that is bought most, and not for what only has the name in it', () => {
    const product = (canonicalName: string, lineCount: number, isService = false) => ({
      code: canonicalName,
      canonicalName,
      lineCount,
      isService,
    });
    const found = [
      product('ESCITALOPRAM (COMPRIMIDOS)', 369),
      product('CITALOPRAM (COMPRIMIDOS)', 38),
      product('CITALOPRAM (GOTAS)', 50),
      product('DOSIFICACION DE CITALOPRAM', 90, true),
      product('CITALOPRAM (USO VETERINARIO)', 80),
      product('ESTANDAR DE CITALOPRAM', 70),
    ];
    expect(mostOften('Citalopram', found)?.code).toBe('CITALOPRAM (GOTAS)');
    expect(mostOften('Clordiazepóxido', found)).toBeUndefined();
  });
});

test('the budget for mental health: each amount names its article, and the years add up', () => {
  for (const { source, what } of ASSIGNED) {
    expect(source.url).toMatch(/^https:\/\/www\.impo\.com\.uy\/bases\/leyes\/20446-2025\/\d+$/);
    expect(what).toMatch(/\.$/);
  }
  expect(ASSIGNED.reduce((sum, { first }) => sum + first, 0)).toBe(234_750_000);
  expect(ASSIGNED.reduce((sum, { later }) => sum + later, 0)).toBe(257_750_000);
  for (const [href] of FOLLOW) expect(href).toMatch(/^https:\/\/conlatuya\.checkleaked\.cc\/investigaciones\//);
});
