import known from '@/content/medicine-pages.json';
import { MEDICINES } from '@/content/medicines';
import type { Article, Block } from './articles';
import type { Medicine } from './medicines';

/*
 * What other sites say of a medicine: its page in MedlinePlus, of the National Library of Medicine of the United States,
 * and what the State bought of it, which Con la tuya counts. The job `medicines` keeps both (`pipeline/medicine-pages.ts`).
 */

/** What the State bought of one medicine, in its most usual form, since the register of purchases begins. */
export interface Bought {
  code: string;
  /** As the catalogue of the State names it, with its form. */
  name: string;
  /** Lines of a purchase, and who made them. */
  times: number;
  buyers: number;
  from: number;
  to: number;
  /** The price in the middle of the purchases of the last 36 months, in pesos for each `unit`, without VAT. All strengths together. */
  price?: { middle: number; unit: string; of: number };
}
export interface Page {
  /** `a697048` for a medicine, `940` for a supplement. */
  id: string;
  /** The name of the page, which may be of one form only. */
  title: string;
}
export interface MedicinePages {
  readOn: string;
  medline: Record<string, Page>;
  bought: Record<string, Bought>;
}
// Each medicine is a key of its own type in the file.
const { readOn, medline, bought }: MedicinePages = known as Omit<typeof known, 'bought'> & Pick<MedicinePages, 'bought'>;
export const PAGES_READ_ON = readOn;

export const MEDLINE = 'https://medlineplus.gov/spanish/druginfo';
export const medlineUrl = ({ id }: Page) => `${MEDLINE}/${id.startsWith('a') ? `meds/${id}-es` : `natural/${id}`}.html`;
export const medlineOf = (slug: string): Page | undefined => medline[slug];

export const CON_LA_TUYA = 'https://conlatuya.checkleaked.cc';
export const boughtUrl = ({ code }: Bought) => `${CON_LA_TUYA}/products/${code}`;
export const boughtOf = (slug: string): Bought | undefined => bought[slug];
/** What the State bought more times goes first. */
export const mostBought = () =>
  MEDICINES.flatMap((medicine) => {
    const own = boughtOf(medicine.slug);
    return own ? [{ medicine, ...own }] : [];
  }).sort((a, b) => b.times - a.times);

/** Other ways to write a medicine in a text. The ones that name something else too, as nicotine, are not looked for. */
const WRITTEN: Record<string, string[]> = {
  'valproato-y-divalproato': ['ácido valproico', 'valproato', 'divalproato'],
  'dextrometorfano-con-bupropion': ['dextrometorfano con bupropión', 'dextrometorfano y bupropión'],
  'xanomelina-con-trospio': ['xanomelina con trospio', 'xanomelina y trospio', 'xanomelina'],
  'nicotina-en-parches-o-chicles': [],
};
const byWord = new Map(
  MEDICINES.filter(({ slug }) => medlineOf(slug)).flatMap(({ slug, name }) =>
    (WRITTEN[slug] ?? [name]).map((word) => [plainOf(word), slug] as const),
  ),
);
/** Without accents and in lower case, letter by letter: what is found stays in its place in the text. */
function plainOf(text: string) {
  return Array.from(text, (letter) => {
    const bare = letter.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    return bare.length === letter.length ? bare : letter;
  }).join('');
}
/** The longest first, or "dextrometorfano con bupropión" would be read as bupropion. */
const NAMES = new RegExp(
  `(?<![\\p{L}\\p{N}-])(?:${[...byWord.keys()].sort((a, b) => b.length - a.length).join('|')})(?![\\p{L}\\p{N}-])`,
  'gu',
);

/** A text in pieces: what is only text, and the name of a medicine that leads to its page. */
export type Piece = string | { words: string; slug: Medicine['slug'] };
/**
 * The texts of a page in the order they are read, each one with the medicines that it is the first to name: the same link
 * ten times would only be in the way. `skip`: what is not to be touched, as a link that is already there.
 */
export function namingMedicines(texts: readonly string[], skip?: RegExp): Piece[][] {
  const seen = new Set<string>();
  return texts.map((text) => {
    const pieces: Piece[] = [];
    let from = 0;
    const readable = skip ? text.replace(skip, (kept) => ' '.repeat(kept.length)) : text;
    for (const { 0: found, index } of plainOf(readable).matchAll(NAMES)) {
      const slug = byWord.get(found)!;
      if (seen.has(slug)) continue;
      seen.add(slug);
      if (index > from) pieces.push(text.slice(from, index));
      from = index + found.length;
      pieces.push({ words: text.slice(index, from), slug });
    }
    if (from < text.length) pieces.push(text.slice(from));
    return pieces;
  });
}

/** What an article already turned into something else: bold is only text, and a link or a source is not. */
const MARKED = /\[[^[\]]+\]\([^()\s]+\)|\[\^[a-z0-9-]+\]/g;
/** The texts of a block that a reader goes through as prose, each one changed by `as`. Titles and signs of danger stay as they are. */
function withTexts(block: Block, as: (text: string) => string): Block {
  switch (block.type) {
    case 'text':
    case 'note':
      return { ...block, text: block.text.map(as) };
    case 'list':
    case 'checklist':
      return { ...block, items: block.items.map(as) };
    case 'steps':
      return { ...block, items: block.items.map((item) => ({ ...item, text: as(item.text) })) };
    case 'timeline':
      return { ...block, items: block.items.map((item) => ({ ...item, text: as(item.text) })) };
    case 'compare':
      return { ...block, options: block.options.map((option) => ({ ...option, points: option.points.map(as) })) };
    case 'paths':
      return { ...block, options: block.options.map((option) => ({ ...option, answer: as(option.answer) })) };
    case 'questions':
      return { ...block, items: block.items.map((item) => ({ ...item, answer: item.answer.map(as) })) };
    default:
      return block;
  }
}
/** The sections of an article with a link, in its own way to write one, where each medicine is named for the first time. */
export function linkingMedicines(sections: Article['sections']): { sections: Article['sections']; some: boolean } {
  const texts: string[] = [];
  const walk = (as: (text: string) => string) =>
    sections.map((section) => ({ ...section, blocks: section.blocks.map((block) => withTexts(block, as)) }));
  walk((text) => (texts.push(text), text));
  const pieces = namingMedicines(texts, MARKED);
  let at = 0;
  const linked = walk(() =>
    pieces[at++]!.map((piece) => (typeof piece === 'string' ? piece : `[${piece.words}](${medlineUrl(medlineOf(piece.slug)!)})`)).join(''),
  );
  return { sections: linked, some: pieces.flat().some((piece) => typeof piece === 'object') };
}
