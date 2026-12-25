'use client';

import { Dialog } from '@base-ui/react/dialog';
import Link from 'next/link';
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { MOST, moved, scaleOf, wholeOf, zoomed, type Point, type Size, type View } from '@/lib/camera';
import type { Coverage } from '@/lib/coverage';
import { addressOf } from '@/lib/directory';
import { decimal, plural } from '@/lib/text';
import { cx } from './cx';
import { EDGES, FILLS, HATCH, OUTSIDE, shapeOf, WORDS } from './map-parts';
import { input } from './search-input';
import { useOpen } from './sheet';
import { Button, Details } from './ui';

type Place = Omit<Coverage, 'path' | 'population'>;

/** A finger that moves less than this, in px, is a tap. */
const STILL = 8;
/** One press of the buttons, and how close a department chosen by its name comes. */
const STEP = 1.6;
const NEAR = 2.5;
/** The same as `sm:landscape:`, which puts the panel at the side of the map. */
const BESIDE = '(width >= 30rem) and (orientation: landscape)';

const middle = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const minus = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const apart = (a: Point, b: Point) => Math.hypot(...minus(a, b));

/** One finger or the mouse moves the map; two fingers or the wheel bring it closer. `stage` goes on the box around it. */
function useCamera(map: Size) {
  const stage = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Size>({ width: 0, height: 0 });
  const [view, setView] = useState<View>(() => wholeOf(map));
  const fingers = useRef(new Map<number, Point>());
  /** The press moved the map, so it is not a tap. */
  const dragged = useRef(false);

  /** From the middle of the box, which is how the camera counts. */
  const placeOf = ({ clientX, clientY }: { clientX: number; clientY: number }): Point => {
    const { left, top, width, height } = stage.current!.getBoundingClientRect();
    return [clientX - left - width / 2, clientY - top - height / 2];
  };

  useEffect(() => {
    const element = stage.current!;
    const watch = new ResizeObserver(([entry]) => setBox({ width: entry!.contentRect.width, height: entry!.contentRect.height }));
    watch.observe(element);
    return () => watch.disconnect();
  }, []);
  useEffect(() => {
    const element = stage.current!;
    // By hand: React listens to the wheel without the right to stop the browser from enlarging the page.
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const turn = event.deltaY * (event.deltaMode ? 16 : 1);
      const at = placeOf(event);
      setView((now) => zoomed(now, Math.exp(-turn * (event.ctrlKey ? 0.01 : 0.002)), map, box, at));
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, [map, box]);

  const lift = ({ pointerId }: PointerEvent) => void fingers.current.delete(pointerId);
  return {
    stage,
    box,
    view,
    setView,
    dragged,
    hands: {
      onPointerDown: (event: PointerEvent) => {
        if (event.button) return;
        if (!fingers.current.size) dragged.current = false;
        fingers.current.set(event.pointerId, placeOf(event));
      },
      onPointerMove: (event: PointerEvent) => {
        const before = fingers.current.get(event.pointerId);
        if (!before) return;
        // The mouse was let go out of the map.
        if (!event.buttons) return lift(event);
        const at = placeOf(event);
        const other = [...fingers.current].find(([id]) => id !== event.pointerId)?.[1];
        if (!other && !dragged.current && apart(before, at) < STILL) return;
        dragged.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        fingers.current.set(event.pointerId, at);
        setView((now) => {
          if (!other) return moved(now, minus(at, before), map, box);
          const to = middle(at, other);
          const closer = apart(at, other) / Math.max(apart(before, other), 1);
          return zoomed(moved(now, minus(to, middle(before, other)), map, box), closer, map, box, to);
        });
      },
      onPointerUp: lift,
      onPointerCancel: lift,
    },
  };
}

/**
 * The back button, or the gesture of the phone, closes the window instead of leaving the page: the window takes a step
 * of the history while it is open. `left` is for a link inside it, which takes the place of that step.
 */
function useStep(close: () => void) {
  const held = useRef(false);
  useEffect(() => {
    const onBack = () => {
      if (!held.current) return;
      held.current = false;
      close();
    };
    const onLeave = () => void (held.current = false);
    window.addEventListener('popstate', onBack);
    window.addEventListener('pagehide', onLeave);
    return () => {
      window.removeEventListener('popstate', onBack);
      window.removeEventListener('pagehide', onLeave);
    };
  }, []);
  return {
    take: () => {
      held.current = true;
      window.history.pushState(null, '', window.location.href);
    },
    left: () => void (held.current = false),
    giveBack: () => {
      if (!held.current) return;
      held.current = false;
      window.history.back();
    },
  };
}

/** The letters keep their size on the screen while the map grows, and grow a little with it. */
function Label({ place, at: [x, y], scale, away }: { place: Place; at: Point; scale: number; away: boolean }) {
  const { name, people, level } = place;
  const size = Math.min(Math.max(14 * scale, 11), 18);
  // Without room for the names, the figures stay; the list has them.
  const [first, ...rest] = name.split(' ');
  const lines = scale < 0.6 ? [] : [first!, rest.join(' ')].filter(Boolean);
  const top = y - (Math.max(lines.length - 1, 0) * size) / 2;
  return (
    <text
      x={x}
      y={top}
      textAnchor="middle"
      strokeWidth="3"
      strokeLinejoin="round"
      className={cx('[paint-order:stroke]', away ? 'fill-ink stroke-paper' : `${WORDS[level]} ${EDGES[level]}`)}
    >
      {lines.map((line, index) => (
        <tspan key={line} x={x} dy={index ? size * 1.05 : 0} fontSize={size}>
          {line}
        </tspan>
      ))}
      {people > 0 && (
        <tspan x={x} dy={lines.length ? size * 1.2 : 5} fontSize={size * 1.25} fontWeight={700}>
          {people}
        </tspan>
      )}
    </text>
  );
}

const Tool = ({ label, d, off, onPress }: { label: string; d: string; off: boolean; onPress: () => void }) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    // Not `disabled`: the keyboard would lose its place at the last step.
    aria-disabled={off || undefined}
    onClick={() => off || onPress()}
    className="press flex size-12 cursor-pointer items-center justify-center rounded-control border-2 border-line bg-surface text-ink hover:border-link aria-disabled:cursor-default aria-disabled:text-stone"
  >
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="size-5">
      <path d={d} />
    </svg>
  </button>
);

