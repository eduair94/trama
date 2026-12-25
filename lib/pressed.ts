/** What a click is about to open: also the links of a drawing, whose `href`, `target` and `protocol` are not those of a page link. */
export function pressedLink(event: Event) {
  const element = event.target instanceof Element ? event.target.closest('a[href]') : null;
  const to = element && URL.parse(element.getAttribute('href')!, window.location.href);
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
