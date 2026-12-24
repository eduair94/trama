'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { cameFromPrivate, GA_COOKIE_PREFIX, GA_COOKIE_SECONDS, mayMeasure, withoutClickIds, type Tools } from '@/lib/measurement';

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
 * Runs only for a reader who said yes, and only on the pages lib/measurement.ts names. It stops before the
 * address changes to any other page, so neither tool gets to read it.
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
    const onBack = () => stopBefore(window.location.href);
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="http"]');
      if (!running.current || !link || link.origin === origin) return;
      window.gtag?.('event', 'source_open', { link_domain: link.hostname });
      window.clarity?.('event', 'source_open');
    };
    window.addEventListener('popstate', onBack, true);
    document.addEventListener('click', onClick, true);
    return () => {
      stop();
      Object.assign(window.history, { pushState, replaceState });
      window.removeEventListener('popstate', onBack, true);
      document.removeEventListener('click', onClick, true);
    };
  }, [gaId]);

  useEffect(() => {
    const { href, origin } = window.location;
    if (!mayMeasure(href, origin) || cameFromPrivate(document.referrer, origin)) return;
    if (gaId) {
      Object.assign(window, { [`ga-disable-${gaId}`]: false });
      startAnalytics(gaId);
    }
    if (clarityId && !running.current) startClarity(clarityId);
    running.current = true;
    // The title of the new page arrives a moment after its address.
    const timer = window.setTimeout(() => {
      const page = { page_location: withoutClickIds(href), page_title: document.title };
      window.gtag?.('set', page);
      window.gtag?.('event', 'page_view', page);
      if (path === '/boletin' && new URLSearchParams(query).get('estado') === 'pendiente') window.gtag?.('event', 'newsletter_signup');
    }, 300);
    return () => window.clearTimeout(timer);
  }, [gaId, clarityId, path, query]);

  return null;
}

/** Hides the question on the pages that are not measured, also when the reader gets there without loading the site again. */
export const OnMeasuredPages = ({ children }: { children: ReactNode }) => {
  const path = usePathname();
  return mayMeasure(path, 'https://trama.invalid') ? children : null;
};
