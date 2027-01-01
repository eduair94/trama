'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useLayoutEffect } from 'react';

/** The lines that open (`Details`) of the page on the screen. */
const folds = () => [...document.querySelectorAll<HTMLDetailsElement>('main details')];

/**
 * Back is the page as the reader left it. The browser remembers how far down they were, but a page that is drawn again
 * has its folds closed, so at that height there was another text. Which ones were open is kept in the entry of the history
 * and nowhere else: it goes away with it, and never leaves the browser.
 */
export function KeepFolds() {
  const place = `${usePathname()}?${useSearchParams()}`;
  useEffect(() => {
    const note = ({ target }: Event) => {
      const all = folds();
      if (!all.includes(target as HTMLDetailsElement)) return;
      window.history.replaceState({ ...window.history.state, folds: all.flatMap(({ open }, index) => (open ? [index] : [])) }, '');
    };
    // It does not go up to the document: it is heard on its way down.
    document.addEventListener('toggle', note, true);
    return () => document.removeEventListener('toggle', note, true);
  }, []);
  // Before the page is painted, and before the browser goes to where the reader was.
  useLayoutEffect(() => {
    const open: unknown = window.history.state?.folds;
    if (!Array.isArray(open)) return;
    const changed = folds().filter((fold, index) => fold.open !== open.includes(index));
    if (!changed.length) return;
    const top = window.scrollY;
    for (const fold of changed) {
      fold.dataset.still = '';
      fold.open = !fold.open;
    }
    window.scrollTo({ top, behavior: 'instant' });
    const timer = setTimeout(() => changed.forEach((fold) => delete fold.dataset.still), 100);
    return () => clearTimeout(timer);
  }, [place]);
  return null;
}
