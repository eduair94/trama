import { articleBySlug, articleMovedTo } from './articles';
import { PROCESSES } from '@/content/processes';
import { benefitBySlug } from './benefits';
import { CONCERNS } from '@/content/concerns';
import { jobBySlug } from './jobs';
import { isEdition, issueOf } from './newsletter';
import { pageInfo } from './pages';
import { isPlace } from './practice';
import { PSYCHIATRISTS } from './psychiatrists';
import { isTheme, workBySlug } from './research';
import { serviceBySlug } from './services';
import { situationBySlug } from './situations';
import { movedTo, storyBySlug } from './stories';
import { synthesisById } from './syntheses';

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
  '/trabajo': jobBySlug,
  '/investigacion/temas': isTheme,
  '/investigacion/en-la-practica': isPlace,
  '/investigacion/que-se-sabe': synthesisById,
  '/investigacion/trabajos': workBySlug,
};
/** Steps of a form that live inside a list. */
const STEPS = ['/boletin/confirmar', '/boletin/baja', '/trabajo/confirmar', '/trabajo/baja'];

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

/** Pages for a person and not for search engines, so `lib/pages.ts` does not have them. The panels are not told. */
const PERSONAL = ['/cuenta'];
/** Longer than any address of the site: nobody mistypes that much, and the work stays small. */
const LONGEST = 200;
/**
 * The page somebody meant with an address that has none: a phone writes "/Ayuda", a chat adds the full stop of the
 * sentence, a hand writes the accent of a name. Only when that page exists.
 */
export function meantPath(path: string, search = new URLSearchParams()) {
  if (path.length > LONGEST) return undefined;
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
  // What is left has the letters of a real address: anything else could lead back to itself.
  if (meant === path || !/^[a-z0-9/-]+$/.test(meant)) return undefined;
  const list = meant.slice(0, meant.lastIndexOf('/'));
  const exists = pageInfo(meant) || PERSONAL.includes(meant) || (Object.hasOwn(HAS, list) && !isMissing(meant, search));
  return exists ? meant : undefined;
}
