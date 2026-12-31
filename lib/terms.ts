import { TERMS } from '@/content/terms';
import type { Digest } from './research';
import { plain } from './text';

/** The words of the page of a work that `content/terms.ts` explains, in the order of that list. */
export function termsOf({ answer, did, found, adds, limits }: Digest) {
  const said = plain(
    [answer, did, ...found.flatMap(({ text, share }) => [text, share?.of ?? '']), ...adds.map(({ text }) => text), ...limits].join('. '),
  );
  return TERMS.filter(({ is }) => is.test(said));
}
