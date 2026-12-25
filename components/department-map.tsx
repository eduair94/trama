import Link from 'next/link';
import { MAP_SIZE } from '@/content/departments';
import { LEVELS, type Coverage, type Level } from '@/lib/coverage';
import { addressOf } from '@/lib/directory';
import { decimal, plural } from '@/lib/text';
import { cx } from './cx';
import { FILLS, HATCH, OUTSIDE, shapeOf, WORDS } from './map-parts';
import { MapWindow } from './map-window';

/** With room under the coast for the figure of the capital. */
const SIZE = { width: MAP_SIZE.width, height: MAP_SIZE.height + 40 };

function Shape({ department }: { department: Coverage }) {
  const { name, people, level, at } = department;
  const [x, y] = OUTSIDE[name] ?? at;
  const away = name in OUTSIDE;
  const words = cx('', away ? 'fill-ink' : WORDS[level]);
  return (
    <>
      <use
        href={`#${shapeOf(name)}`}
        fill={level ? undefined : HATCH}
        className={cx(
          'stroke-2 group-hover:stroke-link group-focus-visible:stroke-link',
          level ? 'stroke-paper' : 'stroke-hair',
          FILLS[level],
        )}
      />
      {away && <path d={`M${at[0]} ${at[1]}L${x + 22} ${y - 14}`} className="stroke-ink" />}
      <text x={x} y={y} textAnchor="middle" className={words}>
        {/* On a phone there is room for the figure only; the names are in the full window and in the table. */}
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

/** `short` is for the full window, where every line takes room from the map. */
const Legend = ({ short }: { short?: boolean }) => (
  <div className="text-small">
    <p className={short ? undefined : 'font-bold'}>
      {short ? 'El color: cuántos cada 100.000 habitantes.' : 'Psiquiatras que sabemos que atienden, cada 100.000 habitantes'}
    </p>
    <ul className={cx('mt-2 flex flex-wrap gap-y-2', short ? 'gap-x-4' : 'gap-x-5')}>
      {[short ? 'Sin datos' : 'No encontramos a nadie', ...LEVELS].map((label, level) => (
        <li key={label} className="flex items-center gap-2">
          <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
            <path d="M1 1h18v18H1z" fill={level ? undefined : HATCH} className={cx('stroke-muted', FILLS[level as Level])} />
          </svg>
          {label}
        </li>
      ))}
    </ul>
    {!short && <p className="mt-2">El número de cada departamento es la cantidad de personas.</p>}
  </div>
);

/**
 * The departments by how many psychiatrists we know attend there. Each one with somebody opens its list. The same map
 * opens in the full window, to come closer to it: `MapWindow`.
 */
export const DepartmentMap = ({ departments }: { departments: Coverage[] }) => (
  <figure>
    <MapWindow
      size={SIZE}
      legend={<Legend short />}
      places={departments.map(({ name, people, rate, level, publishers, at }) => ({ name, people, rate, level, publishers, at }))}
    />
    <svg viewBox={`0 0 ${SIZE.width} ${SIZE.height}`} role="group" aria-label="Mapa por departamento" className="w-full max-w-text">
      <defs>
        <pattern id="sin-datos" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v6" className="stroke-hair stroke-2" />
        </pattern>
        {departments.map(({ name, path }) => (
          <path key={name} id={shapeOf(name)} d={path} vectorEffect="non-scaling-stroke" />
        ))}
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
    <figcaption className="mt-4">
      <Legend />
    </figcaption>
  </figure>
);
