'use client';

import { useCallback, useEffect, useRef } from 'react';

/**
 * Inside a `Details` that holds the options of a filter: once one is chosen it folds, so what was asked for is in sight.
 * The page is the same document, and it would stay open. Without JavaScript the page loads again, already folded.
 */
export function FoldOnChoice({ chosen }: { chosen: string }) {
  const place = useRef<HTMLSpanElement>(null);
  const last = useRef(chosen);
  const fold = useCallback(() => {
    const details = place.current?.closest('details');
    const summary = details?.querySelector('summary');
    if (!details?.open || !summary) return;
    // The link that had the focus is about to disappear.
    if (details.contains(document.activeElement)) summary.focus({ preventScroll: true });
    details.open = false;
    summary.scrollIntoView({ block: 'nearest' });
  }, []);
  useEffect(() => {
    if (last.current === chosen) return;
    last.current = chosen;
    fold();
  }, [chosen, fold]);
  // The one already chosen changes nothing in the page, so `chosen` does not tell that it was pressed.
  useEffect(() => {
    const details = place.current?.closest('details');
    const pressed = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if ((event.target as Element).closest('a[aria-current]')) fold();
    };
    details?.addEventListener('click', pressed);
    return () => details?.removeEventListener('click', pressed);
  }, [fold]);
  return <span ref={place} hidden />;
}
