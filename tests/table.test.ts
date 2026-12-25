import { describe, expect, test } from 'vitest';
import { orderFrom, sorted } from '@/components/table';

const COLUMNS = [{ label: 'Lugar', text: true }, { label: 'Personas' }];

describe('the order of a table', () => {
  test('comes from the address only when the table can give it', () => {
    expect(orderFrom('0-asc', COLUMNS)).toEqual({ column: 0, down: false });
    expect(orderFrom('1-desc', COLUMNS)).toEqual({ column: 1, down: true });
    for (const wrong of [undefined, null, '', '2-asc', '1', '1-DESC', '-1-asc', '1-asc-0', '99999999999-asc'])
      expect(orderFrom(wrong, COLUMNS), String(wrong)).toBeUndefined();
  });
  test('leaves whoever has no data at the end, up or down', () => {
    const rows = [
      ['Artigas', { show: 'Sin datos', value: null }],
      ['Rocha', 3],
      ['Ñandubay', 1],
    ];
    const names = (column: number, down: boolean) => sorted(rows, { column, down }).map(([name]) => name);
    expect(names(1, true)).toEqual(['Rocha', 'Ñandubay', 'Artigas']);
    expect(names(1, false)).toEqual(['Ñandubay', 'Rocha', 'Artigas']);
    expect(names(0, false)).toEqual(['Artigas', 'Ñandubay', 'Rocha']);
  });
});
