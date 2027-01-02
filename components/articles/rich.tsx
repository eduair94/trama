import type { ReactNode } from 'react';
import { MARKED } from '@/lib/articles';
import { MEDLINE } from '@/lib/medicine-pages';
import { Dialable, Inside, Outside } from '../ui';

const PIECE = new RegExp(`(\\*\\*[^*]+\\*\\*|${MARKED.source})`);

/**
 * A text of an article: `**strong**`, `[words](address)` and `[^source]`. Nothing else is read, and nothing of it is ever
 * HTML. `numbers`: which number each source has in the list at the end.
 */
export const Rich = ({ children, numbers }: { children: string; numbers: ReadonlyMap<string, number> }): ReactNode =>
  children.split(PIECE).map((piece, index) => {
    if (index % 2 === 0) return <Dialable key={index}>{piece}</Dialable>;
    if (piece.startsWith('**'))
      return (
        <strong key={index}>
          <Rich numbers={numbers}>{piece.slice(2, -2)}</Rich>
        </strong>
      );
    if (piece.startsWith('[^')) return <Cite key={index} id={piece.slice(2, -1)} numbers={numbers} />;
    const [, words, href] = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(piece)!;
    return href!.startsWith('/') ? (
      <Inside key={index} href={href!}>
        {words}
      </Inside>
    ) : (
      <Outside key={index} href={href!} aside={href!.startsWith(MEDLINE)}>
        {words}
      </Outside>
    );
  });

/** The number of a source, which leads to it. Its target is as tall as a line of a button without moving the lines apart. */
export const Cite = ({ id, numbers }: { id: string; numbers: ReadonlyMap<string, number> }) => {
  const number = numbers.get(id);
  return number ? (
    <a href={`#fuente-${id}`} aria-label={`Fuente ${number}`} className="px-1 py-3 text-small link">
      [{number}]
    </a>
  ) : null;
};
