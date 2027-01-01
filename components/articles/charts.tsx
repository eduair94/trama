import { scaleLinear } from 'd3-scale';
import { line } from 'd3-shape';
import type { ReactNode } from 'react';
import { DEPARTMENTS_MAP, MAP_SIZE } from '@/content/departments';
import type { BlockOf } from '@/lib/articles';
import type { Level } from '@/lib/coverage';
import { decimal, thousands } from '@/lib/text';
import { Bars } from '../bars';
import { cx } from '../cx';
import { EDGES, FILLS, OUTSIDE, WORDS } from '../map-parts';
import { Table, type Cell } from '../table';
import { Details, Small } from '../ui';

/*
 * The charts of an article, drawn on the server with d3: no script reaches the reader. Each one says in its title what it
 * measures, names its source and brings its table, so nothing depends on a colour or on comparing lengths.
 */

interface Measure {
  unit?: string;
  digits?: number;
}
/** 1436 as "1.436" and 21.8 as "21,8": every decimal it has, because what is shown is what the source says. Its unit comes after. */
export function written(value: number, { unit = '', digits = 0 }: Measure = {}) {
  const own = String(value).split('.')[1]?.length ?? 0;
  const [whole, rest] = decimal(Math.abs(value), Math.max(digits, own)).split(',');
  // "22 %" is never cut in two lines.
  return (value < 0 ? '-' : '') + [thousands(Number(whole)), ...(rest ? [rest] : [])].join(',') + (unit === ' %' ? '\u00a0%' : unit);
}

const Chart = ({
  caption,
  note,
  source,
  table,
  children,
}: {
  caption: string;
  note?: ReactNode;
  source: ReactNode;
  table?: ReactNode;
  children: ReactNode;
}) => (
  <figure className="stack rounded-card border border-hair bg-surface p-5">
    <figcaption className="font-bold">{caption}</figcaption>
    {children}
    {note && <Small>{note}</Small>}
    <Small muted>Fuente: {source}</Small>
    {table && <Details summary="Ver los datos en una tabla">{table}</Details>}
  </figure>
);
/** What a table shows where there is no figure: never a 0. */
const NO_DATA: Cell = { show: 'sin datos', value: null };
/** A cell of a table of an article. What may be a year has no point in it. */
export const cellOf = (cell: string | number | null): Cell => {
  if (cell === null) return NO_DATA;
  if (typeof cell === 'string' || (Number.isInteger(cell) && cell >= 1900 && cell <= 2100)) return cell;
  return { show: written(cell), value: cell };
};

/** What is drawn: the source and the note of an article come apart, already written. */
type Drawn<Type extends 'lines' | 'share'> = Omit<BlockOf<Type>, 'type' | 'source' | 'note'>;
interface Around {
  note?: ReactNode;
  source: ReactNode;
}

/** Each bar carries its figure: it needs no table. */
export const BarsChart = ({ block, ...around }: { block: Pick<BlockOf<'bars'>, 'caption' | 'rows' | 'unit' | 'digits'> } & Around) => (
  <Chart caption={block.caption} {...around}>
    <Bars rows={block.rows} wide format={(value) => written(value, block)} />
  </Chart>
);

const LINES = [
  { stroke: 'stroke-link', dash: undefined },
  { stroke: 'stroke-ink', dash: '9 5' },
  { stroke: 'stroke-muted', dash: '2 5' },
] as const;
/** The drawing has no size of its own: it takes that of the page, and its letters are of the page too. */
const BOX = 100;

