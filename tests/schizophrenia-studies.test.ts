import { describe, expect, test } from 'vitest';
import { SIGNALS } from '@/content/schizophrenia';
import { bibtex, ris } from '@/lib/ai-references';
import { harmIn } from '@/lib/careful';
import { VALIDATIONS } from '@/lib/ai-studies';
import {
  ALL,
  BY_SIGNAL,
  CATALOGUE,
  citedPatterns,
  DEVICES,
  findPatterns,
  GOALS,
  languagesOf,
  PATTERN_STUDIES,
  patternFilters,
  patternsAddress,
  STAGES,
  TOGETHER_COUNT,
  WITH_IMAGE,
  WORK_KINDS,
} from '@/lib/schizophrenia-studies';

describe('the catalogue of schizophrenia, recordings and AI', () => {
  test('has each study once, with words that the pages know', () => {
    expect(new Set(PATTERN_STUDIES.map(({ id }) => id)).size).toBe(PATTERN_STUDIES.length);
    for (const study of PATTERN_STUDIES) {
      const { id, signal, kind, goal, stage = [], validation, device, year, authors, accuracy, sens, spec, auc } = study;
      expect(id).toMatch(/^\d+$/);
      expect(signal.length, id).toBeGreaterThan(0);
      for (const key of signal) expect(Object.keys(SIGNALS), id).toContain(key);
      for (const key of stage) expect(Object.keys(STAGES), id).toContain(key);
      expect(Object.keys(WORK_KINDS), id).toContain(kind);
      expect(Object.keys(GOALS), id).toContain(goal);
      if (validation) expect([Object.keys(VALIDATIONS).includes(validation), kind], id).toEqual([true, 'modelo']);
      if (device) expect(Object.keys(DEVICES), id).toContain(device);
      for (const value of [accuracy, sens, spec]) if (value !== undefined) expect(value > 1 && value <= 100, id).toBe(true);
      if (auc !== undefined) expect(auc > 0 && auc <= 1, id).toBe(true);
      expect(year > 1950 && year <= Number(CATALOGUE.checkedOn.slice(0, 4)), id).toBe(true);
      expect(authors.length, id).toBeGreaterThan(0);
      for (const name of languagesOf(study)) expect(name, id).toMatch(/^[a-záéíóúñü ]{4,}$/i);
    }
  });
  test('says what each one found as the rest of the site does', () => {
    for (const { id, found } of PATTERN_STUDIES)
      if (found) {
        expect(harmIn(found), id).toEqual([]);
        // One word for each thing: what the abstracts call accuracy is "acierto" in every page.
        expect(found, id).not.toMatch(/[—–!¡;]|exactitud|precisi[oó]n|(?:los|pacientes|personas) esquizofr[eé]nic|\d%/);
        expect(found.split(/\s+/).length, id).toBeLessThanOrEqual(32);
      }
    expect(PATTERN_STUDIES.filter(({ found }) => !found).length).toBeLessThan(5);
  });
  test('was read twice in part, and the two readings agree', () => {
    for (const { read, kappa } of [CATALOGUE.agreed.in, CATALOGUE.agreed.signal]) expect(read >= 50 && kappa >= 0.8).toBe(true);
  });
  test('the sums of the page add up', () => {
    expect(ALL.works).toBe(PATTERN_STUDIES.length);
    for (const { signal, works, programs, elsewhere } of BY_SIGNAL) {
      expect(findPatterns({ senal: signal })).toHaveLength(works);
      expect(works > programs && programs >= elsewhere).toBe(true);
    }
    expect(findPatterns({ senal: ['cara', 'mirada', 'cuerpo'] })).toHaveLength(WITH_IMAGE.works);
    expect(findPatterns({ marca: 'juntas' })).toHaveLength(TOGETHER_COUNT);
    expect(findPatterns({ prueba: 'externa' })).toHaveLength(ALL.elsewhere);
  });
  test('is narrowed by the address, and what is unknown counts for nothing', () => {
    const filters = patternFilters({ senal: ['cara', 'nada'], tipo: 'modelo', q: ' Loch ', otra: 'x' });
    expect(filters).toEqual({ senal: 'cara', tipo: 'modelo', q: 'Loch' });
    expect(findPatterns(filters).length).toBeGreaterThan(0);
    expect(patternsAddress({ senal: 'cara' }, 2)).toBe('/investigacion/ia/esquizofrenia/estudios?senal=cara&pagina=2');
  });
  test('can be taken away whole to cite it', () => {
    const works = citedPatterns();
    expect(bibtex(works).match(/^@article\{pubmed\d+,$/gm)).toHaveLength(PATTERN_STUDIES.length);
    expect(ris(works).match(/^ER {2}- /gm)).toHaveLength(PATTERN_STUDIES.length);
    for (const line of bibtex(works).split('\n')) if (!/^ {2}(?:url|doi) =|^@/.test(line)) expect(line).not.toMatch(/(?<!\\)[&%$#_]/);
  });
});
