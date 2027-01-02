'use client';

import {
  createSortedRowModel,
  rowSortingFeature,
  tableFeatures,
  useTable,
  type ColumnDef,
  type Row as TableRow,
  type SortingState,
} from '@tanstack/react-table';
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { cx } from './cx';
import { Sheet, useOpen } from './sheet';
import { Tick } from './symbols';

export type Value = string | number | null;
/** What a cell shows and, when that is not enough to put the rows in order, the value behind it. `null`: no data, always last. */
export type Cell = string | number | { show: ReactNode; value: Value };
/** `detail`: what the columns do not say of a row. It goes under them, as wide as the table. */
export type Row = Cell[] | { cells: Cell[]; detail?: ReactNode };
export interface Column {
  label: string;
  /** Words, not a figure: to the left, and from A to Z. */
  text?: boolean;
}
export interface Order {
  column: number;
  down: boolean;
}

interface Line {
  cells: Cell[];
  detail?: ReactNode;
}
const lineOf = (row: Row): Line => (Array.isArray(row) ? { cells: row } : row);
const isPlain = (cell: Cell) => typeof cell !== 'object';
const valueOf = (cell: Cell): Value => (typeof cell === 'object' ? cell.value : cell);
const shownIn = (cell: Cell): ReactNode => (typeof cell === 'object' ? cell.show : cell);

const features = tableFeatures({ rowSortingFeature, sortedRowModel: createSortedRowModel() });
type Features = typeof features;
/** Figures by their value and words in Spanish order: Ávila goes before Baltasar. */
const inOrder = (one: TableRow<Features, Line>, other: TableRow<Features, Line>, id: string) => {
  const [a, b] = [one.getValue<Value>(id), other.getValue<Value>(id)];
  return typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), 'es');
};
const columnsOf = (columns: Column[]): ColumnDef<Features, Line>[] =>
  columns.map(({ text }, index) => ({
    id: String(index),
    // What has no data is `undefined` for the library, which then leaves it at the end in both orders.
    accessorFn: ({ cells }) => valueOf(cells[index]!) ?? undefined,
    sortFn: inOrder,
    sortUndefined: 'last' as const,
    /** Names start at A, and years or figures at the highest. */
    sortDescFirst: !text,
  }));
const sortingOf = (order?: Order): SortingState => (order ? [{ id: String(order.column), desc: order.down }] : []);

/** From this many columns on, a table needs more than a narrow column, or the width of a page, not to be read as cards. */
const SOME = 5;
const MANY = 6;
/** A row of two columns with no room: its two ends, one under the other when they do not fit. */
const PAIR = 'carded:flex carded:flex-wrap carded:justify-between';

/**
 * Every table of the site: TanStack Table keeps the order, and the look is ours. Where it has no room, each row is a card
 * with its labels (`carded`, in app/globals.css): what counts is the width of its own place, not that of the screen. One
 * with two columns stays a list: each name has its value at the other end, or under it. The first column names the row. The roles are written out because a browser forgets that
 * something is a table once it is drawn as cards.
 *
 * `sortable` is for a table with enough rows to look for something in: the reader orders it from its headings, or from a
 * list when it is drawn as cards. `order`: the one it comes with. `first`: how many rows are seen at the beginning, and how
 * many more each time. All of them are in the page, for whoever reads it without JavaScript.
 */
