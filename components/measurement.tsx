'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  cameFromPrivate,
  GA_COOKIE_PREFIX,
  GA_COOKIE_SECONDS,
  mayMeasure,
  stillAgrees,
  UNMEASURED,
  withoutClickIds,
  type Tools,
} from '@/lib/measurement';
import { pressedLink, searchAddress } from '@/lib/pressed';

type Call = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Call;
    clarity?: Call & { q?: unknown[] };
  }
}

/** Where the reader sends a page is theirs alone: neither tool hears of those links. */
const isToSend = (element: Element) => Boolean(element.closest('[data-share]'));
/** What says by itself how this person reads (components/page-tools.tsx): the way out closes before the tools note the press. */
const isPrivate = (event: Event) => event.target instanceof Element && Boolean(event.target.closest('[data-unmeasured]'));
const PRESSES = ['mousedown', 'mouseup', 'touchstart', 'touchend'];
/** Whether this document holds a script of theirs, running or not. */
const loaded = () => Boolean(window.gtag || window.clarity);
const load = (src: string, how = {}) => document.head.append(Object.assign(document.createElement('script'), { src, async: true, ...how }));

function startAnalytics(id: string, page: Record<string, string>) {
  if (window.gtag) return;
  const layer = (window.dataLayer ??= []);
  // Google's tag only reads `arguments` objects from its queue, not arrays.
  window.gtag = function () {
    layer.push(arguments);
  };
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  const settings = {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: 'none',
    cookie_prefix: GA_COOKIE_PREFIX,
    cookie_expires: GA_COOKIE_SECONDS,
  };
  // Google's script starts the measurement by itself at 'js', before it reads 'config': without this 'set' it counts
  // the page with the document's title and leaves its own cookies on cambio-uruguay.com.
  window.gtag('set', { ...settings, ...page });
  window.gtag('js', new Date());
  window.gtag('config', id, settings);
  load(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
}

/**
 * Clarity without cookies: it cannot tell that two visits are the same person. Its project has them off, which is what
 * counts before 'consentv2' is read, and 'anonymous' leaves out the one that comes with the script. The text is masked
 * in app/layout.tsx.
 */
function startClarity(id: string) {
  if (window.clarity) window.clarity('start');
  else {
    const queue: unknown[] = [];
    window.clarity = Object.assign((...args: unknown[]) => void queue.push(args), { q: queue });
    load(`https://www.clarity.ms/tag/${encodeURIComponent(id)}`, { crossOrigin: 'anonymous' });
  }
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
}

/**
 * From here on this document can send nothing out of the site: the browser itself refuses, and nobody can undo it, not
 * even this code. It goes in before the reader gets to a page that is not measured, so that page opens without loading
 * the site again and the tools, if they are still in memory, have nobody to tell. They measure again in the next document.
 */
const LOCK = 'medicion-cerrada';
const locked = () => Boolean(document.getElementById(LOCK));
function lock() {
  if (locked()) return;
  const content = "connect-src 'self'; img-src 'self' data:; script-src-elem 'self'; frame-src 'none'; form-action 'self'";
  document.head.append(Object.assign(document.createElement('meta'), { id: LOCK, httpEquiv: 'Content-Security-Policy', content }));
}

/**
 * Runs only for a reader who said yes, and only on the pages lib/measurement.ts names. On the way to any other page the
 * document is locked and the tools are stopped, both before the address changes.
 */
export function Measurement({ gaId, clarityId }: Tools) {
  const path = usePathname();
  // Without the marks of other sites: the router learns later that they left the address, and that is not another visit.
  const query = new URL(withoutClickIds(`https://trama.invalid/?${useSearchParams()}`)).search;
  const running = useRef(false);
  /** How many times the back button brought this same page back: each one is a visit. */
  const [returns, setReturns] = useState(0);

  useEffect(() => {
    const { origin } = window.location;
    const stop = () => {
      if (gaId) Object.assign(window, { [`ga-disable-${gaId}`]: true });
      if (running.current) window.clarity?.('stop');
      running.current = false;
    };
    /**
     * The way out goes first: Clarity answers 'stop' with a last message that carries the address of that moment, which
     * after the back button is already the private one. It also wakes up by itself after a rest, deaf to an earlier 'stop'.
     */
    const close = () => {
      if (loaded()) lock();
      stop();
    };
    const stopUnlessAgreed = () => {
      if (!stillAgrees()) close();
    };
    /** The router writes the address it knows each time the page is refreshed, with the marks it came with. */
    const before = (address?: string | URL | null) => {
      if (!address) return address;
      if (!mayMeasure(String(address), origin)) close();
      return withoutClickIds(new URL(address, window.location.href).href);
    };
    const { pushState, replaceState } = window.history;
    window.history.pushState = function (state, unused, address) {
      return pushState.call(this, state, unused, before(address));
    };
    window.history.replaceState = function (state, unused, address) {
      return replaceState.call(this, state, unused, before(address));
    };
    const onBack = () => {
      if (!mayMeasure(window.location.href, origin)) close();
    };
    /** Clarity notes what is pressed before the click comes: not when it is a link to a page that is not measured, or a phone. */
    const onPress = (event: Event) => {
      if (isPrivate(event)) return close();
      const link = pressedLink(event);
      if (!link || !loaded()) return;
      const otherSite = link.to.protocol.startsWith('http') && link.to.origin !== origin;
      if (isToSend(link.element) || (!otherSite && !mayMeasure(link.to.href, origin))) event.stopPropagation();
    };
    /** A left or a right click on a link: Clarity would note where it goes. */
    const onClick = (event: MouseEvent) => {
      stopUnlessAgreed();
      if (isPrivate(event)) return close();
      const link = pressedLink(event);
      if (!link || !loaded()) return;
      const { element, to, leaves } = link;
      if (isToSend(element)) return event.stopPropagation();
      const web = to.protocol.startsWith('http');
      if (web && to.origin !== origin) {
        // Neither the other sites of the family nor a page about a medicine are sources.
        if (!running.current || event.type !== 'click' || element.closest('[data-family], [data-aside]')) return;
        window.gtag?.('event', 'source_open', { link_domain: to.hostname });
        window.clarity?.('event', 'source_open');
      } else if (!mayMeasure(to.href, origin)) {
        // The reader goes: nothing of theirs hears where. The reader stays: they go on, without hearing of this link.
        if (web && leaves) close();
        else event.stopPropagation();
      }
    };
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) setReturns((times) => times + 1);
    };
    const onSubmit = (event: SubmitEvent) => {
      if (event.submitter instanceof HTMLButtonElement && event.submitter.name === 'respuesta' && event.submitter.value === 'no') close();
      const form = event.target as HTMLFormElement;
      if (form.method !== 'get' || !loaded()) return;
      if (mayMeasure(searchAddress(form).href, origin)) return;
      // A search, like a link to a page that is not measured.
      close();
    };
    const store = (window as { cookieStore?: EventTarget }).cookieStore;
    store?.addEventListener('change', stopUnlessAgreed);
    // Where the browser has no cookieStore, and for a page the back button brings back.
    for (const name of ['pageshow', 'focus', 'visibilitychange']) window.addEventListener(name, stopUnlessAgreed, true);
    window.addEventListener('popstate', onBack, true);
    window.addEventListener(UNMEASURED, close);
    window.addEventListener('pageshow', onShow);
    for (const name of PRESSES) window.addEventListener(name, onPress, true);
    window.addEventListener('click', onClick, true);
    window.addEventListener('contextmenu', onClick, true);
    window.addEventListener('submit', onSubmit, true);
    return () => {
      stop();
      Object.assign(window.history, { pushState, replaceState });
      store?.removeEventListener('change', stopUnlessAgreed);
      for (const name of ['pageshow', 'focus', 'visibilitychange']) window.removeEventListener(name, stopUnlessAgreed, true);
      window.removeEventListener('popstate', onBack, true);
      window.removeEventListener(UNMEASURED, close);
      window.removeEventListener('pageshow', onShow);
      for (const name of PRESSES) window.removeEventListener(name, onPress, true);
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('contextmenu', onClick, true);
      window.removeEventListener('submit', onSubmit, true);
    };
  }, [gaId]);

  useEffect(() => {
    const { origin } = window.location;
    const href = withoutClickIds(window.location.href);
    if (locked() || !stillAgrees() || !mayMeasure(href, origin) || cameFromPrivate(document.referrer, origin)) return;
    // Clarity reads the address by itself. The state goes along: the router needs it for the back button.
    if (href !== window.location.href) window.history.replaceState(window.history.state, '', href);
    // The address stands in for the title: the document's own may still be that of the page before, which can be a search.
    const page = { page_location: href, page_title: path };
    if (gaId) {
      Object.assign(window, { [`ga-disable-${gaId}`]: false });
      startAnalytics(gaId, page);
    }
    if (clarityId && !running.current) startClarity(clarityId);
    running.current = true;
    window.gtag?.('set', page);
    window.gtag?.('event', 'page_view', page);
    if (path === '/boletin' && new URLSearchParams(query).get('estado') === 'pendiente') window.gtag?.('event', 'newsletter_signup');
  }, [gaId, clarityId, path, query, returns]);

  return null;
}

/** Hides the question on the pages that are not measured, also when the reader gets there without loading the site again. */
export const OnMeasuredPages = ({ children }: { children: ReactNode }) => {
  const address = `${usePathname()}?${useSearchParams()}`;
  return mayMeasure(address, 'https://trama.invalid') ? children : null;
};
