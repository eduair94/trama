'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useLayoutEffect } from 'react';

/** The lines that open (`Details`) of the page on the screen. */
const folds = () => [...document.querySelectorAll<HTMLDetailsElement>('main details')];
/** What an entry of the history keeps of its page: the folds that are open, by their place, and how far down the reader was. */
interface Left {
  folds: number[];
  top: number;
}
const leftAt = (): Left | undefined => window.history.state?.left;
const keep = (left: Left) => window.history.replaceState({ ...window.history.state, left }, '');

/**
 * Back is the page as the reader left it. The browser remembers how far down they were, but a page that is drawn again
 * has its folds closed, so at that height there was another text. It is kept in the entry of the history and nowhere
 * else: it goes away with it, and never leaves the browser.
 */
export function KeepFolds() {
  const place = `${usePathname()}?${useSearchParams()}`;
  useEffect(() => {
    const onToggle = ({ target }: Event) => {
      const all = folds();
      if (!all.includes(target as HTMLDetailsElement)) return;
      keep({ folds: all.flatMap(({ open }, index) => (open ? [index] : [])), top: window.scrollY });
    };
    // Where they stop, and where they press: not every browser tells the first.
    const onPlace = () => {
      const left = leftAt();
      if (left && left.top !== window.scrollY) keep({ ...left, top: window.scrollY });
    };
    const controller = new AbortController();
    // On their way down: a toggle does not go up to the document.
    const how = { capture: true, signal: controller.signal };
    document.addEventListener('toggle', onToggle, how);
    document.addEventListener('scrollend', onPlace, how);
    document.addEventListener('click', onPlace, how);
    return () => controller.abort();
  }, []);
  // Before the page is painted.
  useLayoutEffect(() => {
    const left = leftAt();
    if (!left) return;
    const changed = folds().filter((fold, index) => fold.open !== left.folds.includes(index));
    if (!changed.length) return;
    for (const fold of changed) {
      fold.dataset.still = '';
      fold.open = !fold.open;
    }
    const goBack = () => window.scrollTo({ top: left.top, behavior: 'instant' });
    goBack();
    // The browser may go by itself to where it thinks the reader was, just after this.
    const frame = requestAnimationFrame(goBack);
    const timer = setTimeout(() => changed.forEach((fold) => delete fold.dataset.still), 100);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [place]);
  return null;
}
