import { expect } from 'vitest';
import { harmfulWords } from '@/pipeline/check';

/* What more than one test file needs. */

export const DEPARTMENTS =
  'Artigas,Canelones,Cerro Largo,Colonia,Durazno,Flores,Florida,Lavalleja,Maldonado,Montevideo,Paysandú,Río Negro,Rivera,Rocha,Salto,San José,Soriano,Tacuarembó,Treinta y Tres'.split(
    ',',
  );
/** What a phone dials: a short line (*1020, 1934), or eight or nine digits, or 0800. */
export const DIALLABLE = /^(\*?\d{3,4}|0800 \d{4,5}|1950 \d{4}|2\d{3} \d{4}|4\d{3} \d{4}|09\d \d{3} \d{3}|\*\d{4})$/;

export const draft = (plain: string[]) => ({ title: '', summary: '', plain, pro: [], unknowns: [], disagreement: '', claims: [] });
/** The name of a group, in its own words. */
const OWN_NAMES = /Adictos a Internet y la Tecnología Anónimos/g;
/** What any text of these pages must pass. Suicide is checked page by page, as a reader meets it. */
export const wellWritten = (written: string[]) => {
  const texts = written.map((text) => text.replace(OWN_NAMES, 'ITAA'));
  expect(harmfulWords(draft(texts))).toEqual([]);
  expect(texts.filter((text) => /[—–!¡]|\*\*/.test(text))).toEqual([]);
  expect(texts.filter((text) => /\b(adict[oa]s?|loc[oa]s?|enferm[oa]s? mental(es)?|minusv[aá]lid[oa]s?|sufren? de)\b/i.test(text))).toEqual(
    [],
  );
  expect(texts.filter((text) => !text.trim())).toEqual([]);
};
export const unique = (list: string[]) => expect(new Set(list).size).toBe(list.length);
export const linked = (urls: string[]) => {
  unique(urls);
  for (const url of urls) expect(url).toMatch(/^https?:\/\/[^\s]+$/);
};
