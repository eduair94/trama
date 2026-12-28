import { blocksOf } from './marks';
import { DIALLED } from './phones';

/* What a page says when it is read aloud: which voice, in which pieces and how a number to call is said. */

/** A piece of a text: where it begins and ends in it. */
export type Span = [from: number, to: number];

/** Longer than this, some browsers go silent halfway. */
const LONG = 220;

/** A sentence that is too long is cut after a comma or, without one, after a word. */
function cut(text: string, [from, to]: Span): Span[] {
  if (to - from <= LONG) return [[from, to]];
  const piece = text.slice(from, from + LONG);
  const pause = Math.max(...[', ', '; ', ': '].map((mark) => piece.lastIndexOf(mark)));
  const at = from + (pause > LONG / 3 ? pause + 1 : piece.lastIndexOf(' ') > 0 ? piece.lastIndexOf(' ') : LONG);
  return [[from, at], ...cut(text, [at, to])];
}
/** The sentences of a text. */
export function spansOf(text: string): Span[] {
  const sentences = new Intl.Segmenter('es', { granularity: 'sentence' }).segment(text);
  return [...sentences]
    .flatMap(({ index, segment }) => cut(text, [index, index + segment.length]))
    .filter(([from, to]) => /[\p{L}\p{N}]/u.test(text.slice(from, to)));
}

/** A number to call is said one figure at a time: "0800 0767" would be eight hundred and seven hundred sixty-seven. */
const byFigures = (number: string) =>
  number
    .replace('*', 'asterisco ')
    .split(' ')
    .map((part) => (/^\d+$/.test(part) ? [...part].join(' ') : part))
    .join(', ')
    .replace('asterisco, ', 'asterisco ');
export const spoken = (text: string) =>
  text
    .replace(/\s+/g, ' ')
    .split(DIALLED)
    .map((part, index) => (index % 2 ? byFigures(part) : part))
    .join('')
    .trim();

/** The sentences of an answer of the assistant, as they are said: a link by its words, and no marks. */
export const sentencesOf = (answer: string) =>
  blocksOf(answer)
    .flatMap((block) => ('items' in block ? block.items : [block.bits]))
    .map((bits) => bits.map(({ text }) => text).join(''))
    .flatMap((line) => spansOf(line).map(([from, to]) => spoken(line.slice(from, to))));

/** The Spanish that sounds closest to ours, first. */
const ACCENTS = ['es-uy', 'es-ar', 'es-py', 'es-cl', 'es-419', 'es-us', 'es-mx'];
const closeness = ({ lang }: { lang: string }) => {
  const place = ACCENTS.indexOf(lang.toLowerCase().replace('_', '-'));
  return place < 0 ? ACCENTS.length : place;
};
/**
 * A voice of the device. One that lives in the servers of a company would tell it which page is being read, so it is
 * never used, even when there is no other.
 */
export const voiceFrom = <Voice extends { lang: string; localService: boolean }>(voices: readonly Voice[]): Voice | undefined =>
  voices.filter(({ lang, localService }) => localService && /^es(?:[-_]|$)/i.test(lang)).sort((a, b) => closeness(a) - closeness(b))[0];
