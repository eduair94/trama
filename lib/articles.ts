import { z } from 'zod';
import { all, get } from './db';

/*
 * The pages of /temas. Each one is a file of `content/temas/`, which a job checks and keeps in the database
 * (`pipeline/articles.ts`): a new page needs no build. What a page can be made of is the list of blocks here; how each
 * one looks is in `components/articles/`. The guide for whoever writes one is `content/temas/README.md`.
 */

export const CATEGORIES = {
  atencion: {
    label: 'Cómo atenderse',
    title: 'Cómo atenderse en salud mental en Uruguay',
    about: 'A quién consultar, dónde, cuánto cuesta y qué te corresponde.',
  },
  entender: {
    label: 'Entender lo que pasa',
    title: 'Salud mental: entender lo que pasa',
    about: 'Qué es cada cosa, sin ponerte un diagnóstico.',
  },
  acompanar: {
    label: 'Qué hacer y cómo acompañar',
    title: 'Salud mental: qué hacer y cómo acompañar',
    about: 'Para vos o para alguien cercano, paso a paso.',
  },
  derechos: {
    label: 'Trabajo, estudio y derechos',
    title: 'Salud mental, trabajo y estudio: tus derechos',
    about: 'Qué dicen las normas de Uruguay y dónde reclamar.',
  },
  medicacion: {
    label: 'Medicación',
    title: 'Medicamentos de salud mental: para qué sirven',
    about: 'Qué dicen los prospectos oficiales. Nunca dosis ni indicaciones.',
  },
  datos: { label: 'Datos', title: 'Salud mental en Uruguay: las cifras oficiales', about: 'Cifras oficiales y cómo leerlas.' },
  profesionales: {
    label: 'Para profesionales',
    title: 'Salud mental: temas para profesionales',
    about: 'Para quien atiende: qué preguntar, qué se probó y qué falta saber.',
  },
} as const;
export type Category = keyof typeof CATEGORIES;
/** The words for one that a version of the site before it does not know yet. */
export const labelOf = (category: Category) => (CATEGORIES[category] as { label: string } | undefined)?.label ?? 'Otros temas';
export const categoryKeys = Object.keys(CATEGORIES) as [Category, ...Category[]];

