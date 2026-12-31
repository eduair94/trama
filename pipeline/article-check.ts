import { SERVICES } from '@/content/services';
import { figures, harmInStory, knownFigures } from '@/lib/careful';
import { articleShape, type Article, type Block } from '@/lib/articles';
import { DEPARTMENTS_MAP } from '@/content/departments';
import { addDays, today } from '@/lib/dates';
import { HAS, isMissing } from '@/lib/missing';
import { pageInfo } from '@/lib/pages';
import { plain } from '@/lib/text';

/*
 * What a page of /temas has to pass before anybody reads it. The same rules run where it is written, in GitHub and on the
 * server that loads it. What needs the network, that each quote is in its page, is in `quotesNotIn`.
 */

const MIN_WORDS = 400;
const MAX_WORDS = 3500;
/** Blocks that say something of their own better than a paragraph would. A page without one is only text. */
const AIDS: Block['type'][] = [
  'steps',
  'checklist',
  'compare',
  'paths',
  'timeline',
  'facts',
  'table',
  'bars',
  'lines',
  'share',
  'map',
  'image',
];
/** What the site already checked somewhere else needs no source here. */
const OURS: Block['type'][] = ['help', 'emergency', 'services', 'links', 'image'];

/** Every text of a piece of a page that a reader sees, as it was written. */
function textsOf(piece: unknown, key = ''): string[] {
  if (typeof piece === 'string') return ['type', 'href', 'source', 'file', 'id', 'unit'].includes(key) ? [] : [piece];
  if (Array.isArray(piece)) return piece.flatMap((one) => textsOf(one, key));
  if (piece && typeof piece === 'object')
    return Object.entries(piece).flatMap(([name, value]) => [...(key === 'values' ? [name] : []), ...textsOf(value, name)]);
  return [];
}
const numbersOf = (piece: unknown, key = ''): number[] => {
  if (typeof piece === 'number') return key === 'digits' ? [] : [piece];
  if (piece && typeof piece === 'object')
    return Object.entries(piece).flatMap(([name, value]) => numbersOf(value, Array.isArray(piece) ? key : name));
  return [];
};

const MARK = /\[\^([a-z0-9-]+)\]/g;
const LINK = /\[[^\]]+\]\(([^)\s]+)\)/g;
/** The words of a text, without what gives them their form. */
export const bare = (text: string) =>
  text
    .replace(MARK, '')
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
    .replaceAll('**', '');

const linksOf = (piece: unknown): string[] => {
  if (typeof piece === 'string') return [...piece.matchAll(LINK)].map((match) => match[1]!);
  if (piece && typeof piece === 'object')
    return Object.entries(piece).flatMap(([name, value]) => (name === 'href' ? [value as string] : linksOf(value)));
  return [];
};

/** What a page of the site is known by; `siblings` are the articles that come together with this one. */
function leadsSomewhere(href: string, siblings: ReadonlySet<string>) {
  const here = 'https://example.org';
  // `//other.site` and `/\other.site` start like ours and are not.
  if (!URL.canParse(href, here)) return false;
  const { origin, pathname, searchParams } = new URL(href, here);
  if (origin !== here) return false;
  const list = pathname.slice(0, pathname.lastIndexOf('/'));
  // Not what the database has: one of those may be leaving right now.
  if (list === '/temas') return siblings.has(pathname.slice('/temas/'.length));
  if (pageInfo(pathname)) return true;
  return Object.hasOwn(HAS, list) && !isMissing(pathname, searchParams);
}

const DOSE = /\b\d+(?:[.,]\d+)? ?(?:mg|mcg|ug|ml|miligramos?|microgramos?|gotas|comprimidos?|pastillas?)\b/;
/** What a figure of a chart or a column of a table can be measured in. */
const DOSE_UNIT = /\b(?:mg|mcg|ug|ml|miligramos?|microgramos?|gotas)\b/;
const PIECES = /\b(?:comprimidos?|pastillas?)\b/;
/** Said to a reader, it is a diagnosis or an order that only a professional can give. */
const PRESCRIBES =
  /\b(?:deja|suspende|baja|subi|aumenta|cambia) (?:de tomar |la dosis|la medicacion|el antidepresivo|las pastillas)|\btenes (?:depresion|ansiedad|tdah|autismo|un trastorno)\b/;
const NOT_OUR_STYLE = /[—–!¡]/;

/** Every page is compared with all the others, and there will be hundreds. */
const seen = new Map<string, string>();
function plainOnce(text: string) {
  const known = seen.get(text) ?? plain(text);
  seen.set(text, known);
  return known;
}

