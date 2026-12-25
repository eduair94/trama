'use client';

import { useEffect, useRef } from 'react';

/**
 * Inside a `Details` that holds the options of a filter: once another one is chosen it folds, so what was asked for is in
 * sight. The page is the same document, and it would stay open. Without JavaScript the page loads again, already folded.
 */
export function FoldOnChoice({ chosen }: { chosen: string }) {
  const place = useRef<HTMLSpanElement>(null);
  const last = useRef(chosen);
  useEffect(() => {
    if (last.current === chosen) return;
    last.current = chosen;
    const details = place.current?.closest('details');
    const summary = details?.querySelector('summary');
    if (!details?.open || !summary) return;
    // The link that had the focus is about to disappear.
    if (details.contains(document.activeElement)) summary.focus({ preventScroll: true });
    details.open = false;
    summary.scrollIntoView({ block: 'nearest' });
  }, [chosen]);
  return <span ref={place} hidden />;
}
