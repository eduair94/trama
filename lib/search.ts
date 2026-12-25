import { APPS } from '@/content/apps';
import { BENEFITS } from '@/content/benefits';
import { CONCERNS } from '@/content/concerns';
import * as families from '@/content/families';
import { GUIDE } from '@/content/guide';
import * as help from '@/content/help';
import { LAW_PARTS } from '@/content/law';
import { PROCESSES } from '@/content/processes';
import { SERVICES } from '@/content/services';
import { SITES } from '@/content/sites';
import { MEANINGS } from '@/content/treatments';
import * as visit from '@/content/visit';
import { NEEDS } from './apps';
import { AREAS, whereOf as whereGiven } from './benefits';
import { pathOf } from './concerns';
import { lone } from './filters';
import { PAGES, type PagePath } from './pages';
import { addressOf as psychiatristsAt, DEPARTMENT_PAGES, PSYCHIATRISTS } from './psychiatrists';
import { addressOf as servicesAt, FILTER_PAGES, KINDS, titleOf, whereOf, wordsIn } from './services';
import { findStories } from './stories';
import { plain } from './text';
import { alsoCalled, stem, wordsOf } from './words';

/* One search over the whole site. What is written by hand is read once into memory; the news have their own index. */

/** The parts of the answer. Between two that fit as well, this order. */
export const GROUPS = {
  temas: 'Temas de salud mental',
  servicios: 'Servicios',
  beneficios: 'Beneficios y trámites',
  paginas: 'Guías y páginas',
  psiquiatras: 'Psiquiatras',
  apps: 'Apps',
  seguimiento: 'Compromisos en seguimiento',
  noticias: 'Noticias',
} as const;
export type Group = keyof typeof GROUPS;
const ORDER = Object.keys(GROUPS) as Group[];

export interface Found {
  href: string;
  title: string;
  text?: string;
}
interface Entry extends Found {
  group: Group;
  /** Its title, its summary and everything else it says, ready to compare. */
  parts: [title: string, text: string, rest: string];
}

/** Every text inside a piece of content, without the addresses. */
const textsIn = (content: unknown): string[] =>
  typeof content === 'string'
    ? /^https?:/.test(content)
      ? []
      : [content]
    : content && typeof content === 'object'
      ? Object.values(content).flatMap(textsIn)
      : [];
/** Letters and numbers, with a space before each word: " centro diurno ". */
const comparable = (text: string) => ` ${plain(text).replace(/[^a-z0-9]+/g, ' ')} `;
const entry = (group: Group, href: string, title: string, text: string | undefined, rest = ''): Entry => ({
  group,
  href,
  title,
  text,
  parts: [comparable(title), comparable(text ?? ''), comparable(rest)],
});

/** What the pages with a fixed address say beyond their description. */
const INSIDE: Partial<Record<PagePath, unknown>> = {
  '/ayuda': [help.LINES, help.CARE_STEPS, help.COVERAGE, help.COMPANY, help.COMPLAINTS, help.YOUTH_CENTRES],
  '/guia': GUIDE,
  '/ley-de-salud-mental': LAW_PARTS,
  '/consulta': visit,
  '/familias': families,
  '/tratamientos': MEANINGS,
  '/recursos': SITES,
};

const build = (): Entry[] => [
  ...CONCERNS.map((concern) =>
    entry(
      'temas',
      pathOf(concern),
      concern.name,
      concern.summary,
      textsIn([concern.title, concern.signs, concern.start, concern.helps]).join(' '),
    ),
  ),
  ...FILTER_PAGES.map((filters) => {
    const kind = lone(filters.tipo);
    return entry(
      'servicios',
      servicesAt(filters),
      titleOf(filters),
      kind ? KINDS[kind].about : 'La lista entera, con cómo se entra y cuánto cuesta.',
    );
  }),
  ...SERVICES.map((service) =>
    entry(
      'servicios',
      `/servicios/${service.slug}`,
      service.name,
      `${service.summary} ${whereOf(service)}.`,
      `${wordsIn(service)} ${KINDS[service.kind].label}`,
    ),
  ),
  ...BENEFITS.map((benefit) =>
    entry(
      'beneficios',
      `/beneficios/${benefit.slug}`,
      benefit.name,
      `${benefit.summary} ${whereGiven(benefit)}.`,
      textsIn([AREAS[benefit.area], benefit.mental, benefit.gives, benefit.who, benefit.papers, benefit.steps]).join(' '),
    ),
  ),
  ...(Object.keys(PAGES) as PagePath[])
    .filter((path) => path !== '/' && path !== '/buscar')
    .map((path) => entry('paginas', path, PAGES[path].title, PAGES[path].description, textsIn(INSIDE[path]).join(' '))),
  ...DEPARTMENT_PAGES.map((depto) =>
    entry('psiquiatras', psychiatristsAt({ depto }), `Psiquiatras en ${depto}`, 'Dónde trabajan, en qué horarios y cuánto cuesta.'),
  ),
  ...PSYCHIATRISTS.map((person) => entry('psiquiatras', `/psiquiatras/${person.slug}`, person.name, undefined)),
  ...APPS.map((app) => entry('apps', `/apps#${app.slug}`, app.name, app.summary, app.needs.map((need) => NEEDS[need]).join(' '))),
  ...PROCESSES.map((process) =>
    entry(
      'seguimiento',
      `/seguimiento/${process.slug}`,
      process.title,
      process.summary,
      textsIn([process.searchTitle, process.plain, process.milestones.map(({ title, detail }) => [title, detail])]).join(' '),
    ),
  ),
];
let entries: Entry[] | undefined;

