import Link from 'next/link';
import { MAP_SIZE } from '@/content/departments';
import { LEVELS, type Coverage, type Level } from '@/lib/coverage';
import { addressOf } from '@/lib/directory';
import { decimal, plural } from '@/lib/text';
import { cx } from './ui';

/** Fill of the shape and colour of the words on it, which has to be read in light and dark. */
const FILLS: Record<Level, string> = { 0: '', 1: 'fill-scale-1', 2: 'fill-scale-2', 3: 'fill-scale-3' };
const WORDS: Record<Level, string> = { 0: 'fill-ink', 1: 'fill-ink', 2: 'fill-paper', 3: 'fill-paper' };
const HATCH = 'url(#sin-datos)';

/** The capital is too small for its figure: it goes in the water, tied with a line. */
const OUTSIDE: Record<string, [x: number, y: number]> = { Montevideo: [128, 455] };
/** Room under the coast for that figure. */
const HEIGHT = MAP_SIZE.height + 40;

function Shape({ department }: { department: Coverage }) {
  const { name, people, level, path, at } = department;
  const [x, y] = OUTSIDE[name] ?? at;
  const away = name in OUTSIDE;
  const words = cx('font-sans', away ? 'fill-ink' : WORDS[level]);
  return (
    <>
      <path
        d={path}
        fill={level ? undefined : HATCH}
        className={cx(
          'stroke-2 group-hover:stroke-link group-focus-visible:stroke-link',
          level ? 'stroke-paper' : 'stroke-hair',
          FILLS[level],
        )}
      />
      {away && <path d={`M${at[0]} ${at[1]}L${x + 22} ${y - 14}`} className="stroke-ink" />}
      <text x={x} y={y} textAnchor="middle" className={words}>
        {/* On a phone there is room for the figure only; the names are in the table. */}
        <tspan x={x} fontSize={away ? 12 : 9.5} className={away ? undefined : 'hidden md:inline'}>
          {name}
        </tspan>{' '}
        {people > 0 && (
          <tspan x={x} dy={14} fontSize={15} fontWeight={700}>
            {people}
          </tspan>
        )}
      </text>
    </>
  );
}

/** The departments by how many psychiatrists we know attend there. Each one with somebody opens its list. */
export const DepartmentMap = ({ departments }: { departments: Coverage[] }) => (
  <figure>
    <svg viewBox={`0 0 ${MAP_SIZE.width} ${HEIGHT}`} role="group" aria-label="Mapa por departamento" className="w-full max-w-text">
      <defs>
        <pattern id="sin-datos" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v6" className="stroke-hair stroke-2" />
        </pattern>
      </defs>
      {departments.map((department) =>
        department.people ? (
          <Link
            key={department.name}
            href={addressOf({ depto: department.name })}
            prefetch={false}
            className="group"
            aria-label={`${department.name}: ${plural(department.people, 'psiquiatra', 'psiquiatras')}, ${decimal(department.rate, 1)} cada 100.000 habitantes`}
          >
            <title>{`${department.name}: ${department.people}, ${decimal(department.rate, 1)} cada 100.000 habitantes`}</title>
            <Shape department={department} />
          </Link>
        ) : (
          <g key={department.name}>
            <title>{`${department.name}: no encontramos quién atiende`}</title>
            <Shape department={department} />
          </g>
        ),
      )}
    </svg>
    <figcaption className="mt-4 font-sans text-small">
      <p className="font-bold">Psiquiatras que sabemos que atienden, cada 100.000 habitantes</p>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
        {['No encontramos a nadie', ...LEVELS].map((label, level) => (
          <li key={label} className="flex items-center gap-2">
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
              <path d="M1 1h18v18H1z" fill={level ? undefined : HATCH} className={cx('stroke-muted', FILLS[level as Level])} />
            </svg>
            {label}
          </li>
        ))}
      </ul>
      <p className="mt-2">El número de cada departamento es la cantidad de personas.</p>
    </figcaption>
  </figure>
);
