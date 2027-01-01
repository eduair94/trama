'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { pageOf } from '@/lib/pressed';

/** The lines that open (`Details`) of the page on the screen. */
const folds = () => [...document.querySelectorAll<HTMLDetailsElement>('main details')];
/** Opens or closes them without the movement: nobody pressed them. */
const turn = (changed: HTMLDetailsElement[]) => {
  for (const fold of changed) {
    fold.dataset.still = '';
    fold.open = !fold.open;
  }
  return setTimeout(() => changed.forEach((fold) => delete fold.dataset.still), 100);
};
/** A link to a line that opens leads to what it holds. Without JavaScript it leads to the line, closed. */
const openPlace = () => {
  const fold = document.getElementById(window.location.hash.slice(1));
  if (!(fold instanceof HTMLDetailsElement) || fold.open) return;
  // Closed, one of the last may not reach the top of the window. Any other is there already, or the reader has moved on.
  const isAtTheEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  turn([fold]);
  if (isAtTheEnd) fold.scrollIntoView({ behavior: 'instant' });
};
/** What an entry of the history keeps of its page: the folds that are open, by their place, and how far down the reader was. */
interface Left {
  folds: number[];
  top: number;
}
/** `__NA` is how Next knows its own entries: it loads the whole page again for one that has a state without it. */
type Entry = { __NA?: true; left?: Left } | null;
const entry = (): Entry => window.history.state;
const write = (state: Entry) => window.history.replaceState(state, '');

/**
 * A link to a fold opens it, and back is the page as the reader left it. The browser remembers how far down they were, but
 * a page that is drawn again has its folds closed, so at that height there was another text. It is kept in the entry of the
 * history and nowhere else: it goes away with it, and never leaves the browser.
 */
export function KeepFolds() {
  const place = `${usePathname()}?${useSearchParams()}`;
  /** The page on the screen. On the way back the address changes first, and the page before is still there for a while. */
  const drawn = useRef<{ page: string; entry: Entry }>(undefined);

  useEffect(() => {
    const isDrawn = () => pageOf(window.location) === drawn.current?.page;
    // A link to a place in the page makes an entry that Next does not know: coming back to it from another page, it would
    // leave that other page on the screen. It is the same page, so it gets what Next wrote for it.
    const adopt = () => {
      if (entry()) return;
      if (!isDrawn()) return window.location.reload();
      write(drawn.current!.entry);
      // Only here, where the entry is new: on the way back to it, what the reader closed stays closed.
      openPlace();
    };
    const keep = () => {
      if (!isDrawn()) return;
      adopt();
      const now = entry();
      if (!now?.__NA) return;
      const left: Left = { folds: folds().flatMap(({ open }, index) => (open ? [index] : [])), top: window.scrollY };
      // A browser may refuse an address that is written too often.
      if (JSON.stringify(left) === JSON.stringify(now.left)) return;
      drawn.current!.entry = { ...now, left };
      write(drawn.current!.entry);
    };
    const controller = new AbortController();
    window.addEventListener('popstate', adopt, { signal: controller.signal });
    window.addEventListener('hashchange', keep, { signal: controller.signal });
    // On their way down: a toggle does not go up to the document.
    for (const event of ['toggle', 'scrollend', 'click'])
      document.addEventListener(event, keep, { capture: true, signal: controller.signal });
    return () => controller.abort();
  }, []);

  // Before the page is painted.
  useLayoutEffect(() => {
    const isFirst = !drawn.current;
    const now = entry();
    drawn.current = { page: pageOf(window.location), entry: now };
    const left = now?.left;
    if (!left) return openPlace();
    const changed = folds().filter((fold, index) => fold.open !== left.folds.includes(index));
    // When the browser loads the page, it goes by itself to where the reader was, unless the page has another height.
    if (isFirst && !changed.length) return;
    const timer = turn(changed);
    const goBack = () => window.scrollTo({ top: left.top, behavior: 'instant' });
    goBack();
    // The browser may go by itself to where it thinks the reader was, just after this.
    const frame = requestAnimationFrame(goBack);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [place]);
  return null;
}