const HELP = {
  fingers: [
    ['Un dedo:', 'mover el mapa.'],
    ['Dos dedos, o + y −:', 'acercar y alejar.'],
    ['Tocar un departamento:', 'ver cuántos encontramos y quiénes son.'],
    ['La lista de arriba:', 'elegirlo por su nombre.'],
    ['«Cerrar» o volver atrás:', 'salir.'],
  ],
  mouse: [
    ['Arrastrar:', 'mover el mapa.'],
    ['La rueda, o + y −:', 'acercar y alejar.'],
    ['Clic en un departamento:', 'ver cuántos encontramos y quiénes son.'],
    ['La lista de arriba:', 'elegirlo por su nombre.'],
    ['«Cerrar» o la tecla Esc:', 'salir.'],
  ],
};
const Gestures = ({ of, className }: { of: keyof typeof HELP; className: string }) => (
  <ul className={cx('space-y-1 text-small', className)}>
    {HELP[of].map(([gesture, does]) => (
      <li key={gesture}>
        <strong>{gesture}</strong> {does}
      </li>
    ))}
  </ul>
);

/** The most of it in one line, always in sight until a department takes its place. */
const Hint = () => (
  <p className="text-small font-bold">
    <span className="hidden pointer-coarse:inline">Mové con un dedo, acercá con dos y tocá un departamento.</span>
    <span className="pointer-coarse:hidden">Arrastrá, acercá con la rueda y elegí un departamento.</span>
  </p>
);

