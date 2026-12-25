import type { Level } from '@/lib/coverage';
import { slugify } from '@/lib/text';

/* What the map of the page and the one of the full window share. No data here: the browser gets this file. */

/** Fill of the shape, colour of the words on it, which has to be read in light and dark, and the edge of those words. */
export const FILLS: Record<Level, string> = { 0: '', 1: 'fill-scale-1', 2: 'fill-scale-2', 3: 'fill-scale-3' };
export const WORDS: Record<Level, string> = { 0: 'fill-ink', 1: 'fill-ink', 2: 'fill-paper', 3: 'fill-paper' };
export const EDGES: Record<Level, string> = { 0: 'stroke-paper', 1: 'stroke-scale-1', 2: 'stroke-scale-2', 3: 'stroke-scale-3' };
export const HATCH = 'url(#sin-datos)';

/** The shapes are written once in the page, and each map uses them by this name. */
export const shapeOf = (name: string) => `mapa-${slugify(name)}`;

/** The capital is too small for its figure: it goes in the water, tied with a line. */
export const OUTSIDE: Record<string, readonly [x: number, y: number]> = { Montevideo: [128, 455] };