/** Text with `**strong**`, `[words](address)` and `[^source]`, which becomes the number of that source. */
const rich = z.string().trim().min(1);
/** Words alone: a title, a label. */
const words = z
  .string()
  .trim()
  .min(1)
  .refine((text) => !/\*\*|\]\(|\[\^/.test(text), 'va sin formato');
const day = z.iso.date();
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
/** A browser reads `\` as `/`: `/\other.site` would leave this one. */
const address = z.string().regex(/^(?:https:\/\/[^\s\\]+|\/(?!\/)[^\s\\]*)$/);
/** The `id` of a source: the figures of the block have to be in what is quoted from it. */
const source = slug;
const number = z.number().finite();

const BLOCKS = [
  z.strictObject({ type: z.literal('text'), text: z.array(rich).min(1) }),
  z.strictObject({ type: z.literal('list'), items: z.array(rich).min(2), ordered: z.boolean().optional() }),
  z.strictObject({ type: z.literal('steps'), items: z.array(z.strictObject({ title: words, text: rich })).min(2) }),
  z.strictObject({ type: z.literal('checklist'), title: words, items: z.array(rich).min(2) }),
  z.strictObject({
    type: z.literal('compare'),
    options: z
      .array(z.strictObject({ title: words, points: z.array(rich).min(1), href: address.optional(), label: words.optional() }))
      .min(2)
      .max(4),
  }),
  z.strictObject({
    type: z.literal('paths'),
    question: words,
    options: z.array(z.strictObject({ when: words, answer: rich, href: address.optional(), label: words.optional() })).min(2),
  }),
  z.strictObject({
    type: z.literal('questions'),
    items: z.array(z.strictObject({ question: words, answer: z.array(rich).min(1) })).min(1),
  }),
  z.strictObject({ type: z.literal('timeline'), items: z.array(z.strictObject({ when: words, title: words, text: rich })).min(2) }),
  z.strictObject({ type: z.literal('note'), title: words, text: z.array(rich).min(1) }),
  z.strictObject({ type: z.literal('quote'), text: words, source }),
  z.strictObject({
    type: z.literal('facts'),
    items: z
      .array(z.strictObject({ value: words, label: rich, source }))
      .min(1)
      .max(4),
  }),
  z.strictObject({
    type: z.literal('table'),
    caption: words,
    columns: z
      .array(z.strictObject({ label: words, text: z.boolean().optional() }))
      .min(2)
      .max(6),
    rows: z.array(z.array(z.union([words, number, z.null()]))).min(1),
    sortable: z.boolean().optional(),
    source,
  }),
  z.strictObject({
    type: z.literal('bars'),
    caption: words,
    rows: z
      .array(z.strictObject({ label: words, value: number.nonnegative(), strong: z.boolean().optional() }))
      .min(2)
      .max(20),
    /** After each figure: " %", " por 100.000". */
    unit: z.string().max(16).optional(),
    digits: z.int().min(0).max(2).optional(),
    note: rich.optional(),
    source,
  }),
  z.strictObject({
    type: z.literal('lines'),
    caption: words,
    /** Years, or anything else that grows. */
    series: z
      .array(z.strictObject({ name: words, points: z.array(z.tuple([number, number])).min(3) }))
      .min(1)
      .max(3),
    unit: z.string().max(16).optional(),
    digits: z.int().min(0).max(2).optional(),
    note: rich.optional(),
    source,
  }),
  z.strictObject({
    type: z.literal('share'),
    caption: words,
    /** Percentages of one whole. */
    parts: z
      .array(z.strictObject({ label: words, value: number.positive() }))
      .min(2)
      .max(5),
    note: rich.optional(),
    source,
  }),
  z.strictObject({
    type: z.literal('map'),
    caption: words,
    /** One figure for each department that has one. The rest are shown as "sin datos". */
    values: z.record(z.string(), number.nonnegative()).refine((all) => Object.keys(all).length >= 3, 'hacen falta tres departamentos'),
    unit: z.string().max(16).optional(),
    digits: z.int().min(0).max(2).optional(),
    note: rich.optional(),
    source,
  }),
  z.strictObject({
    type: z.literal('image'),
    file: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/),
    alt: words,
    caption: rich.optional(),
    /** Who made it and under what licence. One made with AI says so. */
    credit: words,
  }),
  z.strictObject({ type: z.literal('help') }),
  z.strictObject({ type: z.literal('emergency'), signs: z.array(rich).optional() }),
  z.strictObject({ type: z.literal('services'), slugs: z.array(slug).min(1).max(12) }),
  z.strictObject({ type: z.literal('links'), items: z.array(z.strictObject({ href: address, title: words, text: words })).min(1) }),
] as const;
export const blockShape = z.discriminatedUnion('type', BLOCKS);
export type Block = z.infer<typeof blockShape>;
export type BlockOf<Type extends Block['type']> = Extract<Block, { type: Type }>;

const sourceShape = z.strictObject({
  id: slug,
  name: words,
  url: z.string().regex(/^https:\/\/\S+$/),
  /** Who answers for it. */
  by: words,
  kind: z.enum(['oficial', 'norma', 'salud', 'universidad', 'cientifica', 'organizacion']),
  lang: z.string().length(2).optional(),
  readOn: day,
  /** Sentences copied word for word. They hold every figure that the page takes from here. */
  quotes: z.array(z.string().trim().min(12)).min(1),
});
export type ArticleSource = z.infer<typeof sourceShape>;

export const articleShape = z.strictObject({
  /** For search engines. */
  title: words.max(60),
  description: words.min(70).max(170),
  /** For the reader, over the page. */
  heading: words.max(110),
  summary: z.array(rich).min(1).max(3),
  category: z.enum(categoryKeys),
  /** What people type to get here, the main one first, and how we know. */
  searches: z.array(words).min(1).max(12),
  demand: words,
  /** It touches suicide, self-harm, violence or a crisis: the help line goes first. */
  sensitive: z.boolean().optional(),
  publishedOn: day,
  checkedOn: day,
  /** What changed after it was published, newest first. */
  updates: z.array(z.strictObject({ on: day, what: words })).optional(),
  /** Addresses it had before: they lead here. */
  formerly: z.array(slug).optional(),
  /** Pages of the site to go on with. The page of a disorder or an addiction named here links back. */
  related: z.array(address).min(1).max(6),
  sections: z.array(z.strictObject({ id: slug, title: words, blocks: z.array(blockShape).min(1) })).min(3),
  /** What we looked for and nobody publishes. */
  unknowns: z.array(rich).optional(),
  sources: z.array(sourceShape).min(2),
});
export type Article = z.infer<typeof articleShape> & { slug: string };

export const articlePath = (slug: string) => `/temas/${slug}`;