/** What we know of the department that was chosen, and the way to its list. */
const Found = ({ place: { name, people, rate, publishers }, onLeave }: { place: Place; onLeave: () => void }) => (
  <>
    <h2 className="text-h3">{name}</h2>
    {people > 0 ? (
      <>
        <p className="text-small">
          {plural(people, 'psiquiatra', 'psiquiatras')}, {decimal(rate, 1)} cada 100.000 habitantes. Lo dicen{' '}
          {publishers === 1 ? 'los datos de una sola página: la cifra dice poco' : `${publishers} páginas`}.
        </p>
        <p>
          <Link href={addressOf({ depto: name })} replace onNavigate={onLeave} className="action action-strong">
            {people === 1 ? 'Ver quién es' : 'Ver quiénes son'}
          </Link>
        </p>
      </>
    ) : (
      <p className="text-small">
        No encontramos ninguna página que diga quién atiende acá. No quiere decir que no haya psiquiatras, sino que no encontramos dónde lo
        dicen.
      </p>
    )}
  </>
);

/**
 * The map over the whole window, for a phone above all: the names of the departments, closer and farther, what we know
 * of each one and how it is used. Whoever cannot drag or pinch has the list and the buttons, which reach the same.
 * Without JavaScript its button is not there: the map of the page is made of links.
 */
export function MapWindow(map: { places: Place[]; size: Size; legend: ReactNode }) {
  const [open, setOpen] = useOpen();
  const whole = useRef<HTMLDivElement>(null);
  const step = useStep(() => setOpen(false));
  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) step.take();
    else step.giveBack();
  };
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger render={<Button className="mb-4 noscript:hidden" />}>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="size-4 shrink-0">
          <path d="M2 7V2h5M13 2h5v5M18 13v5h-5M7 18H2v-5" />
        </svg>
        Ver el mapa en pantalla completa
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup
          ref={whole}
          id="mapa-completo"
          aria-label="Mapa de psiquiatras por departamento"
          // With a finger, no ring around the first control.
          initialFocus={(by) => (by === 'touch' ? whole.current : true)}
          onClick={(event) => (event.target as Element).closest('a') && onOpenChange(false)}
          className="fixed inset-0 z-40 h-dvh overflow-hidden bg-paper text-ink outline-none transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
        >
          <Whole {...map} onLeave={step.left} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** What the window holds. `onLeave`: the reader follows the link to a list. */