/** They are in almost every page, or say nothing about what is looked for. */
const EMPTY = new Set(
  'a al ante con cual cuales como cuando de del desde donde e el ella en es esta este hay la las le lo los me mi mis o para pero por que quien se si sin sobre soy su sus te tengo tu tus un una uruguay y ya yo'.split(
    ' ',
  ),
);
/** In the title, in the summary, in the rest. A word that only means nearly the same counts less than any of them. */
const WORTH = [8, 3, 1];
const ALMOST = 0.4;
/** Two or three letters are a whole word, or "toc" would find "tocar". Longer ones start one. */
const inside = (part: string, word: string) => part.includes(word.length > 3 ? ` ${word}` : ` ${word} `);
const worthOf = ({ parts }: Entry, word: string) => {
  const at = (option: string) => WORTH[parts.findIndex((part) => inside(part, option))] ?? 0;
  return Math.max(at(stem(word)), ...alsoCalled(word).map((option) => at(option) * ALMOST));
};

export interface Answer {
  /** The parts with something in them, the one that fits best first. */
  groups: { group: Group; found: Found[]; more?: { href: string; total: number } }[];
  total: number;
  /** Nothing has all the words: this is what has the most of them. */
  nearly: boolean;
}

const STORIES = 5;
export function searchSite(q: string): Answer {
  const typed = wordsOf(q);
  const telling = typed.filter((word) => !EMPTY.has(word));
  // Enough for any question; more words would only take time.
  const words = [...new Set(telling.length ? telling : typed)].slice(0, 8);
  if (!words.length) return { groups: [], total: 0, nearly: false };

  const scored = (entries ??= build()).flatMap((candidate) => {
    const worth = words.map((word) => worthOf(candidate, word));
    const has = worth.filter(Boolean).length;
    return has ? [{ candidate, has, worth: worth.reduce((sum, one) => sum + one, 0) }] : [];
  });
  const stories = findStories({ words: words.join(' '), size: STORIES });
  const nearly = !stories.total && !scored.some(({ has }) => has === words.length);
  const most = nearly ? Math.max(0, ...scored.map(({ has }) => has)) : words.length;
  const best = scored
    .filter(({ has }) => has === most)
    .sort((a, b) => b.worth - a.worth || a.candidate.title.localeCompare(b.candidate.title, 'es'));

  const groups = ORDER.flatMap((group) => {
    if (group === 'noticias')
      return stories.total
        ? [
            {
              group,
              // In a title it is worth as much as anywhere else; in the text of a story, as in any other text.
              worth: Math.max(
                ...stories.stories.map(
                  ({ title }) => (words.every((word) => inside(comparable(title), stem(word))) ? WORTH[0]! : 1) * words.length,
                ),
              ),
              found: stories.stories.map(({ slug, title, summary }) => ({ href: `/noticias/${slug}`, title, text: summary })),
              ...(stories.total > STORIES && {
                more: { href: `/noticias?${new URLSearchParams({ q: words.join(' ') })}`, total: stories.total },
              }),
            },
          ]
        : [];
    const own = best.filter(({ candidate }) => candidate.group === group);
    return own.length
      ? [{ group, worth: own[0]!.worth, found: own.map(({ candidate: { href, title, text } }) => ({ href, title, text })) }]
      : [];
  }).sort((a, b) => b.worth - a.worth);
  return {
    groups: groups.map(({ worth: _, ...rest }) => rest),
    total: best.length + stories.total,
    nearly: nearly && best.length > 0,
  };
}
