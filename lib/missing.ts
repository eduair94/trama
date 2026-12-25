import { PROCESSES } from '@/content/processes';
import { benefitBySlug } from './benefits';
import { CONCERNS } from '@/content/concerns';
import { EDITIONS, issueOf, type Edition } from './newsletter';
import { pageInfo } from './pages';
import { PSYCHIATRISTS } from './psychiatrists';
import { isTheme } from './research';
import { serviceBySlug } from './services';
import { movedTo, storyBySlug } from './stories';

/** What each list of pages has, by the last part of the address. */
export const HAS: Record<string, (slug: string) => unknown> = {
  '/noticias': (slug) => storyBySlug(slug) ?? movedTo(slug),
  '/seguimiento': (slug) => PROCESSES.some((process) => process.slug === slug),
  '/psiquiatras': (slug) => PSYCHIATRISTS.some((person) => person.slug === slug),
  '/servicios': serviceBySlug,
  '/adicciones': (slug) => CONCERNS.some((concern) => concern.section === 'adicciones' && concern.slug === slug),
  '/trastornos': (slug) => CONCERNS.some((concern) => concern.section === 'trastornos' && concern.slug === slug),
  '/beneficios': benefitBySlug,
  '/boletin': (day) => (Object.keys(EDITIONS) as Edition[]).some((edition) => issueOf(day, edition)),
  '/investigacion/temas': isTheme,
};
/** Steps of a form that live inside a list. */
const STEPS = ['/boletin/confirmar', '/boletin/baja'];

/**
 * Whether an address of one of those lists leads nowhere: a withdrawn story, a mistyped link. `proxy.ts` asks before the
 * page is made, because `notFound()` inside a page sends an empty document that only JavaScript fills: without it the
 * reader saw a blank page, with no way to the help lines.
 */
export function isMissing(path: string) {
  const cut = path.lastIndexOf('/');
  const list = path.slice(0, cut);
  if (!Object.hasOwn(HAS, list) || pageInfo(path) || STEPS.includes(path)) return false;
  try {
    return !HAS[list]!(decodeURIComponent(path.slice(cut + 1)));
  } catch (error) {
    // An address that cannot be decoded is of no page. Any other failure is for the page to tell.
    return error instanceof URIError;
  }
}
