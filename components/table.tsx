import type { ReactNode } from 'react';
import { cx } from './ui';

/** Figures in rows. The first cell names the row; it never scrolls sideways, so it takes few and short columns. `names`: the first column holds words and gets more room. */
export const Table = ({ caption, head, rows, names }: { caption: string; head: string[]; rows: ReactNode[][]; names?: boolean }) => (
  <table className="mt-4 w-full table-fixed border-collapse font-sans text-small md:text-body">
    <caption className="mb-2 text-left font-bold">{caption}</caption>
    <thead>
      <tr className="border-b-3 border-line">
        {head.map((name, index) => (
          <th
            key={name}
            scope="col"
            className={cx('py-2 align-bottom', index ? 'pl-2 text-right' : 'text-left', !index && names && 'w-[36%]')}
          >
            {name}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([name, ...cells], row) => (
        <tr key={row} className="border-b border-hair">
          <th scope="row" className="py-1.5 text-left font-bold">
            {name}
          </th>
          {cells.map((cell, index) => (
            <td key={index} className="py-1.5 pl-2 text-right tabular-nums">
              {cell}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);
