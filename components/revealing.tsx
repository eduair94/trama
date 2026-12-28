'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * What is below the window comes up a little when the reader gets there. The page is whole without it: the engine comes
 * after the page, and until something is about to come into sight nobody touches it. Nothing with reduced motion.
 */
export function Revealing() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stop: (() => void) | undefined;
    let gone = false;
    import('./revealing-engine')
      .then(({ reveal }) => {
        if (!gone) stop = reveal();
      })
      .catch(() => undefined);
    return () => {
      gone = true;
      stop?.();
    };
  }, [path]);
  return null;
}