export function Table({
  caption,
  columns,
  rows,
  sortable,
  order,
  first = Infinity,
}: {
  caption: string;
  columns: Column[];
  rows: Row[];
  sortable?: boolean;
  order?: Order;
  first?: number;
}) {
  const [sorting, setSorting] = useState(() => sortingOf(order));
  const [seen, setSeen] = useState(first);
  const box = useRef<HTMLTableElement>(null);
  const table = useTable({
    features,
    columns: useMemo(() => columnsOf(columns), [columns]),
    data: useMemo(() => rows.map(lineOf), [rows]),
    state: { sorting },
    onSortingChange: setSorting,
    enableSorting: Boolean(sortable),
    enableSortingRemoval: false,
    enableMultiSort: false,
  });
  const lines = table.getRowModel().rows;
  const cards = columns.length > 2;
  const side = (column: number) => (columns[column]!.text || !column ? 'text-left' : 'text-right');
  /** The space beside a text: less between many columns, so that they fit before they turn into cards. */
  const room = (column: number) =>
    columns.length < SOME ? 'px-4' : cx(column ? 'pl-2.5' : 'pl-4', column < columns.length - 1 ? 'pr-2.5' : 'pr-4');
  const more = () => {
    flushSync(() => setSeen(seen + first));
    // The button may be gone: whoever uses the keyboard goes on from the first of the new rows.
    box.current?.tBodies[seen]?.querySelector<HTMLElement>('th')?.focus({ preventScroll: true });
  };
  return (
    <div
      className={cx(
        'my-4 text-small last:mb-0 md:text-body',
        columns.length < SOME ? '@container/few' : columns.length < MANY ? '@container/some' : '@container/many',
      )}
    >
      {sortable && cards && <Orders columns={columns} sorting={sorting} onChange={setSorting} />}
      <div
        className={cx('rounded-card border border-hair bg-surface', cards && 'carded:rounded-none carded:border-0 carded:bg-transparent')}
      >
        <table ref={box} role="table" className={'w-full border-separate border-spacing-0 carded:block'}>
          <caption className={cx('px-4 pt-4 pb-3 text-left font-bold text-pretty', 'carded:block', cards && 'carded:px-0 carded:pt-0')}>
            {caption}
          </caption>
          <thead
            role="rowgroup"
            className={
              cards ? 'carded:hidden' : 'carded:sticky carded:top-header carded:block carded:border-y carded:border-hair carded:bg-wash'
            }
          >
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id} role="row" className={cx(!cards && PAIR)}>
                {group.headers.map(({ id, column }, index) => {
                  const sorted = column.getIsSorted();
                  const Arrow = sorted === 'desc' ? ArrowDown : sorted ? ArrowUp : ChevronsUpDown;
                  return (
                    <th
                      key={id}
                      role="columnheader"
                      scope="col"
                      aria-sort={sorted ? (sorted === 'desc' ? 'descending' : 'ascending') : undefined}
                      className={cx(
                        'sticky top-header border-y border-hair bg-wash align-bottom text-small',
                        side(index),
                        !cards && 'carded:static carded:max-w-full carded:border-0',
                      )}
                    >
                      {column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={column.getToggleSortingHandler()}
                          className={cx(
                            'flex min-h-11 w-full cursor-pointer items-center gap-1.5 py-2 font-bold hover:bg-tint hover:text-link',
                            room(index),
                            sorted && 'text-link',
                            side(index) === 'text-right' && 'justify-end text-right',
                            side(index) === 'text-left' && 'text-left',
                          )}
                        >
                          {/* A long word with the letters twice as big is wider than a phone. */}
                          <span className="min-w-0 carded:wrap-anywhere">{columns[index]!.label}</span>
                          <Arrow aria-hidden="true" className={cx('size-4 shrink-0', !sorted && 'text-muted')} />
                        </button>
                      ) : (
                        <span className={cx('block py-2.5 font-bold carded:wrap-anywhere', room(index))}>{columns[index]!.label}</span>
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          {/* Each row and its detail are one group, so that they are one card too. */}
          {lines.map(({ id, original: { cells, detail } }, place) => (
            <tbody
              key={id}
              role="rowgroup"
              data-later={place >= seen || undefined}
              className={cx(
                // A link that takes the focus stops under the headings, which stay in sight.
                'group/row carded:block [&_a]:scroll-mt-20',
                cards && 'carded:mt-2 carded:rounded-card carded:border carded:border-hair carded:bg-surface carded:px-4 carded:py-3',
              )}
            >
              <tr
                role="row"
                className={
                  cards ? 'carded:block' : cx(PAIR, 'carded:gap-y-1 carded:py-3', place > 0 && 'carded:border-t carded:border-hair')
                }
              >
                {cells.map((cell, index) => {
                  const { label } = columns[index]!;
                  const look = cx(
                    'align-baseline group-hover/row:bg-tint/50',
                    room(index),
                    detail ? 'pt-3 pb-1' : 'py-3',
                    place > 0 && 'border-t border-hair',
                    side(index),
                    cards
                      ? 'carded:border-0 carded:bg-transparent! carded:p-0'
                      : 'carded:max-w-full carded:border-0 carded:bg-transparent! carded:py-0 carded:wrap-anywhere',
                  );
                  return index ? (
                    <td
                      key={label}
                      role="cell"
                      className={cx(
                        look,
                        isPlain(cell) && 'tabular-nums',
                        // What we do not have weighs less than what we do.
                        valueOf(cell) === null && 'text-muted',
                        cards && 'carded:mt-1.5 carded:flex carded:flex-wrap carded:justify-between carded:gap-x-4 carded:text-left',
                      )}
                    >
                      {cards && <span className="hidden text-muted carded:block">{label}</span>}
                      {cards ? <span className="carded:min-w-0 carded:text-right">{shownIn(cell)}</span> : shownIn(cell)}
                    </td>
                  ) : (
                    <th
                      key={label}
                      role="rowheader"
                      scope="row"
                      tabIndex={place && place % first === 0 ? -1 : undefined}
                      className={cx(look, 'font-bold', cards && 'carded:block carded:text-body')}
                    >
                      {shownIn(cell)}
                    </th>
                  );
                })}
              </tr>
              {detail && (
                <tr role="row" className="carded:block">
                  <td
                    role="cell"
                    colSpan={columns.length}
                    className={cx(
                      'px-4 pb-3 text-small group-hover/row:bg-tint/50 carded:block',
                      cards && 'carded:mt-2 carded:bg-transparent! carded:p-0',
                    )}
                  >
                    {detail}
                  </td>
                </tr>
              )}
            </tbody>
          ))}
        </table>
      </div>
      {lines.length > seen && (
        <button type="button" onClick={more} className="action mt-3 w-full cursor-pointer justify-center [--turn:90deg] scriptless:hidden">
          Ver {Math.min(first, lines.length - seen)} más de {lines.length}
        </button>
      )}
    </div>
  );
}

/** The orders of a table drawn as cards, where its headings are not in sight. */
function Orders({
  columns,
  sorting: [current],
  onChange,
}: {
  columns: Column[];
  sorting: SortingState;
  onChange: (sorting: SortingState) => void;
}) {
  const [open, setOpen] = useOpen();
  const options: { label: string; order?: Order }[] = [
    { label: 'Sin ordenar' },
    ...columns.flatMap(({ label, text }, column) =>
      [!text, Boolean(text)].map((down) => ({
        label: `${label}, ${text ? (down ? 'de la Z a la A' : 'de la A a la Z') : down ? 'de mayor a menor' : 'de menor a mayor'}`,
        order: { column, down },
      })),
    ),
  ];
  const isCurrent = ({ order }: { order?: Order }) =>
    order ? current?.id === String(order.column) && current.desc === order.down : !current;
  return (
    <div className="mb-3 hidden carded:block">
      <Sheet title="Ordenar por" summary={options.find(isCurrent)!.label} open={open} onOpenChange={setOpen}>
        <ul data-answers className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-hair px-2 pt-2 pb-4">
          {options.map((option) => (
            <li key={option.label}>
              <button
                type="button"
                aria-pressed={isCurrent(option)}
                className="pick w-full text-left"
                onClick={() => {
                  onChange(sortingOf(option.order));
                  setOpen(false);
                }}
              >
                <span className="min-w-0 flex-1 wrap-anywhere">{option.label}</span>
                {isCurrent(option) && <Tick />}
              </button>
            </li>
          ))}
        </ul>
      </Sheet>
    </div>
  );
}
