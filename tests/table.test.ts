import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { Table, type Order, type Row } from '@/components/table';

const rows: Row[] = [
  ['Ávila', 9],
  ['Zapicán', { show: '1.200', value: 1200 }],
  ['Sin nada', { show: 'Sin datos', value: null }],
  { cells: ['Baltasar', 30], detail: 'Algo más' },
];
const columns = [{ label: 'Lugar', text: true }, { label: 'Personas' }];
const drawn = (props: { order?: Order; first?: number } = {}) =>
  renderToStaticMarkup(createElement(Table, { caption: 'Prueba', columns, rows, sortable: true, ...props }));
const names = (order?: Order) => [...drawn({ order }).matchAll(/<th[^>]*scope="row"[^>]*>([^<]*)/g)].map(([, name]) => name);

test('figures go by their value, not by how they are written, and what has no data is always last', () => {
  expect(names({ column: 1, down: true })).toEqual(['Zapicán', 'Baltasar', 'Ávila', 'Sin nada']);
  expect(names({ column: 1, down: false })).toEqual(['Ávila', 'Baltasar', 'Zapicán', 'Sin nada']);
});
test('names go in Spanish order, and without an order the rows stay as they were given', () => {
  expect(names({ column: 0, down: false })).toEqual(['Ávila', 'Baltasar', 'Sin nada', 'Zapicán']);
  expect(names()).toEqual(['Ávila', 'Zapicán', 'Sin nada', 'Baltasar']);
});
test('a row that waits for the button is in the page all the same, with its detail', () => {
  const html = drawn({ first: 3 });
  expect(html.match(/data-later/g)).toHaveLength(1);
  expect(html).toContain('Algo más');
  expect(html).toContain('Ver 1 más de 4');
  expect(drawn()).not.toContain('data-later');
});
