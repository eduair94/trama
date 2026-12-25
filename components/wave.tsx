'use client';

import { useEffect } from 'react';

/** A finger that comes to move the page also starts on something: this long it may still leave. */
const DOUBT = 70;

/** What answers as one piece: a link that is a button or a row, a button, a line that opens, or the whole sheet of an entry. */
function surfaceOf(target: EventTarget | null) {
  const pressed = target instanceof Element ? target.closest('a, button, summary') : null;
  if (!pressed || pressed.matches(':disabled, svg *')) return null;
  const surface = (pressed.matches('.cover') ? pressed.closest<HTMLElement>('.entry') : null) ?? (pressed as HTMLElement);
  // A link inside a sentence has no surface.
  return pressed.matches('a') && /^inline(-block)?$/.test(getComputedStyle(surface).display) ? null : surface;
}

function wave(surface: HTMLElement, place?: { clientX: number; clientY: number }) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { left, top, width, height } = surface.getBoundingClientRect();
  const x = place ? place.clientX - left : width / 2;
  const y = place ? place.clientY - top : height / 2;
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  surface.getAnimations().forEach((running) => running.id === 'wave' && running.cancel());
  surface.style.setProperty('--wave-x', `${x}px`);
  surface.style.setProperty('--wave-y', `${y}px`);
  surface.dataset.wave = '';
  // The colour of the text, thin enough to read through it.
  const run = surface.animate(
    [
      { '--wave-at': '0px', '--wave-ink': '14%' },
      { '--wave-ink': '12%', offset: 0.5 },
      // Past the corner, so that the two crests leave.
      { '--wave-at': `calc(${reach}px + 3.5rem)`, '--wave-ink': '0%' },
    ],
    { id: 'wave', duration: Math.min(480 + reach * 0.6, 750), easing: 'cubic-bezier(0.2, 0.5, 0.4, 1)' },
  );
  run.onfinish = () => {
    delete surface.dataset.wave;
    surface.style.removeProperty('--wave-x');
    surface.style.removeProperty('--wave-y');
  };
}

/** The wave that runs from the finger over whatever is pressed. One listener for the whole site: no button knows about it. */
export function Wave() {
  useEffect(() => {
    let doubt: ReturnType<typeof setTimeout> | undefined;
    let start: (() => void) | undefined;
    const go = () => {
      clearTimeout(doubt);
      start?.();
      start = undefined;
    };
    const forget = () => {
      clearTimeout(doubt);
      start = undefined;
    };
    const onDown = (event: PointerEvent) => {
      forget();
      const surface = event.button ? null : surfaceOf(event.target);
      if (!surface) return;
      start = () => wave(surface, event);
      if (event.pointerType === 'mouse') go();
      else doubt = setTimeout(go, DOUBT);
    };
    // With the keyboard there is no place: from the middle.
    const onClick = (event: MouseEvent) => {
      const surface = event.isTrusted && !event.detail ? surfaceOf(event.target) : null;
      if (surface) wave(surface);
    };
    const events = [
      ['pointerdown', onDown],
      ['pointerup', go],
      ['pointercancel', forget],
      ['click', onClick],
    ] as [string, EventListener][];
    // Before anybody else: what closes or leaves on the same press must not hide it.
    events.forEach(([name, answer]) => window.addEventListener(name, answer, { capture: true, passive: true }));
    return () => {
      forget();
      events.forEach(([name, answer]) => window.removeEventListener(name, answer, { capture: true }));
    };
  }, []);
  return null;
}