export function LinesChart({ block, ...around }: { block: Drawn<'lines'> } & Around) {
  const { caption, series } = block;
  const points = series.flatMap((one) => one.points);
  const xs = [...new Set(points.map(([x]) => x))].sort((a, b) => a - b);
  const x = scaleLinear([xs[0]!, xs.at(-1)!], [0, BOX]);
  const y = scaleLinear([0, Math.max(...points.map(([, value]) => value))], [BOX, 0]).nice(4);
  const draw = line<[number, number]>(
    ([at]) => x(at),
    ([, value]) => y(value),
  );
  return (
    <Chart
      caption={caption}
      {...around}
      table={
        <Table
          caption={caption}
          columns={[{ label: 'Año' }, ...series.map(({ name }) => ({ label: name }))]}
          rows={xs.map((at) => [
            String(at),
            ...series.map(({ points: own }) => {
              const value = own.find(([other]) => other === at)?.[1];
              return value === undefined ? NO_DATA : { show: written(value, block), value };
            }),
          ])}
        />
      }
    >
      {series.length > 1 && (
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-small">
          {series.map(({ name }, index) => (
            <li key={name} className="flex items-center gap-2">
              <svg viewBox="0 0 32 8" aria-hidden="true" className="h-2 w-8 shrink-0">
                <path d="M0 4h32" fill="none" strokeWidth="3" strokeDasharray={LINES[index]!.dash} className={LINES[index]!.stroke} />
              </svg>
              {name}
            </li>
          ))}
        </ul>
      )}
      <div aria-hidden="true" className="text-small tabular-nums">
        <div className="relative mt-6 h-56">
          {y.ticks(4).map((tick) => (
            <div key={tick} className="absolute inset-x-0 border-t border-hair" style={{ top: `${y(tick)}%` }}>
              <span className="absolute bottom-0 left-0 text-muted">{written(tick, { unit: block.unit })}</span>
            </div>
          ))}
          <svg viewBox={`0 0 ${BOX} ${BOX}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            {series.map(({ name, points: own }, index) => (
              <path
                key={name}
                d={draw(own.toSorted(([a], [b]) => a - b))!}
                fill="none"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeDasharray={LINES[index]!.dash}
                vectorEffect="non-scaling-stroke"
                className={LINES[index]!.stroke}
              />
            ))}
          </svg>
        </div>
        <div className="mt-1 flex justify-between">
          <span>{xs[0]}</span>
          <span>{xs.at(-1)}</span>
        </div>
      </div>
      <ul className="text-small">
        {series.map(({ name, points: own }) => {
          const sorted = own.toSorted(([a], [b]) => a - b);
          const [[from, first], [to, last]] = [sorted[0]!, sorted.at(-1)!];
          return (
            <li key={name}>
              {series.length > 1 && `${name}: `}
              {written(first, block)} en {from} y <strong>{written(last, block)}</strong> en {to}.
            </li>
          );
        })}
      </ul>
    </Chart>
  );
}

/** One whole and its parts, in the order they were written. Neighbours are told apart by their gap, not only by their tone. */
const PARTS = ['bg-link', 'bg-stone', 'bg-ink', 'bg-scale-1', 'bg-muted'];
export const ShareChart = ({ block, ...around }: { block: Drawn<'share'> } & Around) => (
  <Chart caption={block.caption} {...around}>
    <div aria-hidden="true" className="flex h-7 gap-0.5 forced-color-adjust-none">
      {block.parts.map(({ label, value }, index) => (
        <span key={label} className={cx('h-full rounded-mark', PARTS[index])} style={{ width: `${value}%` }} />
      ))}
    </div>
    <ul className="space-y-1 text-small">
      {block.parts.map(({ label, value }, index) => (
        <li key={label} className="flex items-baseline gap-2">
          <span aria-hidden="true" className={cx('size-3 shrink-0 rounded-mark forced-color-adjust-none', PARTS[index])} />
          <span>
            <strong>{written(value, { unit: ' %' })}</strong> {label}
          </span>
        </li>
      ))}
    </ul>
  </Chart>
);

/** Three steps of one hue, from less to more, with the same count of departments in each. */
export function MapChart({ block, ...around }: { block: BlockOf<'map'> } & Around) {
  const sorted = Object.values(block.values).sort((a, b) => a - b);
  const cuts = [sorted[Math.floor(sorted.length / 3)]!, sorted[Math.floor((sorted.length * 2) / 3)]!];
  const levelOf = (value: number | undefined): Level => (value === undefined ? 0 : value < cuts[0]! ? 1 : value < cuts[1]! ? 2 : 3);
  const say = (value: number) => written(value, block);
  const steps = [
    [1, `Menos de ${say(cuts[0]!)}`],
    [2, `De ${say(cuts[0]!)} a menos de ${say(cuts[1]!)}`],
    [3, `${say(cuts[1]!)} o más`],
  ] as const;
  const missing = DEPARTMENTS_MAP.some(({ name }) => block.values[name] === undefined);
  return (
    <Chart
      caption={block.caption}
      {...around}
      table={
        <Table
          caption={block.caption}
          columns={[{ label: 'Departamento', text: true }, { label: 'Cifra' }]}
          rows={DEPARTMENTS_MAP.map(({ name }) => {
            const value = block.values[name];
            return [name, value === undefined ? NO_DATA : { show: say(value), value }];
          })}
          sortable
        />
      }
    >
      <svg viewBox={`0 0 ${MAP_SIZE.width} ${MAP_SIZE.height + 40}`} aria-hidden="true" className="w-full max-w-96">
        {DEPARTMENTS_MAP.map(({ name, path, at }) => {
          const value = block.values[name];
          const level = levelOf(value);
          const [x, y] = OUTSIDE[name] ?? at;
          const away = name in OUTSIDE;
          return (
            <g key={name}>
              <path d={path} className={cx('stroke-2', level ? `stroke-paper ${FILLS[level]}` : 'fill-surface stroke-muted')} />
              {away && <path d={`M${at[0]} ${at[1]}L${x + 22} ${y - 14}`} className="stroke-ink" />}
              {value !== undefined && (
                <text
                  x={x}
                  y={y + 5}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={700}
                  paintOrder="stroke"
                  strokeWidth={3}
                  className={away ? 'fill-ink stroke-surface' : cx(WORDS[level], EDGES[level])}
                >
                  {written(value, { digits: block.digits })}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-small">
        {steps.map(([level, label]) => (
          <li key={level} className="flex items-center gap-2">
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
              <path d="M1 1h18v18H1z" className={cx('stroke-muted', FILLS[level])} />
            </svg>
            {label}
          </li>
        ))}
        {missing && <li>Sin color: sin datos</li>}
      </ul>
    </Chart>
  );
}
