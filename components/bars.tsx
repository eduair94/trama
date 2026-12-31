import type { YearCount } from '@/content/series';
import { cx } from './ui';

type Row = Pick<YearCount, 'year' | 'deaths'> | { label: string; value: number; strong?: boolean };

/**
 * Totals as bars. Each bar carries its figure, so nothing depends on comparing lengths or colours. The last year stands
 * out, or the rows marked `strong`. `wide`: the names are words, not years, and go above their bar on a phone.
 */
export function Bars({
  rows,
  wide,
  format = String,
  className,
}: {
  rows: Row[];
  wide?: boolean;
  format?: (value: number) => string;
  className?: string;
}) {
  const bars = rows.map((row, index) =>
    'year' in row
      ? { label: String(row.year), value: row.deaths, strong: index === rows.length - 1 }
      : { ...row, strong: row.strong ?? false },
  );
  const max = Math.max(...bars.map((bar) => bar.value));
  // Room for the longest figure after the longest bar, so that it stays inside the page: half a rem for each of its letters.
  // One of many words goes in several lines instead.
  const longest = Math.max(...bars.map((bar) => format(bar.value).length));
  const isShort = longest < 12;
  const room = isShort ? Math.max(3, 1 + longest / 2) : 3;
  return (
    <ul className={cx('text-small', wide ? 'space-y-3 sm:space-y-1.5' : 'space-y-1.5', className)}>
      {bars.map((bar) => (
        <li
          key={bar.label}
          className={cx(
            'grid items-center',
            wide
              ? 'grid-cols-[minmax(0,1fr)] gap-x-4 gap-y-0.5 sm:grid-cols-[13rem_minmax(0,1fr)]'
              : 'grid-cols-[2.75rem_minmax(0,1fr)] gap-2',
          )}
        >
          <span>{bar.label}</span>
          <span className="flex items-center gap-2" style={{ paddingRight: `${room}rem` }}>
            <span
              aria-hidden="true"
              className={cx(
                'block h-6 shrink-0 forced-color-adjust-none',
                bar.strong ? 'bg-current forced-colors:bg-[CanvasText]' : 'bg-stone',
              )}
              style={{ width: `${(bar.value / max) * 100}%` }}
            />
            <span className={cx(isShort && 'whitespace-nowrap', bar.strong && 'font-bold')}>{format(bar.value)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
