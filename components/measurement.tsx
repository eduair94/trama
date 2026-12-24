'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import {
  cameFromPrivate,
  GA_COOKIE_PREFIX,
  GA_COOKIE_SECONDS,
  mayMeasure,
  stillAgrees,
  withoutClickIds,
  type Tools,
} from '@/lib/measurement';

type Call = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Call;
    clarity?: Call & { q?: unknown[] };
  }
}

const load = (src: string) => document.head.append(Object.assign(document.createElement('script'), { src, async: true }));

function startAnalytics(id: string) {
  if (window.gtag) return;
  const layer = (window.dataLayer ??= []);
  // Google's tag only reads `arguments` objects from its queue, not arrays.
  window.gtag = function () {
    layer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  window.gtag('config', id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: 'none',
    cookie_prefix: GA_COOKIE_PREFIX,
    cookie_expires: GA_COOKIE_SECONDS,
  });
  load(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
}

/** Clarity without cookies: it cannot tell that two visits are the same person. The text is masked in app/layout.tsx. */
function startClarity(id: string) {
  if (window.clarity) window.clarity('start');
  else {
    const queue: unknown[] = [];
    window.clarity = Object.assign((...args: unknown[]) => void queue.push(args), { q: queue });
    load(`https://www.clarity.ms/tag/${encodeURIComponent(id)}`);
  }
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
}

/**
 * Runs only for a reader who said yes, and only on the pages lib/measurement.ts names. Every other page is loaded
 * anew, so it never shares a document with the tools; stopping them before the address changes is the second lock.
 */
export function Measurement({ gaId, clarityId }: Tools) {
  const path = usePathname();
  const query = useSearchParams().toString();
  const running = useRef(false);

  useEffect(() => {
    const { origin } = window.location;
    const stop = () => {
      if (gaId) Object.assign(window, { [`ga-disable-${gaId}`]: true });
      if (running.current) window.clarity?.('stop');
      running.current = false;
    };
    const stopUnlessAgreed = () => {
      if (!stillAgrees()) stop();
    };
    const stopBefore = (address?: string | URL | null) => {
      if (address && !mayMeasure(String(address), origin)) stop();
    };
    const { pushState, replaceState } = window.history;
    window.history.pushState = function (...args) {
      stopBefore(args[2]);
      return pushState.apply(this, args);
    };
    window.history.replaceState = function (...args) {
      stopBefore(args[2]);
      return replaceState.apply(this, args);
    };
    const onBack = (event: Event) => {
      if (!running.current || mayMeasure(window.location.href, origin)) return;
      stop();
      event.stopImmediatePropagation();
      window.location.reload();
    };
    const onClick = (event: MouseEvent) => {
      stopUnlessAgreed();
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
      if (!running.current || !link) return;
      if (link.protocol.startsWith('http') && link.origin !== origin) {
        window.gtag?.('event', 'source_open', { link_domain: link.hostname });
        window.clarity?.('event', 'source_open');
      } else if (!mayMeasure(link.href, origin)) {
        // Neither the tools nor the router hear of this click: the browser follows the link by itself.
        stop();
        event.stopPropagation();
      }
    };
    const onSubmit = (event: SubmitEvent) => {
      if (event.submitter instanceof HTMLButtonElement && event.submitter.name === 'respuesta' && event.submitter.value === 'no') stop();
    };
    const store = (window as { cookieStore?: EventTarget }).cookieStore;
    store?.addEventListener('change', stopUnlessAgreed);
    // Where the browser has no cookieStore, and for a page the back button brings back.
    for (const name of ['pageshow', 'focus', 'visibilitychange']) window.addEventListener(name, stopUnlessAgreed, true);
    window.addEventListener('popstate', onBack, true);
    window.addEventListener('click', onClick, true);
    window.addEventListener('submit', onSubmit, true);
    return () => {
      stop();
      Object.assign(window.history, { pushState, replaceState });
      store?.removeEventListener('change', stopUnlessAgreed);
      for (const name of ['pageshow', 'focus', 'visibilitychange']) window.removeEventListener(name, stopUnlessAgreed, true);
      window.removeEventListener('popstate', onBack, true);
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('submit', onSubmit, true);
    };
  }, [gaId]);

  useEffect(() => {
    const { href, origin } = window.location;
    if (!stillAgrees() || !mayMeasure(href, origin) || cameFromPrivate(document.referrer, origin)) return;
    // The address stands in for the title: the document's own may still be that of the page before, which can be a search.
    const page = { page_location: withoutClickIds(href), page_title: path };
    if (gaId) {
      Object.assign(window, { [`ga-disable-${gaId}`]: false });
      startAnalytics(gaId);
    }
    if (clarityId && !running.current) startClarity(clarityId);
    running.current = true;
    window.gtag?.('set', page);
    window.gtag?.('event', 'page_view', page);
    if (path === '/boletin' && new URLSearchParams(query).get('estado') === 'pendiente') window.gtag?.('event', 'newsletter_signup');
  }, [gaId, clarityId, path, query]);

  return null;
}

/** Hides the question on the pages that are not measured, also when the reader gets there without loading the site again. */
export const OnMeasuredPages = ({ children }: { children: ReactNode }) => {
  const address = `${usePathname()}?${useSearchParams()}`;
  return mayMeasure(address, 'https://trama.invalid') ? children : null;
};