function Whole({ places, size, legend, onLeave }: { places: Place[]; size: Size; legend: ReactNode; onLeave: () => void }) {
  const [chosen, setChosen] = useState('');
  const panel = useRef<HTMLDivElement>(null);
  const { stage, box, view, setView, dragged, hands } = useCamera(size);
  // At the side of the map there is room for it; under the map, a line says the most of it.
  const [isHelpOpen] = useState(() => window.matchMedia(BESIDE).matches);

  const scale = scaleOf(view, size, box);
  const toBox = ([x, y]: Point): Point => [box.width / 2 + (x - view.center[0]) * scale, box.height / 2 + (y - view.center[1]) * scale];
  const [left, top] = toBox([0, 0]);
  const place = places.find(({ name }) => name === chosen);

  /** `zoom`: how close to come at least. A tap on the whole map leaves it whole. */
  function choose(name: string, zoom: number) {
    setChosen(name);
    const at = places.find((other) => other.name === name)?.at;
    if (!at) return;
    panel.current!.scrollTo(0, 0);
    setView((now) => (Math.max(now.zoom, zoom) > 1 ? { zoom: Math.max(now.zoom, zoom), center: at } : now));
  }
  function onTap(event: MouseEvent) {
    if (!dragged.current) choose((event.target as Element).closest<SVGElement>('[data-place]')?.dataset.place ?? '', 1);
  }

  // Standing, one thing under the other; lying down and on a wide screen, the map at the side of the rest.
  return (
        <div className="grid h-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] sm:landscape:grid-cols-[minmax(0,1fr)_21rem] sm:landscape:grid-rows-[auto_minmax(0,1fr)]">
          <div className="flex gap-2 border-b border-hair bg-surface p-2 sm:landscape:col-start-2 sm:landscape:border-l">
            <select
              aria-label="Departamento"
              value={chosen}
              onChange={(event) => choose(event.target.value, NEAR)}
              className={cx(input, 'min-w-0 flex-1')}
            >
              <option value="">Departamento</option>
              {places
                .toSorted((a, b) => a.name.localeCompare(b.name, 'es'))
                .map(({ name, people }) => (
                  <option key={name} value={name}>
                    {name} ({people || 'sin datos'})
                  </option>
                ))}
            </select>
            <Dialog.Close render={<Button />}>Cerrar</Dialog.Close>
          </div>
          <div
            ref={stage}
            className="relative min-h-0 min-w-0 overflow-hidden sm:landscape:col-start-1 sm:landscape:row-span-2 sm:landscape:row-start-1"
          >
            {scale > 0 && (
              <svg
                {...hands}
                onClick={onTap}
                width={box.width}
                height={box.height}
                role="img"
                aria-label="Mapa. Para elegir un departamento con el teclado, usá la lista de arriba."
                className="block cursor-grab touch-none select-none active:cursor-grabbing"
              >
                {places.map(({ name, level }) => (
                  <use
                    key={name}
                    href={`#${shapeOf(name)}`}
                    data-place={name}
                    transform={`translate(${left} ${top}) scale(${scale})`}
                    fill={level ? undefined : HATCH}
                    className={cx('cursor-pointer stroke-2', level ? 'stroke-paper' : 'stroke-hair', FILLS[level])}
                  />
                ))}
                {place && (
                  <use
                    href={`#${shapeOf(place.name)}`}
                    transform={`translate(${left} ${top}) scale(${scale})`}
                    className="pointer-events-none fill-none stroke-link stroke-4"
                  />
                )}
                {places.map((other) => {
                  const outside = OUTSIDE[other.name];
                  // Close enough, its figure fits inside like the others.
                  const away = Boolean(outside) && scale < 3;
                  const at = toBox(away ? outside! : other.at);
                  const [x, y] = toBox(other.at);
                  return (
                    <g key={other.name} data-place={other.name} className="cursor-pointer">
                      {away && <path d={`M${x} ${y}L${at[0] + 26} ${at[1] - 14}`} className="stroke-ink" />}
                      <Label place={other} at={at} scale={scale} away={away} />
                    </g>
                  );
                })}
              </svg>
            )}
            {/* In the corner where there is no map. */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <Tool
                label="Acercar"
                d="M10 3v14M3 10h14"
                off={view.zoom >= MOST}
                onPress={() => setView((now) => zoomed(now, STEP, size, box))}
              />
              <Tool label="Alejar" d="M3 10h14" off={view.zoom <= 1} onPress={() => setView((now) => zoomed(now, 1 / STEP, size, box))} />
              <Tool
                label="Ver todo el país"
                d="M2 7V2h5M13 2h5v5M18 13v5h-5M7 18H2v-5M7 7h6v6H7z"
                off={view.zoom === 1 && view.center[0] === size.width / 2 && view.center[1] === size.height / 2}
                onPress={() => setView(wholeOf(size))}
              />
            </div>
          </div>
          <div
            ref={panel}
            className="max-h-[45dvh] space-y-3 overflow-y-auto overscroll-contain border-t border-hair bg-surface px-4 pt-3 pb-[max(--spacing(3),env(safe-area-inset-bottom))] sm:landscape:col-start-2 sm:landscape:max-h-none sm:landscape:border-t-0 sm:landscape:border-l"
          >
            <div aria-live="polite" className="stack">
              {place ? <Found place={place} onLeave={onLeave} /> : <Hint />}
            </div>
            {/* Under the map it gives its place to the department, so the map keeps its size. */}
            <div className={place && 'hidden sm:landscape:block'}>{legend}</div>
            <Details open={isHelpOpen} summary="Cómo se usa el mapa">
              <Gestures of="fingers" className="hidden pointer-coarse:block" />
              <Gestures of="mouse" className="pointer-coarse:hidden" />
            </Details>
          </div>
        </div>
  );
}
