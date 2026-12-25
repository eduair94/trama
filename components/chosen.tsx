'use client';

import Link from 'next/link';
import { useEffect, useRef, type MouseEvent } from 'react';
import { Cross } from './symbols';

interface Way {
  href: string;
  /** For a list that changes without leaving the page. */
  onPress?: () => void;
}

/** What is chosen in the questions of a list: a press takes one off, or all of them (`all`). It goes inside their form. */
export function Chosen({ chosen, all }: { chosen: (Way & { label: string })[]; all?: Way }) {
  const pressed = useRef<HTMLFormElement>(null);
  const now = [all && 'todo', ...chosen.map(({ label }) => label)].join('|');
  /** What was pressed is no longer there: the keyboard goes on from what is left. */
  useEffect(() => {
    const form = pressed.current;
    pressed.current = null;
    if (form && document.activeElement === document.body)
      (form.querySelector<HTMLElement>('.chip') ?? form.querySelector<HTMLElement>('.picker, input'))?.focus({ preventScroll: true });
  }, [now]);
  const press = (onPress: Way['onPress']) => (event: MouseEvent) => {
    // Another tab is asked for: this list stays as it is.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    pressed.current = event.currentTarget.closest('form');
    if (!onPress) return;
    event.preventDefault();
    onPress();
  };
  if (!all) return null;
  return (
    <ul aria-label="Elegido" className="flex flex-wrap items-center gap-2">
      {chosen.map(({ label, href, onPress }) => (
        <li key={label} className="max-w-full wrap-anywhere">
          <Link href={href} scroll={false} prefetch={false} onClick={press(onPress)} aria-label={`Quitar ${label}`} className="chip press">
            {label}
            <Cross className="size-3" />
          </Link>
        </li>
      ))}
      <li>
        <Link
          href={all.href}
          scroll={false}
          prefetch={false}
          onClick={press(all.onPress)}
          className="inline-flex min-h-11 items-center px-2 link"
        >
          Quitar filtros
        </Link>
      </li>
    </ul>
  );
}
