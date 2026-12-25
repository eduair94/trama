import { expect, test } from 'vitest';
import { agreed } from '@/pipeline/pictures';

test('accents, spaces and the sign of a number do not make two readings different', () => {
  const one = ['TÍTULOS: Principio activo | Nº', 'Paliperidona | TRÁMITE N°27743'];
  expect(agreed(one, ['TITULOS: Principio  activo | N°', 'Paliperidona |TRAMITE Nº 27743'])).toEqual({ rows: one, doubtful: 0 });
});

test.each([
  ['a mark in another column', 'Esketamina | X | ', 'Esketamina |  | X'],
  ['a date in another column', 'Esketamina |  | 12/03/2024', 'Esketamina | 12/03/2024 | '],
  ['another mark', 'Esketamina | ✓', 'Esketamina | ✗'],
])('%s is another thing', (_, one, other) => {
  expect(agreed([one], [other])).toEqual({ rows: [], doubtful: 1 });
});

test('a row counts as many times as both saw it', () => {
  expect(agreed(['A | 1', 'A | 1'], ['A | 1', 'Litio | APROBADA'])).toEqual({ rows: ['A | 1'], doubtful: 1 });
});

test('under titles the readings do not agree on, no row of that table counts', () => {
  const table = (title: string) => [`TÍTULOS: Nombre | ${title}`, 'Litio | X', 'TÍTULOS: Año | Total', '2026 | 4'];
  expect(agreed(table('Aprobado'), table('En trámite'))).toEqual({ rows: ['TÍTULOS: Año | Total', '2026 | 4'], doubtful: 2 });
});