/* What the site reads. */

interface Row {
  slug: string;
  doc: string;
}
const parsed = ({ slug, doc }: Row): Article => ({ ...(JSON.parse(doc) as Omit<Article, 'slug'>), slug });

export function articleBySlug(slug: string): Article | undefined {
  const row = get<Row>('SELECT slug, doc FROM articles WHERE slug = ?', slug);
  return row && parsed(row);
}
/** Where an address that changed leads now. */
export const articleMovedTo = (slug: string) =>
  get<{ slug: string }>("SELECT slug FROM articles, json_each(doc, '$.formerly') WHERE value = ?", slug)?.slug;

/** What a list says of each one. */
export interface ArticleCard {
  slug: string;
  heading: string;
  description: string;
  category: Category;
  published_on: string;
  checked_on: string;
}
const CARD = 'slug, heading, description, category, published_on, checked_on';
const NEWEST = 'ORDER BY published_on DESC, slug';

export const ARTICLES_PER_PAGE = 24;
export function findArticles({ category, page = 1, size = ARTICLES_PER_PAGE }: { category?: Category; page?: number; size?: number } = {}) {
  const only = category ?? null;
  const total = get<{ n: number }>('SELECT count(*) n FROM articles WHERE ?1 IS NULL OR category = ?1', only)!.n;
  const articles = all<ArticleCard>(
    `SELECT ${CARD} FROM articles WHERE ?1 IS NULL OR category = ?1 ${NEWEST} LIMIT ?2 OFFSET ?3`,
    only,
    size,
    (page - 1) * size,
  );
  return { articles, total, pages: Math.max(1, Math.ceil(total / size)) };
}
/** The ones that come after it, and from the last one to the first: each article is in the same number of lists. */
const after = (slug: string, category: Category | null, size: number) =>
  all<ArticleCard>(
    `WITH here AS (SELECT published_on day, slug name FROM articles WHERE slug = ?1)
     SELECT ${CARD} FROM articles, here WHERE slug <> name AND (?2 IS NULL OR category = ?2)
     ORDER BY published_on < day OR (published_on = day AND slug > name) DESC, published_on DESC, slug LIMIT ?3`,
    slug,
    category,
    size,
  );
/**
 * Where to go on from an article: three about the same and one of any kind, so none is left without a link to it.
 * With the newest ones for everybody, three of 25 had none on 2027-01-02.
 */
export function articlesNextTo({ slug, category }: Pick<Article, 'slug' | 'category'>, size = 4) {
  const alike = after(slug, category, size - 1);
  const shown = new Set(alike.map((article) => article.slug));
  return [...alike, ...after(slug, null, size * 2).filter((article) => !shown.has(article.slug))].slice(0, size);
}
/** The articles that send the reader to a page of the site: that page sends to them too. */
export const articlesAbout = (path: string, size = 6) =>
  all<ArticleCard>(
    `SELECT ${CARD} FROM articles WHERE EXISTS (SELECT 1 FROM json_each(doc, '$.related') WHERE value = ?) ${NEWEST} LIMIT ?`,
    path,
    size,
  );
export const countByCategory = () =>
  new Map(
    all<{ category: Category; n: number }>('SELECT category, count(*) n FROM articles GROUP BY category').map((row) => [
      row.category,
      row.n,
    ]),
  );

/** Changes whenever an article does: for what is worth keeping in memory between two readers. */
export const articlesVersion = () => get<{ v: string }>("SELECT count(*) || '-' || coalesce(max(loaded_at), '') v FROM articles")!.v;
export const allArticles = () => all<Row>(`SELECT slug, doc FROM articles ${NEWEST}`).map(parsed);

/** The setting that says when the files were last read whole. */
export const ARTICLES_READ = 'articles_read_at';

export const ARTICLE_IMAGES = '/imagenes';
export interface ArticleImage {
  file: string;
  sha: string;
  width: number;
  height: number;
}
export const imageOf = (file: string) => get<ArticleImage>('SELECT file, sha, width, height FROM article_images WHERE file = ?', file);
export const imageBytes = (file: string) =>
  get<{ sha: string; bytes: Uint8Array }>('SELECT sha, bytes FROM article_images WHERE file = ?', file);
/** Another picture under the same name has another address, so browsers can keep each one for good. */
export const imageAddress = ({ file, sha }: Pick<ArticleImage, 'file' | 'sha'>) => `${ARTICLE_IMAGES}/${file}?v=${sha.slice(0, 10)}`;
