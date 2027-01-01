import { withoutClickIds } from './measurement';

/** `URL.parse` is not in the browsers of a few years ago, and here an error would silence every link. */
const addressOf = (href: string) => {
  try {
    return new URL(href, window.location.href);
  } catch {
    return undefined;
  }
};

/**
 * A page whatever the place in it. A space can be written "+" or "%20", and it is the same page; so it is without the marks
 * of other sites, which leave the address after it is drawn (`components/measurement.tsx`).
 */
export const pageOf = ({ href }: URL | Location) => {
  const { pathname, search } = new URL(withoutClickIds(href));
  return `${pathname}?${new URLSearchParams(search)}`;
};

/** What a click is about to open: also the links of a drawing, whose `href`, `target` and `protocol` are not those of a page link. */
export function pressedLink(event: Event) {
  const element = event.target instanceof Element ? event.target.closest('a[href]') : null;
  const to = element && addressOf(element.getAttribute('href')!);
  if (!element || !to) return undefined;
  const { button, ctrlKey, metaKey, shiftKey, altKey } = event as MouseEvent;
  const here = event.type === 'click' && !button && !ctrlKey && !metaKey && !shiftKey && !altKey;
  return { element, to, leaves: here && !element.hasAttribute('download') && !element.getAttribute('target') };
}

/** The address that a search form is about to open. */
export function searchAddress(form: HTMLFormElement) {
  const asked = [...new FormData(form)].flatMap(([name, value]) => (typeof value === 'string' ? [[name, value]] : []));
  const to = new URL(form.action);
  to.search = String(new URLSearchParams(asked));
  return to;
}
