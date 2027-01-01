'use client';

import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import Link from 'next/link';
import { useEffect, useRef, type MouseEvent } from 'react';
import { from, Moving } from './moving';
import { Cross } from './symbols';

interface Way {
  href: string;
  /** For a list that changes without leaving the page. */
  onPress?: () => void;
}

const GONE = { opacity: 0, scale: 0.8 };
const HERE = { opacity: 1, scale: 1 };

/** What is chosen in the questions of a list: a press takes one off, or all of them (`all`). It goes inside their form. */
export function Chosen({ chosen, all }: { chosen: (Way & { label: string })[]; all?: Way }) {
  const pressed = useRef<HTMLFormElement>(null);
  const now = [all && 'todo', ...chosen.map(({ label }) => label)].join('|');
  /** What was pressed is on its way out: the keyboard goes on from what stays. */
  useEffect(() => {
    const form = pressed.current;
    pressed.current = null;
    if (!form || (!form.contains(document.activeElement) && document.activeElement !== document.body)) return;
    const chips = [...form.querySelectorAll<HTMLElement>('.chip')];
    const stays = chips.find((chip) => chosen.some(({ label }) => label === chip.dataset.label));
    // Before the box for words, which on a phone would bring the keyboard up.
    (stays ?? form.querySelector<HTMLElement>('.picker') ?? form.querySelector<HTMLElement>('input:not([type=hidden])'))?.focus({
      preventScroll: true,
    });
  }, [now]);
  const press = (onPress: Way['onPress']) => (event: MouseEvent) => {
    // Another tab is asked for: this list stays as it is.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    pressed.current = event.currentTarget.closest('form');
    if (!onPress) return;
    event.preventDefault();
    onPress();
  };
  return (
    <Moving>
      {/* The space over it is its own (`pt-3`), so that it opens and closes with it. */}
      <div className="-mt-3">
        <AnimatePresence initial={false}>
          {all && (
            <m.div
              initial={from({ height: 0, opacity: 0 })}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-clip [overflow-clip-margin:8px]"
            >
              <ul aria-label="Elegido" className="relative -mb-1.5 flex flex-wrap items-center gap-2 pt-3">
                <AnimatePresence initial={false} mode="popLayout">
                  {chosen.map(({ label, href, onPress }) => (
                    <m.li key={label} layout initial={from(GONE)} animate={HERE} exit={GONE} className="max-w-full wrap-anywhere">
                      <Link
                        href={href}
                        scroll={false}
                        prefetch={false}
                        onClick={press(onPress)}
                        aria-label={`Quitar ${label}`}
                        data-label={label}
                        className="chip press"
                      >
                        {label}
                        <Cross className="size-3" />
                      </Link>
                    </m.li>
                  ))}
                  <m.li key="todo" layout="position">
                    <Link
                      href={all.href}
                      scroll={false}
                      prefetch={false}
                      onClick={press(all.onPress)}
                      className="press lifts inline-flex min-h-11 items-center rounded-control bg-tint px-3 text-small font-bold text-link"
                    >
                      Quitar filtros
                    </Link>
                  </m.li>
                </AnimatePresence>
              </ul>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </Moving>
  );
}
