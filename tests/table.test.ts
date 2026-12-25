import { expect, test } from 'vitest';
import { sorted, type Cell } from '@/components/table';

const names = (rows: Cell[][]) => rows.map(([name]) => name);
const rows: Cell[][] = [
  ['Ávila', 9],
  ['Zapicán', { show: '1.200', value: 1200 }],
  ['Sin nada', { show: 'Sin datos', value: null }],
  ['Baltasar', 30],
];

test('figures go by their value, not by how they are written, and what has no data is always last', () => {
  expect(names(sorted(rows, { column: 1, down: true }))).toEqual(['Zapicán', 'Baltasar', 'Ávila', 'Sin nada']);
  expect(names(sorted(rows, { column: 1, down: false }))).toEqual(['Ávila', 'Baltasar', 'Zapicán', 'Sin nada']);
});
test('names go in Spanish order, and the rows given stay as they were', () => {
  expect(names(sorted(rows, { column: 0, down: false }))).toEqual(['Ávila', 'Baltasar', 'Sin nada', 'Zapicán']);
  expect(names(rows)[0]).toBe('Ávila');
});
