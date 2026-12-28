'use client';

import { useState, type ReactNode } from 'react';
import { cx } from './cx';
import { Sheet, useOpen } from './sheet';
import { Tick } from './symbols';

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

/**
 * A table that fits every screen: on a phone each row is a card with its labels, and with two columns it fits as it is.
 * The first column names the row. The roles are written out because a browser forgets that something is a table once it
 * is drawn as cards.
 *
 * `sortable` is for a table with enough rows to look for something in: the reader orders it from its headings, or from a
 * list on a phone.
 */
export function Table({ caption, columns, rows, sortable }: { caption: string; columns: Column[]; rows: Cell[][]; sortable?: boolean }) {
  const [order, setOrder] = useState<Order>();
  const cards = columns.length > 2;
  /** Names start at A and years or figures at the highest. */
  const startsDown = (column: number) => !columns[column]!.text;
  const nextOf = (column: number): Order => ({ column, down: order?.column === column ? !order.down : startsDown(column) });
  const side = (column: number) => (columns[column]!.text || !column ? 'text-left' : 'text-right');
  /** A text needs more room than a figure: the one before it ends where the text begins. */
  const before = (column: number) => column > 0 && (columns[column]!.text ? 'pl-6' : 'pl-2');
  const grow = columns[0]!.text ? 'w-2/5' : undefined;
  return (
    <div className="my-4 text-small last:mb-0 md:text-body">
      {sortable && cards && <Orders columns={columns} order={order} startsDown={startsDown} onChange={setOrder} />}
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
                  className={cx('sticky top-header border-b-3 border-line bg-paper align-bottom', side(column), !column && grow)}
                >
                  {sortable ? (
                    <button
                      type="button"
                      onClick={() => setOrder(nextOf(column))}
                      className={cx(
                        'min-h-11 w-full cursor-pointer rounded-control py-2 font-bold hover:bg-tint',
                        side(column),
                        before(column),
                      )}
                    >
                      {label}
                      <svg viewBox="0 0 10 12" aria-hidden="true" className="ml-1 inline-block h-3 w-2.5">
                        <path d="M5 0l4 5H1z" className={current && !order.down ? 'fill-current' : 'fill-muted opacity-60'} />
                        <path d="M5 12L1 7h8z" className={current && order.down ? 'fill-current' : 'fill-muted opacity-60'} />
                      </svg>
                    </button>
                  ) : (
                    <span className={cx('block py-2 font-bold', before(column))}>{label}</span>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        {/* A link that takes the focus stops under the headings, which stay in sight. */}
        <tbody role="rowgroup" className={cx('[&_a]:scroll-mt-20', cards && 'max-sm:block max-sm:space-y-3')}>
          {(order ? sorted(rows, order) : rows).map(([name, ...cells]) => (
            <tr
              key={String(valueOf(name!))}
              role="row"
              className={cx(
                cards &&
                  'max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:gap-y-2 max-sm:rounded-card max-sm:border max-sm:border-hair max-sm:bg-surface max-sm:p-4',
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
                      'border-b border-hair py-1.5',
                      before(index + 1),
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

/** The orders of a table on a phone, where its headings are not in sight. */
function Orders({
  columns,
  order,
  startsDown,
  onChange,
}: {
  columns: Column[];
  order?: Order;
  startsDown: (column: number) => boolean;
  onChange: (order?: Order) => void;
}) {
  const [open, setOpen] = useOpen();
  const options = [
    { label: 'Sin ordenar', order: undefined },
    ...columns.flatMap(({ label, text }, column) =>
      [startsDown(column), !startsDown(column)].map((down) => ({
        label: `${label}, ${text ? (down ? 'de la Z a la A' : 'de la A a la Z') : down ? 'de mayor a menor' : 'de menor a mayor'}`,
        order: { column, down },
      })),
    ),
  ];
  const isCurrent = (other?: Order) => other?.column === order?.column && other?.down === order?.down;
  return (
    <div className="mb-3 sm:hidden">
      <Sheet title="Ordenar por" summary={options.find((option) => isCurrent(option.order))!.label} open={open} onOpenChange={setOpen}>
        <ul data-answers className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-hair px-2 pt-2 pb-4">
          {options.map((option) => (
            <li key={option.label}>
              <button
                type="button"
                aria-pressed={isCurrent(option.order)}
                className="pick w-full text-left"
                onClick={() => {
                  onChange(option.order);
                  setOpen(false);
                }}
              >
                <span className="min-w-0 flex-1 wrap-anywhere">{option.label}</span>
                {isCurrent(option.order) && <Tick />}
              </button>
            </li>
          ))}
        </ul>
      </Sheet>
    </div>
  );
}
