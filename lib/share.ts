import { withoutClickIds } from './measurement';

/** Steps of a form, somebody's account and the panels. Their address can carry a key, so nobody is offered to send it. */
export const PRIVATE_PAGES = [
  '/admin',
  '/revision',
  '/cuenta',
  '/boletin/confirmar',
  '/boletin/baja',
  '/trabajo/confirmar',
  '/trabajo/baja',
] as const;
export const isPrivate = (path: string) => PRIVATE_PAGES.some((page) => path === page || path.startsWith(`${page}/`));

/** What a page says once, after a form, and where the reader came from: neither is part of what they send. */
const ONLY_HERE = /^(?:estado|sobre|utm_\w+)$/;
/** The address to send to somebody: the same page with what was chosen in it. */
export function addressToShare(here: string) {
  const url = new URL(withoutClickIds(here));
  for (const name of [...url.searchParams.keys()]) if (ONLY_HERE.test(name)) url.searchParams.delete(name);
  url.hash = '';
  return url.href;
}

/** Where a link can be sent. Plain addresses: no company hears of the page until the reader chooses to send it there. */
export const waysToSend = (title: string, address: string) => ({
  whatsapp: `https://wa.me/?text=${encodeURIComponent(`${title}\n${address}`)}`,
  mail: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n${address}`)}`,
});
