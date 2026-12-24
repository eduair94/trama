import type { YearCount } from '@/content/series';
import { cx } from './ui';

type Row = Pick<YearCount, 'year' | 'deaths'> | { label: string; value: number };

/** Totals as bars. Each bar carries its figure, so nothing depends on comparing lengths or colours. */
export function Bars({ rows, className }: { rows: Row[]; className?: string }) {
  const bars = rows.map((row) => ('year' in row ? { label: String(row.year), value: row.deaths, last: false } : { ...row, last: false }));
  if (rows[0] && 'year' in rows[0]) bars.at(-1)!.last = true;
  const max = Math.max(...bars.map((bar) => bar.value));
  return (
    <ul className={cx('space-y-1.5 font-sans text-small', className)}>
      {bars.map((bar) => (
        <li key={bar.label} className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-2">
          <span>{bar.label}</span>
          <span className="flex items-center gap-2 pr-12">
            <span
              aria-hidden="true"
              className={cx(
                'block h-6 shrink-0 forced-color-adjust-none',
                bar.last ? 'bg-current forced-colors:bg-[CanvasText]' : 'bg-stone',
              )}
              style={{ width: `${(bar.value / max) * 100}%` }}
            />
            <span className={cx(bar.last && 'font-bold')}>{bar.value}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
