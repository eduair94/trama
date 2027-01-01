import { letterId, type Subject } from '@/lib/subjects';
import { Inside } from './ui';

/** The way to each letter of the index. */
export const Letters = ({ letters }: { letters: string[] }) => (
  <nav aria-label="Letras">
    <ul className="flex flex-wrap gap-1.5">
      {letters.map((letter) => (
        <li key={letter}>
          <Inside
            href={`#${letterId(letter)}`}
            className="flex size-11 items-center justify-center rounded-control bg-tint font-display text-h3 font-bold hover:bg-wash"
          >
            {letter}
          </Inside>
        </li>
      ))}
    </ul>
  </nav>
);

/** Whole rows: a finger presses anywhere in one. */
export const SubjectList = ({ subjects }: { subjects: Subject[] }) => (
  <ul className="grid grid-cols-1 items-start gap-x-8 sm:grid-cols-2">
    {subjects.map(({ href, name, within }) => (
      <li key={`${href} ${name}`} className="min-w-0">
        <Inside href={href} className="tints flex min-h-11 flex-col justify-center py-1.5 leading-[1.3] no-underline">
          <span className="font-bold">{name}</span>
          {within && <span className="text-small text-muted">en {within}</span>}
        </Inside>
      </li>
    ))}
  </ul>
);