export interface Around {
  slugs: ReadonlySet<string>;
  images: ReadonlySet<string>;
  others: Pick<Article, 'slug' | 'title' | 'searches' | 'formerly'>[];
}

/** The page of a file, or why it cannot be one. */
export function readArticle(slug: string, text: string): { article?: Article; problems: string[] } {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (error) {
    return { problems: [`no es JSON: ${(error as Error).message}`] };
  }
  const read = articleShape.safeParse(raw);
  if (read.success) return { article: { ...read.data, slug }, problems: [] };
  return { problems: read.error.issues.map(({ path, message }) => `${path.join('.') || 'archivo'}: ${message}`) };
}

export function problemsOfArticle(article: Article, { slugs, images, others }: Around): string[] {
  const problems: string[] = [];
  const say = (problem: string) => problems.push(problem);
  const { sources, sections, related } = article;
  const shown = [
    article.heading,
    article.title,
    article.description,
    article.summary,
    sections,
    article.unknowns,
    article.updates?.map(({ what }) => what),
  ];
  const written = shown.flatMap((part) => textsOf(part));
  const text = written.map(bare).join('\n');

  // Sources: each one is there for something, and what is named is there.
  const ids = sources.map(({ id }) => id);
  if (new Set(ids).size < ids.length) say('Dos fuentes tienen el mismo id.');
  const blocks = sections.flatMap((section) => section.blocks);
  const named = [
    ...written.flatMap((one) => [...one.matchAll(MARK)].map((match) => match[1]!)),
    ...blocks.flatMap((block) =>
      block.type === 'facts' ? block.items.map((item) => item.source) : 'source' in block ? [block.source] : [],
    ),
  ];
  for (const id of new Set(named)) if (!ids.includes(id)) say(`No hay ninguna fuente «${id}».`);
  for (const id of ids) if (!named.includes(id)) say(`La fuente «${id}» no se cita en ningún lado.`);
  for (const section of sections) {
    const own = section.blocks.filter(({ type }) => !OURS.includes(type));
    if (
      own.length &&
      !own.some((block) => 'source' in block || block.type === 'facts' || textsOf(block).some((one) => one.search(MARK) >= 0))
    )
      say(`La parte «${section.title}» no cita ninguna fuente.`);
  }

  // Figures: each one in a sentence copied from a source, and those of a chart, from the source it names.
  const quoted = (list: Article['sources']) => knownFigures(list.flatMap(({ quotes }) => quotes).join('\n'));
  const known = quoted(sources);
  for (const figure of new Set(figures(text).filter((one) => !known.has(one))))
    say(`La cifra «${figure}» no está en ninguna cita de las fuentes.`);
  for (const piece of blocks.flatMap((block): { source: string }[] =>
    block.type === 'facts' ? block.items : 'source' in block ? [block] : [],
  )) {
    const said = new Set([...quoted(sources.filter(({ id }) => id === piece.source))].map(Number));
    const own = [...numbersOf(piece), ...('value' in piece ? figures(String(piece.value)).map(Number) : [])];
    for (const value of new Set(own))
      if (!said.has(value)) say(`La cifra ${value} no está en las citas de «${piece.source}», la fuente que nombra.`);
  }
  for (const block of blocks) {
    if (block.type === 'table' && block.rows.some((row) => row.length !== block.columns.length))
      say(`A la tabla «${block.caption}» le sobran o le faltan celdas.`);
    if (block.type === 'table' && new Set(block.rows.map(([name]) => name)).size < block.rows.length)
      say(`En la tabla «${block.caption}» se repite el nombre de una fila.`);
    if (block.type === 'share') {
      const sum = block.parts.reduce((total, { value }) => total + value, 0);
      if (Math.abs(sum - 100) > 1) say(`Las partes de «${block.caption}» suman ${sum} y no 100.`);
    }
    if (block.type === 'map')
      for (const name of Object.keys(block.values))
        if (!DEPARTMENTS_MAP.some((one) => one.name === name)) say(`No hay ningún departamento «${name}».`);
    if (block.type === 'services')
      for (const slug of block.slugs) if (!SERVICES.some((service) => service.slug === slug)) say(`No hay ningún servicio «${slug}».`);
    if (block.type === 'image') {
      if (!images.has(block.file)) say(`Falta la imagen imagenes/${block.file}.`);
      if (block.alt.length < 20) say(`El texto alternativo de ${block.file} no describe la imagen.`);
    }
  }

  // Links: ours exist, and the others are sources, which somebody read.
  for (const href of new Set([...related, ...linksOf([sections, article.summary, article.unknowns])])) {
    if (href.startsWith('/')) {
      if (!leadsSomewhere(href, slugs)) say(`El enlace ${href} no lleva a ninguna página del sitio.`);
    } else if (!sources.some(({ url }) => url === href)) say(`El enlace ${href} es de afuera y no está entre las fuentes.`);
  }
  if (related.some((href) => !href.startsWith('/'))) say('En «related» van sólo páginas del sitio.');

  // Words.
  for (const why of harmInStory(text)) say(`El texto ${why}.`);
  const plainText = plain(text);
  if (/suicid|autoelimin|autoles/.test(plainText) && !article.sensitive)
    say('Habla de suicidio o autolesiones: falta «sensitive», que pone la línea de ayuda antes que todo y en la imagen para compartir.');
  for (const [pattern, why] of [
    [DOSE, 'da una dosis'],
    [PRESCRIBES, 'le da al lector un diagnóstico o una indicación'],
  ] as const) {
    const found = pattern.exec(plainText);
    if (found) say(`El texto ${why}: «${found[0]}».`);
  }
  const units = blocks.flatMap((block) => ('unit' in block ? [block.unit ?? ''] : []));
  const names = blocks.flatMap((block) => [
    ...('caption' in block ? [block.caption ?? ''] : []),
    ...(block.type === 'table' ? block.columns.map(({ label }) => label) : []),
  ]);
  for (const one of [
    ...units.filter((unit) => PIECES.test(plain(unit))),
    ...[...units, ...names].filter((name) => DOSE_UNIT.test(plain(name))),
  ])
    say(`Mide en dosis: «${one.trim()}».`);
  for (const line of written.filter((one) => NOT_OUR_STYLE.test(one))) say(`Sin rayas ni signos de exclamación: «${line.slice(0, 80)}».`);

  // Worth a page of its own.
  const count = text.split(/\s+/).length;
  if (count < MIN_WORDS || count > MAX_WORDS) say(`Tiene ${count} palabras: van de ${MIN_WORDS} a ${MAX_WORDS}.`);
  if (!blocks.some(({ type }) => AIDS.includes(type)))
    say('Es sólo texto: falta una tabla, un gráfico, pasos o una imagen que ayude a entender.');
  const parts = sections.map(({ id }) => id);
  if (new Set(parts).size < parts.length) say('Dos partes tienen el mismo id.');
  for (const id of parts) if (['fuentes', 'falta', 'seguir', 'cambios'].includes(id)) say(`El id «${id}» lo usa la propia página.`);
  if (article.publishedOn > addDays(today(), 1) || article.checkedOn > addDays(today(), 1)) say('Tiene una fecha que todavía no llegó.');
  if (article.checkedOn < article.publishedOn) say('Se revisó antes de publicarse.');

  // One page for each thing people look for: two would compete with each other.
  const same = (one: string, other: string) => plainOnce(one) === plainOnce(other);
  for (const other of others.filter(({ slug }) => slug !== article.slug)) {
    if (same(other.title, article.title)) say(`Tiene el mismo título que ${other.slug}.`);
    if (other.searches.some((search) => same(search, article.searches[0]!))) say(`«${article.searches[0]}» ya lo responde ${other.slug}.`);
    if (other.formerly?.includes(article.slug)) say(`Esa dirección lleva a ${other.slug}.`);
  }
  if (article.formerly?.some((slug) => slugs.has(slug))) say('Una dirección anterior es la de otra página.');
  return problems;
}

/**
 * Letters and digits only: a page puts spaces, line ends and marks where the reader does not see them, and a PDF joins "fi"
 * in one sign. Between two digits something stays, or "1,5" would be found in "15".
 */
const joined = (text: string) =>
  plain(text.normalize('NFKD')).replace(/[^a-z0-9]+/g, (gap, at: number, whole: string) => {
    if (!/\d/.test(whole[at - 1] ?? '') || !/\d/.test(whole[at + gap.length] ?? '')) return '';
    return gap === '.' || gap === ',' ? gap : ' ';
  });
/** The quotes that are not, word for word, in the text of the page they come from. A figure at an end of one is a whole figure there too. */
export function quotesNotIn(pageText: string, quotes: string[]) {
  const page = joined(pageText);
  return quotes.filter((quote) => {
    const words = joined(quote);
    const start = /^\d/.test(words) ? '(?<!\\d|\\d[.,])' : '';
    const end = /\d$/.test(words) ? '(?!\\d|[.,]\\d)' : '';
    return !new RegExp(start + words.replaceAll('.', '\\.') + end).test(page);
  });
}
