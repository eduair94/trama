import { describe, expect, test } from 'vitest';
import { figures, harmfulWords, inventedFigures, problemsOf, unprovedClaims, type Draft, type Evidence } from '@/pipeline/check';

const evidence: Evidence[] = [
  {
    title: 'MSP pide plan a ASSE',
    body: 'La Ordenanza 1.436 fija diez días para presentar el plan. La inversión es de 33.953.171 pesos y la tasa fue 19,16. “Se requiere un plan de acción”, dijo.',
    published: '2026-12-21T12:00:00.000Z',
  },
];
const draft = (more: Partial<Draft> = {}): Draft => ({
  title: 'El MSP pide un plan',
  summary: 'La ordenanza 1436 da 10 días.',
  plain: [],
  pro: [],
  unknowns: [],
  disagreement: '',
  claims: [
    { text: 'a', quote: 'fija diez días para presentar el plan', source: 1 },
    { text: 'b', quote: 'Se requiere un plan de acción', source: 1 },
  ],
  ...more,
});

test('thousands, decimals and leading zeros are read as the same figure', () => {
  expect(figures('1.436 y 19,16 y 33.953.171 y 08')).toEqual(['1436', '19.16', '33953171', '8']);
});
describe('figures', () => {
  test('written as a word or as part of the publication date they count as known', () => {
    expect(inventedFigures(draft({ plain: ['El 21 de diciembre de 2026 se dieron 10 días.'] }), evidence)).toEqual([]);
  });
  test('one that no source has is reported', () => {
    expect(inventedFigures(draft({ plain: ['Alcanza a 300 personas.'] }), evidence)).toEqual(['300']);
  });
});
test('a quote must be in the source it names, whatever its quote marks and accents', () => {
  expect(unprovedClaims(draft(), evidence)).toEqual([]);
  const made = { text: 'c', quote: 'el hospital cierra mañana mismo', source: 1 };
  expect(unprovedClaims(draft({ claims: [made, { ...made, quote: 'fija diez días para presentar', source: 2 }] }), evidence)).toHaveLength(
    2,
  );
});
test('method, notes and judging words stop a text about suicide, and only that', () => {
  expect(harmfulWords(draft({ summary: 'Muerte por suicidio: dejó una nota.' }))).toEqual(['menciona una nota']);
  expect(harmfulWords(draft({ summary: 'Se suicidó con arma de fuego.' }))).toHaveLength(2);
  expect(harmfulWords(draft({ summary: 'Hubo tres suicidios consumados.' }))).toEqual(['usa una expresión desaconsejada']);
  expect(harmfulWords(draft({ summary: 'El hospital recibió disparos.' }))).toEqual([]);
});
test('a good draft has no problems and one without claims does', () => {
  expect(problemsOf(draft(), evidence)).toEqual([]);
  expect(problemsOf(draft({ claims: [] }), evidence)).toEqual(['Faltan afirmaciones con su cita textual.']);
});
