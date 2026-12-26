'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { MOST, moved, wholeOf, zoomed, type Point, type Size, type View } from '@/lib/camera';

/* What the windows that take the whole screen share: the map of psychiatrists and the pictures of a centre. */

/** A finger that moves less than this, in px, is a tap. */
const STILL = 8;
const middle = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const minus = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const apart = (a: Point, b: Point) => Math.hypot(...minus(a, b));

/**
 * One finger or the mouse moves what is seen, a map or a picture; two fingers or the wheel bring it closer, up to `most`
 * times. `stage` goes on the box around it. `held`: it goes with a finger right now.
 */
export function useCamera(map: Size, most = MOST) {
  const stage = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Size>({ width: 0, height: 0 });
  const [view, setView] = useState<View>(() => wholeOf(map));
  const [held, setHeld] = useState(false);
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
      setView((now) => zoomed(now, Math.exp(-turn * (event.ctrlKey ? 0.01 : 0.002)), map, box, at, most));
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, [map, box, most]);

  const lift = ({ pointerId }: PointerEvent) => {
    fingers.current.delete(pointerId);
    if (!fingers.current.size) setHeld(false);
  };
  return {
    stage,
    box,
    view,
    setView,
    held,
    dragged,
    placeOf,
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
        setHeld(true);
        event.currentTarget.setPointerCapture(event.pointerId);
        fingers.current.set(event.pointerId, at);
        setView((now) => {
          if (!other) return moved(now, minus(at, before), map, box);
          const to = middle(at, other);
          const closer = apart(at, other) / Math.max(apart(before, other), 1);
          return zoomed(moved(now, minus(to, middle(before, other)), map, box), closer, map, box, to, most);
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
export function useStep(close: () => void) {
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

/** A button over what is seen. */
export const Tool = ({ label, d, off, onPress }: { label: string; d: string; off: boolean; onPress: () => void }) => (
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
