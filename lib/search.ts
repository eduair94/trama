import { CHECKS, RULES } from '@/content/ai-checks';
import { AI_CONCLUSIONS } from '@/content/ai-conclusions';
import { PROPOSALS } from '@/content/ai-thesis';
import { USES } from '@/content/ai-uses';
import { SCHIZOPHRENIA_IDEAS, SIGNAL_FACTS } from '@/content/schizophrenia';
import { ALSO_NAMED } from '@/content/also-named';
import { APPS } from '@/content/apps';
import { BENEFITS } from '@/content/benefits';
import { TOOLS } from '@/content/accessibility';
import { CONCERNS } from '@/content/concerns';
import * as employment from '@/content/employment';
import * as families from '@/content/families';
import { GUIDE } from '@/content/guide';
import * as help from '@/content/help';
import { ADMISSION, CENTRES } from '@/content/inpatient';
import { LAW_PARTS } from '@/content/law';
import { ACTIONS, PLACES, placeKeys } from '@/content/practice';
import { PROCESSES } from '@/content/processes';
import * as access from '@/content/rehabilitation-access';
import { SERVICES } from '@/content/services';
import { SITES } from '@/content/sites';
import { SITUATIONS } from '@/content/situations';
import { SYNTHESES } from '@/content/syntheses';
import { MEDICINES } from '@/content/medicines';
import { NOVELTIES } from '@/content/novelties';
import { MEANINGS } from '@/content/treatments';
import * as visit from '@/content/visit';
import { NEEDS } from './apps';
import { allArticles, articlePath, articlesVersion, labelOf } from './articles';
import { AREAS, whereOf as whereGiven } from './benefits';
import { pathOf } from './concerns';
import { lone, withFilters, wordsFrom } from './filters';
import { JOB_KINDS, PROFESSIONS } from './jobs';
import { PAGES, type PagePath } from './pages';
import { placePath } from './practice';
import { addressOf as psychiatristsAt, DEPARTMENTS, PSYCHIATRISTS, TOWNS } from './psychiatrists';
import { addressOf as servicesAt, FILTER_PAGES, KINDS, sentenceOf, titleOf, wordsIn } from './services';
import { guidePath } from './situations';
import { bySound, nearest, oneAway, sameSound } from './spelling';
import { findStories } from './stories';
import { synthesisPath } from './syntheses';
import { clip, plain } from './text';
import { whoSeesThem } from './violence';
import {
  alsoCalled,
  CRISIS_WORDS,
  inDanger,
  isAboutAChild,
  isAboutAnElder,
  isAboutViolence,
  isCrisis,
  isEmpty,
  isOrdinary,
  namesGaslighting,
  saysTooMuch,
  stem,
  tellingOf,
} from './words';

/* One search over the whole site. What is written by hand is read once into memory; the news have their own index. */

