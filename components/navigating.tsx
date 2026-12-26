'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { pressedLink, searchAddress } from '@/lib/pressed';
import { Mark } from './symbols';

/** A page that never arrives must not leave its notice on the screen. */
const PATIENCE = 20_000;
/** What answers without leaving the page, and says so by itself: the directory of psychiatrists and the assistant. */
const IN_PLACE = '[data-in-place]';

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
    // A space can be written "+" or "%20", and it is the same page.
    const placeOf = ({ pathname, search }: URL | Location) => `${pathname}?${new URLSearchParams(search)}`;
    const goTo = (to: URL) => {
      const here = window.location;
      setWaiting(to.origin === here.origin && !/^\/api\/|\.\w+$/.test(to.pathname) && placeOf(to) !== placeOf(here));
    };
    const onClick = (event: MouseEvent) => {
      const link = pressedLink(event);
      if (link?.leaves && !link.element.closest(IN_PLACE)) goTo(link.to);
    };
    const onSubmit = (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement;
      if (form.method === 'get' && !form.closest(IN_PLACE)) goTo(searchAddress(form));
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
      {/* Not a `status`: that is for the answer to a form, and there is only one in a page. */}
      <p aria-live="polite" className="sr-only">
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
