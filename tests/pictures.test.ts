import { expect, test } from 'vitest';
import { agreed } from '@/pipeline/pictures';

test('accents, spaces, the sign of a number and a last colon do not make two readings different', () => {
  const one = ['TÍTULOS: Principio activo | Nº', 'Paliperidona | TRÁMITE N°27743', 'Productos aprobados:'];
  const other = ['TITULOS: Principio  activo | N°', 'Paliperidona |TRAMITE Nº 27743', 'Productos aprobados'];
  expect(agreed(one, other)).toEqual({ rows: one, doubtful: 0, trusted: true });
});

test.each([
  ['a mark in another column', 'Esketamina | X | ', 'Esketamina |  | X'],
  ['a date in another column', 'Esketamina |  | 12/03/2024', 'Esketamina | 12/03/2024 | '],
  ['another mark', 'Esketamina | ✓', 'Esketamina | ✗'],
])('%s is another thing', (_, one, other) => {
  expect(agreed([one, 'Litio | X'], [other, 'Litio | X'])).toEqual({ rows: ['Litio | X'], doubtful: 1, trusted: true });
});

test('a full row where one reading joined two cells is in doubt, but it is not a heading', () => {
  const one = ['Litio | 1 CELSIUS | EN EVALUACIÓN', 'Zuranolona | 2 LIBRA | APROBADO'];
  const other = ['Litio | 1 CELSIUS EN EVALUACIÓN | ', one[1]!];
  expect(agreed(one, other)).toEqual({ rows: [one[1]], doubtful: 1, trusted: true });
  expect(agreed(other, one)).toEqual({ rows: [one[1]], doubtful: 1, trusted: true });
});

test('a row counts as many times as both saw it', () => {
  expect(agreed(['A | 1', 'A | 1'], ['A | 1', 'Litio | APROBADA'])).toEqual({ rows: ['A | 1'], doubtful: 1, trusted: true });
});

const HEADINGS = [
  ['titles that differ', 'TÍTULOS: Nombre | Aprobado', 'TÍTULOS: Nombre | En trámite'],
  ['titles that differ, one without its accent', 'TITULOS: Nombre | Aprobado', 'Nombre | Aprobado'],
  ['a heading that differs', 'Solicitudes en trámite', 'Solicitudes aprobadas'],
  ['a heading only the first one saw', 'Solicitudes en trámite |  | ', undefined],
  ['a heading only the second one saw', undefined, 'Solicitudes en trámite'],
  ['a numbered section only one saw', '2 | Solicitudes en trámite | ', undefined],
  ['titles neither could read', 'TÍTULOS: Nombre | [ilegible]', 'TÍTULOS: Nombre | [ilegible]'],
  ['titles that come from a picture before', 'TÍTULOS: Nombre | [sigue]', 'TÍTULOS: Nombre | [sigue]'],
] as const;
test.each(HEADINGS)('from %s, no row counts, whatever comes later', (_, one, other) => {
  const table = (heading?: string) => [
    'Litio | X',
    ...(heading ? [heading] : []),
    'Zuranolona | X | 3',
    'TÍTULOS: Año | Total',
    '2026 | 4',
  ];
  expect(agreed(table(one), table(other))).toEqual({ rows: ['Litio | X'], doubtful: 4, trusted: false });
});
