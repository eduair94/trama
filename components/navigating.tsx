'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Mark } from './symbols';

/** A page that never arrives must not leave its notice on the screen. */
const PATIENCE = 20_000;

/**
 * Says that the page the reader asked for is on its way: the address and the page only change once it has arrived. It
 * is not a `loading.tsx`, which would leave a reader without JavaScript looking at it for ever.
 */
export function Navigating() {
  const place = `${usePathname()}?${useSearchParams()}`;
  const [waiting, setWaiting] = useState(false);

  useEffect(() => setWaiting(false), [place]);
  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => setWaiting(false), PATIENCE);
    return () => clearTimeout(timer);
  }, [waiting]);
  useEffect(() => {
    const goTo = (address: string) => {
      const { origin, pathname, search } = window.location;
      const to = new URL(address, origin);
      setWaiting(to.origin === origin && !/^\/api\/|\.\w+$/.test(to.pathname) && to.pathname + to.search !== pathname + search);
    };
    const onClick = (event: MouseEvent) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
      if (link && !link.download && !link.target) goTo(link.href);
    };
    const onSubmit = (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement;
      // The directory of psychiatrists answers in place and says so by itself.
      if (form.method !== 'get' || form.dataset.inPlace !== undefined) return;
      const asked = [...new FormData(form)].flatMap(([name, value]) => (typeof value === 'string' ? [[name, value]] : []));
      goTo(`${new URL(form.action).pathname}?${new URLSearchParams(asked)}`);
    };
    // A page kept for the back button comes back as it was left.
    const onShow = () => setWaiting(false);
    window.addEventListener('click', onClick);
    window.addEventListener('submit', onSubmit);
    window.addEventListener('pageshow', onShow);
    return () => {
      window.removeEventListener('click', onClick);
      window.removeEventListener('submit', onSubmit);
      window.removeEventListener('pageshow', onShow);
    };
  }, []);

  return (
    <div data-chrome>
      <p role="status" className="sr-only">
        {waiting && 'Cargando la página'}
      </p>
      {waiting && (
        <div aria-hidden="true" data-arriving className="pointer-events-none fixed inset-0 z-30">
          <div className="arriving-line relative z-10 h-1 bg-yellow" />
          <div className="arriving-sheet absolute inset-x-0 top-header bottom-0 flex flex-col items-center justify-center gap-5 bg-paper/92">
            <div className="relative size-24 overflow-hidden rounded-card bg-blue text-cream">
              <span className="arriving-cuts cuts absolute inset-0 forced-colors:hidden" />
              <Mark className="absolute inset-6 size-12" />
            </div>
            <p className="font-display text-h3 font-bold">Cargando</p>
          </div>
        </div>
      )}
    </div>
  );
}
