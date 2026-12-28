import { articleBySlug, articleMovedTo } from './articles';
import { PROCESSES } from '@/content/processes';
import { benefitBySlug } from './benefits';
import { CONCERNS } from '@/content/concerns';
import { isEdition, issueOf } from './newsletter';
import { pageInfo } from './pages';
import { PSYCHIATRISTS } from './psychiatrists';
import { isTheme } from './research';
import { serviceBySlug } from './services';
import { situationBySlug } from './situations';
import { movedTo, storyBySlug } from './stories';

/** What each list of pages has, by the last part of the address and what follows its "?". */
export const HAS: Record<string, (slug: string, search: URLSearchParams) => unknown> = {
  '/noticias': (slug) => storyBySlug(slug) ?? movedTo(slug),
  '/seguimiento': (slug) => PROCESSES.some((process) => process.slug === slug),
  '/psiquiatras': (slug) => PSYCHIATRISTS.some((person) => person.slug === slug),
  '/servicios': serviceBySlug,
  '/adicciones': (slug) => CONCERNS.some((concern) => concern.section === 'adicciones' && concern.slug === slug),
  '/trastornos': (slug) => CONCERNS.some((concern) => concern.section === 'trastornos' && concern.slug === slug),
  '/que-hacer': situationBySlug,
  '/temas': (slug) => articleBySlug(slug) ?? articleMovedTo(slug),
  '/beneficios': benefitBySlug,
  '/boletin': (day, search) => {
    const edition = search.get('edicion');
    return issueOf(day, isEdition(edition) ? edition : 'general');
  },
  '/investigacion/temas': isTheme,
};
/** Steps of a form that live inside a list. */
const STEPS = ['/boletin/confirmar', '/boletin/baja'];

/**
 * Whether an address of one of those lists leads nowhere: a withdrawn story, a mistyped link. `proxy.ts` asks before the
 * page is made, because `notFound()` inside a page sends an empty document that only JavaScript fills: without it the
 * reader saw a blank page, with no way to the help lines.
 */
export function isMissing(path: string, search = new URLSearchParams()) {
  const cut = path.lastIndexOf('/');
  const list = path.slice(0, cut);
  if (!Object.hasOwn(HAS, list) || pageInfo(path) || STEPS.includes(path)) return false;
  try {
    return !HAS[list]!(decodeURIComponent(path.slice(cut + 1)), search);
  } catch (error) {
    // An address that cannot be decoded is of no page. Any other failure is for the page to tell.
    return error instanceof URIError;
  }
}

/**
 * The page somebody meant with an address that has none: a phone writes "/Ayuda", a chat adds the full stop of the
 * sentence, a hand writes the accent of a name. Only when that page exists.
 */
export function meantPath(path: string, search = new URLSearchParams()) {
  let written: string;
  try {
    written = decodeURIComponent(path);
  } catch {
    return undefined;
  }
  const meant = written
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/(?:\.html?)?[\s.,;:!?)\]}>"'*_…»”’]*$/u, '');
  if (meant === path) return undefined;
  const list = meant.slice(0, meant.lastIndexOf('/'));
  return pageInfo(meant) || (Object.hasOwn(HAS, list) && !isMissing(meant, search)) ? meant : undefined;
}
