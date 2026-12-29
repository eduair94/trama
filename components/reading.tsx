'use client';

import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { questions, READING, READING_COOKIE, readingCookie, readingFrom, readingMarks, USUAL, type Reading } from '@/lib/reading';
import { Radios } from './forms';
import { Sheet, useOpen } from './sheet';
import { Icon } from './symbols';
import { Button } from './ui';

const CHANGED = 'trama:lectura';
const kept = () =>
  document.cookie
    .split('; ')
    .find((part) => part.startsWith(`${READING_COOKIE}=`))
    ?.slice(READING_COOKIE.length + 1) ?? '';
const watch = (changed: () => void) => {
  window.addEventListener(CHANGED, changed);
  return () => window.removeEventListener(CHANGED, changed);
};

/** How this person reads the site, the same in every part of the page that asks. */
export function useReading() {
  const cookie = useSyncExternalStore(watch, kept, () => '');
  const reading = useMemo(() => readingFrom(cookie), [cookie]);
  const change = (next: Reading) => {
    document.cookie = readingCookie(next);
    const page = document.documentElement;
    // At once and without asking for the page again. From the next one on, the server writes the same marks (app/layout.tsx).
    for (const question of questions) page.removeAttribute(`data-${question}`);
    for (const [name, value] of Object.entries(readingMarks(next))) page.setAttribute(name, value);
    window.dispatchEvent(new Event(CHANGED));
  };
  return [reading, change] as const;
}

/** The questions. Each answer is seen on the page as soon as it is chosen. */
export function ReadingForm() {
  const [reading, change] = useReading();
  const form = useRef<HTMLFormElement>(null);
  // The answers live in the browser's own form: when they were changed somewhere else, they are marked in it.
  useEffect(() => {
    for (const question of questions) (form.current!.elements.namedItem(question) as RadioNodeList).value = reading[question];
  }, [reading]);
  return (
    <form
      ref={form}
      onSubmit={(event) => event.preventDefault()}
      onChange={(event) => change({ ...reading, ...Object.fromEntries(new FormData(event.currentTarget)) } as Reading)}
      className="space-y-4 scriptless:hidden"
    >
      {/* In columns where there is room: one under the other, half of the page would stay empty. */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(20rem,100%),1fr))] gap-x-8 gap-y-2">
        {questions.map((question) => (
          <Radios
            key={question}
            legend={READING[question].legend}
            name={question}
            options={READING[question].options}
            checked={reading[question]}
            inline
          />
        ))}
      </div>
      <Button type="button" onClick={() => change(USUAL)}>
        Volver todo a lo normal
      </Button>
    </form>
  );
}

/** The button of every page that opens them. */
export function ReadingButton() {
  const [open, setOpen] = useOpen();
  return (
    <Sheet
      title="Leer mejor"
      open={open}
      onOpenChange={setOpen}
      roomy
      button={
        <button
          type="button"
          data-chrome
          data-unmeasured
          className="press lifts inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-control bg-tint px-3.5 font-bold text-link scriptless:hidden"
        >
          <Icon name="letters" />
          Leer mejor
        </button>
      }
    >
      <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-5">
        <ReadingForm />
      </div>
    </Sheet>
  );
}

/**
 * A strip of light that goes with the pointer, the finger or the keyboard, and the rest of the page darker, so that the
 * line is not lost. Only for whoever asks for it.
 */
export function ReadingRuler() {
  const [{ regla }] = useReading();
  const strip = useRef<HTMLDivElement>(null);
  const on = regla === 'si';
  useEffect(() => {
    if (!on) return;
    const goTo = (y: number) => strip.current?.style.setProperty('top', `${y}px`);
    const point = (event: PointerEvent) => goTo(event.clientY);
    const focus = (event: FocusEvent) => {
      const { top, height } = (event.target as Element).getBoundingClientRect();
      goTo(top + height / 2);
    };
    window.addEventListener('pointermove', point);
    window.addEventListener('pointerdown', point);
    window.addEventListener('focusin', focus);
    return () => {
      window.removeEventListener('pointermove', point);
      window.removeEventListener('pointerdown', point);
      window.removeEventListener('focusin', focus);
    };
  }, [on]);
  return on ? <div ref={strip} data-chrome aria-hidden="true" className="reading-ruler" /> : null;
}
