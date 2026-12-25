'use client';

import { useId, useState, type ReactNode } from 'react';
import { cx } from './cx';
import { input } from './search-input';

export type Value = string | number | null;
/** What a cell shows and, when that is not enough to put the rows in order, the value behind it. `null`: no data, always last. */
export type Cell = string | number | { show: ReactNode; value: Value };
export interface Column {
  label: string;
  /** Words, not a figure: to the left, from A to Z, and as wide as the card on a phone. */
  text?: boolean;
}
interface Order {
  column: number;
  down: boolean;
}

const isPlain = (cell: Cell) => typeof cell !== 'object';
const valueOf = (cell: Cell): Value => (typeof cell === 'object' ? cell.value : cell);
const shownIn = (cell: Cell): ReactNode => (typeof cell === 'object' ? cell.show : cell);

export function sorted(rows: Cell[][], { column, down }: Order) {
  const sign = down ? -1 : 1;
  return rows.toSorted((one, other) => {
    const [a, b] = [valueOf(one[column]!), valueOf(other[column]!)];
    if (a === null || b === null) return Number(a === null) - Number(b === null);
    return sign * (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), 'es'));
  });
}

/** With few rows everything is in sight and there is nothing to look for. */
const FEW = 6;

/**
 * A table that the reader puts in order from its headings. On a phone each row is a card with its labels, and the order
 * is chosen from a list; with two columns it fits as it is. The first column names the row. The roles are written out
 * because a browser forgets that something is a table once it is drawn as cards. Without JavaScript it is a plain table.
 */
export function Table({ caption, columns, rows }: { caption: string; columns: Column[]; rows: Cell[][] }) {
  const [order, setOrder] = useState<Order>();
  const id = useId();
  const cards = columns.length > 2;
  /** Names start at A and years or figures at the highest. */
  const startsDown = (column: number) => !columns[column]!.text;
  const choose = (column: number) => setOrder({ column, down: order?.column === column ? !order.down : startsDown(column) });
  const side = (column: number) => (columns[column]!.text || !column ? 'text-left' : 'text-right');
  const grow = columns[0]!.text ? 'w-2/5' : undefined;
  return (
    <div className="mt-4 font-sans text-small md:text-body">
      {cards && rows.length > FEW && (
        <div className="mb-3 sm:hidden noscript:hidden">
          <label htmlFor={id} className="mb-1 block font-bold">
            Ordenar por
          </label>
          <select
            id={id}
            className={input}
            value={order ? `${order.column} ${order.down}` : ''}
            onChange={(event) => {
              const [column, down] = event.target.value.split(' ');
              setOrder(column ? { column: Number(column), down: down === 'true' } : undefined);
            }}
          >
            <option value="">Sin ordenar</option>
            {columns.flatMap(({ label, text }, column) =>
              [startsDown(column), !startsDown(column)].map((down) => (
                <option key={`${column} ${down}`} value={`${column} ${down}`}>
                  {label}, {text ? (down ? 'de la Z a la A' : 'de la A a la Z') : down ? 'de mayor a menor' : 'de menor a mayor'}
                </option>
              )),
            )}
          </select>
        </div>
      )}
      <table role="table" className={cx('w-full table-fixed border-separate border-spacing-0', cards && 'max-sm:block')}>
        <caption className={cx('mb-2 text-left font-bold', cards && 'max-sm:block')}>{caption}</caption>
        <thead role="rowgroup" className={cx(cards && 'max-sm:hidden')}>
          <tr role="row">
            {columns.map(({ label }, column) => {
              const current = order?.column === column;
              return (
                <th
                  key={label}
                  role="columnheader"
                  scope="col"
                  aria-sort={current ? (order.down ? 'descending' : 'ascending') : undefined}
                  className={cx('sticky top-0 border-b-3 border-line bg-paper align-bottom', side(column), !column && grow)}
                >
                  <button
                    type="button"
                    onClick={() => choose(column)}
                    className={cx(
                      'min-h-11 w-full cursor-pointer py-2 font-bold hover:underline noscript:pointer-events-none',
                      side(column),
                      column > 0 && 'pl-2',
                    )}
                  >
                    {label}
                    <svg viewBox="0 0 10 12" aria-hidden="true" className="ml-1 inline-block h-3 w-2.5 noscript:hidden">
                      <path d="M5 0l4 5H1z" className={current && !order.down ? 'fill-current' : 'fill-muted opacity-60'} />
                      <path d="M5 12L1 7h8z" className={current && order.down ? 'fill-current' : 'fill-muted opacity-60'} />
                    </svg>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody role="rowgroup" className={cx(cards && 'max-sm:block max-sm:space-y-3')}>
          {(order ? sorted(rows, order) : rows).map(([name, ...cells]) => (
            <tr
              key={String(valueOf(name!))}
              role="row"
              className={cx(
                cards && 'max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:gap-y-2 max-sm:border-2 max-sm:border-hair max-sm:p-3',
              )}
            >
              <th
                role="rowheader"
                scope="row"
                className={cx(
                  'border-b border-hair py-1.5 text-left font-bold',
                  cards && 'max-sm:col-span-2 max-sm:border-0 max-sm:py-0 max-sm:text-body',
                )}
              >
                {shownIn(name!)}
              </th>
              {cells.map((cell, index) => {
                const { label, text } = columns[index + 1]!;
                return (
                  <td
                    key={label}
                    role="cell"
                    className={cx(
                      'border-b border-hair py-1.5 pl-2',
                      side(index + 1),
                      isPlain(cell) && 'tabular-nums',
                      cards && 'max-sm:border-0 max-sm:p-0 max-sm:text-left',
                      cards && text && 'max-sm:col-span-2',
                    )}
                  >
                    {cards && <span className="block text-muted sm:hidden">{label}</span>}
                    {shownIn(cell)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