/** The parts of the answer. Between two that fit as well, this order. */
export const GROUPS = {
  temas: 'Temas de salud mental',
  lecturas: 'Para leer',
  servicios: 'Servicios',
  beneficios: 'Beneficios y trámites',
  paginas: 'Guías y páginas',
  psiquiatras: 'Psiquiatras',
  apps: 'Apps',
  seguimiento: 'Compromisos en seguimiento',
  noticias: 'Noticias',
  /** Only for whoever may be in danger: who helps stays together, and the other pages with those words come last. */
  otras: 'Otras páginas con esas palabras',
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
/** The other names of the index from A to Z are as good as its title. */
const otherNames = new Map<string, string[]>();
for (const [address, names] of Object.entries(ALSO_NAMED)) {
  const href = address.replace(/#.*/, '');
  otherNames.set(href, [...(otherNames.get(href) ?? []), ...names]);
}
const namesOf = (href: string) => otherNames.get(href) ?? [];
/** `also`: another title of the same page, such as the one that search engines show. */
const entry = (group: Group, href: string, title: string, text: string | undefined, rest = '', also = ''): Entry => ({
  group,
  href,
  title,
  text,
  parts: [comparable([title, also, ...namesOf(href)].join(' ')), comparable(text ?? ''), comparable(rest)],
});

/** What the pages with a fixed address say beyond their description. */
const INSIDE: Partial<Record<PagePath, unknown>> = {
  '/ayuda': [help.THE_CALL, help.LINES, help.CARE_STEPS, help.COVERAGE, help.COMPANY, help.COMPLAINTS, help.YOUTH_CENTRES],
  '/guia': GUIDE,
  '/ley-de-salud-mental': LAW_PARTS,
  '/consulta': visit,
  '/familias': families,
  '/tratamientos': MEANINGS,
  '/tratamientos/medicamentos': [MEDICINES.map(({ name }) => name), 'psicofarmacos remedios pastillas registro formulario mas recetados'],
  '/profesionales/novedades': [NOVELTIES.map(({ title, what }) => [title, what]), 'tratamientos nuevos tecnologia actualizacion'],
  '/recursos': SITES,
  '/accesibilidad': TOOLS,
  '/rehabilitacion': [access.CHEAPER, access.DENIED, 'precio barato beca becas arancel convenio'],
  '/trabajar-con-un-trastorno': [employment, 'empleo laburo portal bolsa de trabajo inclusion laboral discapacidad psicosocial'],
  '/trabajo': [PROFESSIONS, JOB_KINDS, 'empleo laburo llamado concurso vacante suplencia cargo puesto oferta laboral bolsa de trabajo'],
  '/internacion': [ADMISSION, CENTRES.map(({ agreements }) => agreements.map(({ provider }) => provider)), 'convenio mutualista costo'],
  '/investigacion/ia': [
    'inteligencia artificial ia vision por computadora vision aumentada realidad aumentada realidad virtual chatbot camaras',
  ],
  '/investigacion/ia/usos': USES.map(({ title, short }) => [title, short]),
  '/investigacion/ia/antes-de-usar': [CHECKS.map(({ ask }) => ask), RULES.map(({ name }) => name), 'comprar software proveedor evaluacion'],
  '/investigacion/ia/resultado-positivo': [
    'sensibilidad especificidad falso positivo falsa alarma valor predictivo tamizaje screening test',
  ],
  '/investigacion/ia/tesis': [
    PROPOSALS.map(({ title }) => title),
    'bibliografia zotero tesis monografia maestria doctorado metodologia comite de etica',
  ],
  '/investigacion/ia/esquizofrenia': [
    SCHIZOPHRENIA_IDEAS.map(({ title }) => title),
    Object.values(SIGNAL_FACTS).map(({ measures }) => measures),
    'esquizofrenia psicosis camara camaras video grabaciones deteccion temprana vision por computadora reconocimiento facial voz habla tesis',
  ],
  '/investigacion/ia/esquizofrenia/estudios': [
    'esquizofrenia psicosis camara video voz habla inteligencia artificial schizophrenia detection machine learning eye tracking speech',
  ],
  '/investigacion/ia/conclusiones': AI_CONCLUSIONS.map(({ title }) => title),
};

const build = (): Entry[] => [
  ...SYNTHESES.map((synthesis) =>
    entry(
      'paginas',
      synthesisPath(synthesis),
      synthesis.title,
      clip(synthesis.so.join(' '), 165),
      [...synthesis.shows.map(({ text }) => text), ...synthesis.so, synthesis.use].join(' '),
    ),
  ),
  ...placeKeys.map((place) =>
    entry(
      'paginas',
      placePath(place),
      PLACES[place].title,
      PLACES[place].search.description,
      ACTIONS[place].flatMap(({ title, steps }) => [title, ...steps]).join(' '),
    ),
  ),
  ...SITUATIONS.map((situation) =>
    entry(
      'temas',
      guidePath(situation),
      situation.name,
      situation.summary,
      // What it is for and its steps. The reasons speak of many other things, and would hide the page of each.
      Object.values(situation.sides)
        .flatMap(({ title, heading, lead, moments }) => [
          title,
          heading,
          lead,
          ...moments.flatMap(({ tips }) => tips.map((tip) => tip.title)),
        ])
        .join(' '),
    ),
  ),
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
      sentenceOf(service),
      `${wordsIn(service)} ${KINDS[service.kind].label}`,
      service.searchTitle,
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
    .filter((path) => !['/', '/buscar', '/asistente'].includes(path))
    .map((path) => entry('paginas', path, PAGES[path].title, PAGES[path].description, textsIn(INSIDE[path]).join(' '))),
  ...[
    ...DEPARTMENTS.map((depto) => ({ place: depto, href: psychiatristsAt({ depto }) })),
    ...TOWNS.map((town) => ({ place: town, href: psychiatristsAt({ q: town }) })),
  ].map(({ place, href }) => entry('psiquiatras', href, `Psiquiatras en ${place}`, 'Dónde trabajan, en qué horarios y cuánto cuesta.')),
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
/** The pages of /temas come while the site runs: they are read again when one changes. */
let articles: { version: string; entries: Entry[]; medicines: Set<string> } | undefined;
function articleEntries() {
  const version = articlesVersion();
  if (articles?.version !== version) {
    const list = allArticles();
    articles = {
      version,
      medicines: new Set(list.filter(({ category }) => category === 'medicacion').map(({ slug }) => articlePath(slug))),
      entries: list.map((article) =>
        entry(
          'lecturas',
          articlePath(article.slug),
          article.heading,
          article.description,
          textsIn([article.searches, article.title, labelOf(article.category), article.summary, article.sections]).join(' '),
        ),
      ),
    };
  }
  return articles;
}
// Short words match whole tokens. Longer words need at least the first four letters, even for a synonym.
const prefix = (word: string) => word.slice(0, 4);
function indexOf(list: Entry[]) {
  const prefixes = new Map<string, Entry[]>();
  const order = new Map(list.map((one, at) => [one, at]));
  for (const one of list) {
    const keys = new Set(one.parts.join(' ').split(' ').filter(Boolean).map(prefix));
    for (const key of keys) {
      const matches = prefixes.get(key) ?? [];
      matches.push(one);
      prefixes.set(key, matches);
    }
  }
  return { list, prefixes, order, pages: Map.groupBy(list, (one) => one.href) };
}
let catalog: { version: string; index: ReturnType<typeof indexOf> } | undefined;
function current() {
  const { version, entries: latest } = articleEntries();
  if (catalog?.version !== version) catalog = { version, index: indexOf([...(entries ??= build()), ...latest]) };
  return catalog.index;
}
/** Keep the original order for ties. The score still checks the whole word or phrase in each part. */
function candidates(words: string[]) {
  const { prefixes, order } = current();
  const matches = new Set<Entry>();
  for (const word of words)
    for (const option of [stem(word), ...alsoCalled(word)])
      for (const one of prefixes.get(prefix(option.split(' ', 1)[0]!)) ?? []) matches.add(one);
  return [...matches].sort((a, b) => order.get(a)! - order.get(b)!);
}
const pagesAt = (hrefs: string[]) => {
  const { pages } = current();
  return hrefs.flatMap((href) => pages.get(href) ?? []);
};
/** What the site calls one of its pages. */
export const titleOfPage = (href: string) => current().pages.get(href)?.[0]?.title;
const shown = ({ href, title, text }: Entry): Found => ({ href, title, text });

/** In the title, in the summary, in the rest. A word that only means nearly the same counts less than any of them. */
const WORTH = [8, 3, 1];
const ALMOST = 0.4;
/** Two or three letters are a whole word, or "toc" would find "tocar". Longer ones start one. */
const inside = (part: string, word: string) => part.includes(word.length > 3 ? ` ${word}` : ` ${word} `);
const worthOf = ({ parts }: Entry, word: string) => {
  const at = (option: string) => WORTH[parts.findIndex((part) => inside(part, option))] ?? 0;
  return Math.max(at(stem(word)), ...alsoCalled(word).map((option) => at(option) * ALMOST));
};

interface Part {
  group: Group;
  found: Found[];
  /** Where the rest is, when it does not come here. */
  more?: { href: string; total: number; unseen: number };
}
/**
 * How much of its name was typed, from 0 to 1: with every word in two titles, the one that says nothing else goes first.
 * The address counts as a name: it is shorter than a title made for search engines.
 */
const named = ({ href, title }: Entry, stems: string[]) =>
  Math.max(
    ...[title, href.slice(href.lastIndexOf('/'))].map((name) => {
      const parts = comparable(name)
        .split(' ')
        .filter((part) => part && !isEmpty(part));
      return parts.filter((part) => stems.some((word) => inside(` ${part} `, word))).length / Math.max(1, parts.length);
    }),
  );

export interface Answer {
  /** The parts with something in them, the one that fits best first. */
  groups: Part[];
  total: number;
  /** Nothing has all the words: this is what has the most of them. */
  nearly: boolean;
  /** Nothing has a word as it was typed: this is the search that was answered. */
  instead?: string;
}

const STORIES = 5;
/** A link to a filtered list must open the same results that we count here. */
export const listWords = (words: string[]) => wordsFrom(words.join(' '))?.trimEnd() ?? '';
/** The news that have every word. In a title they are worth the same as in any other title. */
function newsWith(words: string[]) {
  const query = words.join(' ');
  const { stories, total } = findStories({ words: query, size: STORIES });
  const inTitle = stories.some(({ title }) => words.every((word) => inside(comparable(title), stem(word))));
  const part: Part = {
    group: 'noticias',
    found: stories.map(({ slug, title, summary }) => ({ href: `/noticias/${slug}`, title, text: summary })),
  };
  if (total > STORIES) {
    // The list accepts fewer characters. Count its results without dropping words from the original search.
    const q = listWords(words);
    const linked = q === query ? total : findStories({ words: q, size: 1 }).total;
    part.more = { href: withFilters('/noticias', { q }), total: linked, unseen: total - stories.length };
  }
  return { part, total, worth: words.length * WORTH[inTitle ? 0 : 2]! };
}

/** Who helps now goes before who helps later, such as the groups for whoever lost somebody. */
const HELP_WORDS = ['suicidio', 'prevencion', 'crisis'];
/** What to know now, before whatever says those words more times: a guide for another crisis, or for the days after. */
const KNOW_FIRST = ['/trastornos/autolesiones', guidePath({ slug: 'ideas-de-morir' })];
/** Whoever writes these words may have to give first aid. */
const TAKEN = /sobredosis|pastilla|medicament|remedios|envenen|intoxic|consum|droga|alcohol/;
/** For somebody who may be in danger: where to call, who sees people, what to know. */
function whoHelps(q: string): Part[] {
  const worth = (one: Entry) => HELP_WORDS.reduce((sum, word) => sum + worthOf(one, word), 0);
  const about = candidates([HELP_WORDS[0]!]).filter((one) => worthOf(one, HELP_WORDS[0]!) > 0);
  const best = (group: Group) => about.filter((one) => one.group === group).sort((a, b) => worth(b) - worth(a));
  return [
    { group: 'paginas' as const, found: pagesAt(['/ayuda']) },
    { group: 'servicios' as const, found: best('servicios') },
    {
      group: 'temas' as const,
      found: [
        ...new Set([
          ...pagesAt(TAKEN.test(plain(q)) || saysTooMuch(q) ? [...KNOW_FIRST, guidePath({ slug: 'consumio-de-mas' })] : KNOW_FIRST),
          ...best('temas'),
        ]),
      ],
    },
  ].flatMap(({ group, found }) => (found.length ? [{ group, found: found.map(shown) }] : []));
}

const NOT_NOW = /^\/(datos|noticias|seguimiento|investigacion|boletin|psiquiatras|trabajo|tratamientos|profesionales\/novedades)\b/;
/**
 * What somebody in danger does not get: figures, news, commitments, a person by name, or a page about a medicine. What to
 * do after taking too much is a guide of its own.
 */
export const isNotNow = (href: string) =>
  NOT_NOW.test(href) || (href.startsWith('/temas/') && articleEntries().medicines.has(href.split('#')[0]!));

/** Words as they are written, by how they are compared. Of two ways to write one, the first. */
type Words = ReturnType<typeof written>;
function written(words: Iterable<string>) {
  const known = new Map<string, string>();
  for (const word of words) if (!known.has(plain(word))) known.set(plain(word), word);
  return { known, sounds: bySound(known.keys()) };
}
const CRISIS = written(CRISIS_WORDS);
/** The words of the titles: those of the subjects, the most used before, and apart the names of people. */
let vocabulary: { version: string; subjects: Words; people: Words } | undefined;
function knownWords() {
  const version = articlesVersion();
  if (vocabulary?.version !== version) {
    const times = new Map<string, number>();
    const people = new Set<string>();
    for (const { group, href, title } of current().list)
      for (const word of [title, ...namesOf(href)]
        .join(' ')
        .toLowerCase()
        .match(/[\p{L}\p{N}]+/gu) ?? []) {
        if (plain(word).length < 4 || isEmpty(plain(word))) continue;
        if (group === 'psiquiatras') people.add(word);
        else times.set(word, (times.get(word) ?? 0) + 1);
      }
    const subjects = [...times].sort(([, a], [, b]) => b - a).map(([word]) => word);
    vocabulary = { version, subjects: written(subjects), people: written(people) };
  }
  return vocabulary;
}
/**
 * The word that was meant. A crisis goes before whatever is as close: "sucidio" is one letter from "suicidio" and from
 * "subsidio". Nobody who types an ordinary word is sent to a person by name, unless it sounds the same.
 */
function meant(word: string) {
  if (isOrdinary(word)) return undefined;
  const { subjects, people } = knownWords();
  const from = ({ known, sounds }: Words, find: typeof sameSound) => {
    const found = find(word, sounds);
    return found && known.get(found);
  };
  const crisis = () => {
    const found = oneAway(word, [...CRISIS.known.keys()]);
    return found && CRISIS.known.get(found);
  };
  return from(CRISIS, sameSound) ?? from(subjects, sameSound) ?? crisis() ?? from(subjects, nearest) ?? from(people, sameSound);
}
/** What was typed, with the words that nothing has changed for the ones that were meant. Nothing when there are none. */
function mended(q: string) {
  const mends = new Map<string, string>();
  for (const word of tellingOf(q)) {
    if (candidates([word]).some((candidate) => worthOf(candidate, word)) || findStories({ words: word, size: 1 }).total) continue;
    const right = meant(word);
    if (right) mends.set(word, right);
  }
  return mends.size ? q.replace(/[\p{L}\p{N}]+/gu, (typed) => mends.get(plain(typed)) ?? typed) : undefined;
}

export function searchSite(q: string): Answer {
  const answer = asTypedOrMeant(q);
  return withWhoSeesThem(answer.instead ?? q, answer);
}
function asTypedOrMeant(q: string): Answer {
  const typed = answerTo(q);
  // Whoever may be in danger gets who can help, whatever the spelling.
  if (inDanger(q) || (typed.total && !typed.nearly)) return typed;
  const instead = mended(q);
  const better = instead ? answerTo(instead) : undefined;
  return better?.total && (!better.nearly || !typed.total || isCrisis(instead) || isAboutViolence(instead))
    ? { ...better, instead }
    : typed;
}

/** What to know when a partner hurts without a blow. */
const NOT_ONLY_BLOWS = articlePath('gaslighting-que-es');
/** Two answers as one, a page once: the parts of the first go first, and so does what they have. */
function joined(before: Part[], after: Part[]): Part[] {
  const seen = new Set<string>();
  const together = new Map<Group, Part>();
  for (const { group, found, more } of [...before, ...after]) {
    const added = found.filter(({ href }) => !seen.has(href) && seen.add(href));
    const part = together.get(group) ?? { group, found: [] };
    together.set(group, { ...part, ...(more && { more }), found: [...part.found, ...added] });
  }
  return [...together.values()].filter(({ found }) => found.length);
}
/**
 * Whoever is hurt by somebody, or asks about it: who sees them goes before what has the words, which speaks of anger or of
 * pregnancy. In a crisis, who helps now keeps its place and this comes after.
 */
function withWhoSeesThem(q: string, answer: Answer): Answer {
  if (!isAboutViolence(q)) return answer;
  const pages = (hrefs: string[]) => pagesAt(hrefs).map(shown);
  const whose = isAboutAChild(q) ? 'child' : isAboutAnElder(q) ? 'elder' : undefined;
  const seen: Part = { group: 'servicios', found: pages(whoSeesThem(whose).map(({ slug }) => `/servicios/${slug}`)) };
  const known: Part = { group: 'lecturas', found: pages([NOT_ONLY_BLOWS]) };
  const forThem: Part[] = [...(namesGaslighting(q) ? [known, seen] : [seen, known]), { group: 'paginas', found: pages(['/ayuda']) }];
  const groups = isCrisis(q) ? joined(answer.groups, forThem) : joined(forThem, answer.groups);
  const count = (parts: Part[]) => parts.reduce((sum, { found }) => sum + found.length, 0);
  return { ...answer, groups, total: answer.total + count(groups) - count(answer.groups), nearly: false };
}

function answerTo(q: string): Answer {
  const { groups, total, nearly } = searchWords(q);
  if (!isCrisis(q)) return { groups, total, nearly };
  // Who helps, and after it what the site says with those words: they may be about a panic attack, or a pension.
  const danger = inDanger(q);
  const help = whoHelps(q);
  // About suicide as a subject, next to the page with the numbers to call comes the one with the figures: it goes later.
  if (!danger) help.push(help.shift()!);
  const first = new Set(help.flatMap(({ found }) => found.map(({ href }) => href)));
  const others = groups
    .map((part) => ({
      ...part,
      group: danger && part.group === 'paginas' ? ('otras' as const) : part.group,
      found: part.found.filter(({ href }) => !first.has(href) && !(danger && isNotNow(href))),
    }))
    .filter(({ found }) => found.length)
    .sort((a, b) => Number(a.group === 'otras') - Number(b.group === 'otras'));
  const together = [
    ...help.map((part) => ({ ...part, found: [...part.found, ...(others.find(({ group }) => group === part.group)?.found ?? [])] })),
    ...others.filter(({ group }) => !help.some((part) => part.group === group)),
  ];
  // The news left for their own page count too.
  const unseen = together.reduce((sum, { more }) => sum + (more?.unseen ?? 0), 0);
  return { groups: together, total: together.reduce((sum, { found }) => sum + found.length, unseen), nearly: nearly && !danger };
}

/**
 * Written for whoever does research, with the name of a disorder in every line. Who looks for that name may be ill, or have
 * somebody ill at home: unless they say that they want studies, what helps goes first, and "me vigilan con cámaras" is not
 * a question about a thesis. Who asks for artificial intelligence without naming the disorder gets the page about all of it.
 */
const FOR_RESEARCH = ['/investigacion/ia/esquizofrenia', '/investigacion/ia/esquizofrenia/estudios'];
const WANTS_STUDIES =
  /\b(?:tesis|estudios?|investiga\w*|inteligencia artificial|ia|ai|machine|datasets?|papers?|schizophrenia|bibliografia)\b|\bdetec\w* .*\b(?:camaras?|videos?|voz)\b/;
const NAMED_THERE = /\b(?:e[sz]qui[sz]o|psico(?:sis|tic)|schizo|psychosis)/;
export const isForLater = (href: string, q: string) =>
  FOR_RESEARCH.includes(href) && !(WANTS_STUDIES.test(plain(q)) && NAMED_THERE.test(plain(q)));

function searchWords(q: string): Answer {
  const words = tellingOf(q);
  if (!words.length) return { groups: [], total: 0, nearly: false };

  const scoreOf = (candidate: Entry) => {
    const worth = words.map((word) => worthOf(candidate, word));
    const has = worth.filter(Boolean).length;
    return { ...candidate, has, worth: worth.reduce((sum, one) => sum + one, 0) };
  };
  const possible = candidates(words);
  const scored = possible.filter(({ href }) => !isForLater(href, q)).map(scoreOf);
  const news = newsWith(words);
  const most = Math.max(0, ...scored.map(({ has }) => has));
  const nearly = !news.total && most > 0 && most < words.length;
  const stems = words.map(stem);
  const best = scored
    .filter(({ has }) => has > 0 && has === (nearly ? most : words.length))
    .map((one) => ({ ...one, worth: one.worth + WORTH[0]! * named(one, stems) }))
    .sort((a, b) => b.worth - a.worth || a.title.localeCompare(b.title, 'es'));

  const parts = ORDER.flatMap((group): { part: Part; worth: number }[] => {
    if (group === 'noticias') return news.total ? [news] : [];
    const own = best.filter((one) => one.group === group);
    return own.length ? [{ worth: own[0]!.worth, part: { group, found: own.map(shown) } }] : [];
  });
  const later = possible.filter(({ href }) => isForLater(href, q)).filter((candidate) => scoreOf(candidate).has === words.length);
  const groups = parts.sort((a, b) => b.worth - a.worth).map(({ part }) => part);
  return {
    groups: later.length ? joined(groups, [{ group: 'paginas', found: later.map(shown) }]) : groups,
    total: best.length + later.length + news.total,
    nearly,
  };
}
