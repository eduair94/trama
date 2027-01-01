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
  expect(harmfulWords(draft({ summary: 'Un estudio sobre suicidio leyó las notas que dejaron.' }))).toEqual(['menciona una nota']);
  expect(harmfulWords(draft({ summary: 'Se suicidó con arma de fuego.' }))).toHaveLength(2);
  expect(harmfulWords(draft({ summary: 'Hubo tres suicidios consumados.' }))).toEqual(['usa una expresión desaconsejada']);
  expect(harmfulWords(draft({ summary: 'El hospital recibió disparos.' }))).toEqual([]);
});
test.each([
  'se colgó',
  'saltó de un puente',
  'se tiró desde la ventana de un cuarto piso',
  'con un arma',
  'por ingesta de medicamentos',
  'se cortó las venas',
  'se prendió fuego',
  'se mató',
  'logró suicidarse',
  'fue un intento de suicidio fallido',
  'fue un intento de autoeliminación frustrado',
])('a text about suicide that says «%s» does not go out', (words) => {
  expect(harmfulWords(draft({ summary: `Investigan un suicidio: ${words}.` }))).not.toEqual([]);
});
test.each([
  'La tasa de suicidio bajó en Salto de un año a otro.',
  'En Salto de la mano de la intendencia abrió un centro para prevenir el suicidio.',
  'El plan de prevención del suicidio se colgará en la web.',
  'El plan de prevención del suicidio se colgó en la web del MSP.',
  'Si se colgó la llamada a la línea de prevención del suicidio, volvé a llamar.',
  'Se colgaron carteles con la línea de prevención del suicidio.',
  'Prevención del suicidio: si la llamada se colgó, volvé a llamar.',
  'El equipo saltó de un piso a otro para la charla sobre suicidio.',
  'El asalto de un edificio y la charla sobre suicidio fueron el mismo día.',
  'Colgaron carteles con la línea de prevención del suicidio en cada piso del hospital.',
  'Tras un intento de autoeliminación, el prestador llama en 24 horas.',
  'La línea de prevención del suicidio atiende todo el día. Si tomaste algo, llamá al 105.',
])('a text about prevention goes out: %s', (summary) => {
  expect(harmfulWords(draft({ summary }))).toEqual([]);
});
test.each(['text', 'quote'])('the public %s of a claim is checked with the rest of the story', (field) => {
  const claim = { ...draft().claims[0]!, [field]: 'Hubo un intento de suicidio fallido.' };
  expect(harmfulWords(draft({ claims: [claim] }))).toContain('usa una expresión desaconsejada');
});
test('a good draft has no problems and one without claims does', () => {
  expect(problemsOf(draft(), evidence)).toEqual([]);
  const facts = [{ title: '', body: 'El límite para cerrar esos lugares se corrió al año 2077.', published: '' }];
  expect(problemsOf(draft({ summary: 'El límite es 2077.' }), evidence)).toHaveLength(1);
  expect(problemsOf(draft({ summary: 'El límite es 2077.' }), evidence, facts)).toEqual([]);
  const quoted = { text: 'Cambió el límite.', quote: 'El límite para cerrar esos lugares se corrió', source: evidence.length + 1 };
  expect(problemsOf(draft({ claims: [...draft().claims, quoted] }), evidence, facts)).toEqual([
    expect.stringContaining('no aparece textual'),
  ]);
  expect(problemsOf(draft({ claims: [] }), evidence)).toEqual(['Faltan afirmaciones con su cita textual.']);
});
