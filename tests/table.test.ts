import { expect, test } from 'vitest';
import { orderFrom, sorted, type Cell } from '@/components/table';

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
test('the order comes from the address only when the table can give it', () => {
  const columns = [{ label: 'Lugar', text: true }, { label: 'Personas' }];
  expect(orderFrom('0-asc', columns)).toEqual({ column: 0, down: false });
  expect(orderFrom('1-desc', columns)).toEqual({ column: 1, down: true });
  for (const wrong of [undefined, null, '', '2-asc', '1', '1-DESC', '-1-asc', '1-asc-0', '99999999999-asc'])
    expect(orderFrom(wrong, columns), String(wrong)).toBeUndefined();
});
