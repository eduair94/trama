import { describe, expect, test } from 'vitest';
import { CHECKED_ON, FORMULARY, LIST, LOCAL_USE, MEDICINES, NO_COUNT, USE } from '@/content/medicines';
import { addressOf, filtersFrom, findMedicines, mostUsed, situationsOf } from '@/lib/medicines';
import { worksWith } from '@/lib/research';
import { harmInStory } from '@/lib/careful';

const isLink = (url: string) => /^https:\/\/[^\s]+$/.test(url);
const named = (slug: string) => MEDICINES.find((medicine) => medicine.slug === slug)!;

describe('medicines', () => {
  test('each one is there once, and what its columns do not say names its source', () => {
    expect(new Set(MEDICINES.map(({ slug }) => slug)).size).toBe(MEDICINES.length);
    expect(CHECKED_ON).toMatch(/^\d{4}-\d\d-\d\d$/);
    for (const { url } of [LIST, USE, ...FORMULARY, ...NO_COUNT]) expect(isLink(url), url).toBe(true);
    for (const { name, note } of MEDICINES) {
      if (!note) continue;
      expect(isLink(note.source.url), name).toBe(true);
      expect(note.text, name).toMatch(/\.$/);
      expect(note.text, name).not.toMatch(/[—–!¡]/);
      expect(harmInStory(note.text), name).toEqual([]);
    }
  });

  test('the page says 17 medicines with a figure of use and seven benzodiazepines that add up to 39', () => {
    const used = mostUsed();
    expect(used).toHaveLength(17);
    expect(used.slice(0, 3).map(({ name }) => name)).toEqual(['Flunitrazepam', 'Alprazolam', 'Sertralina']);
    const sumOf = (slugs: string[]) => Math.round(slugs.reduce((sum, slug) => sum + named(slug).used!, 0));
    expect(sumOf(['flunitrazepam', 'alprazolam', 'diazepam', 'clonazepam', 'lorazepam', 'bromazepam', 'midazolam'])).toBe(39);
  });

  test('what is not in the list is never said to be unregistered: one that is approved is missing from it', () => {
    expect(situationsOf(named('lisdexanfetamina'))).toEqual(['espera']);
    expect(situationsOf(named('sertralina'))).toEqual(['formulario']);
    expect(situationsOf(named('pregabalina'))).toEqual(['registrado']);
    expect(situationsOf(named('nicotina-en-parches-o-chicles'))).toEqual(['formulario', 'ausente']);
    for (const medicine of MEDICINES) expect(situationsOf(medicine).length, medicine.name).toBeGreaterThan(0);
  });

  test('is found by its name without accents and by what was chosen', () => {
    const found = (search: Record<string, string>) => findMedicines(filtersFrom(search)).map(({ name }) => name);
    expect(found({ q: 'bupropion' })).toEqual(['Bupropión', 'Dextrometorfano con bupropión']);
    expect(found({ grupo: 'atencion', estado: 'espera' })).toEqual(['Lisdexanfetamina']);
    expect(found({ grupo: 'inventado' })).toHaveLength(MEDICINES.length);
    expect(addressOf(filtersFrom({ q: 'litio', grupo: 'animo', otro: 'x' }))).toBe('/tratamientos/medicamentos?q=litio&grupo=animo');
  });

  test('the studies it tells are in the catalog', () => {
    expect(worksWith(LOCAL_USE.map(({ id }) => id))).toHaveLength(LOCAL_USE.length);
  });
});
