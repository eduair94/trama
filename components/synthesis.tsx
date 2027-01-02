import type { Synthesis } from '@/content/syntheses';
import { signedBy, workPath, worksWith, type Work } from '@/lib/research';
import { Told } from './medicine';
import { Inside } from './ui';

/** "Ana Pérez y otros, 2021", for a link in the middle of a text. */
const cited = (work: Work) => `${signedBy(work, 1)}, ${work.year}`;
/** The works that say a sentence, each one with the way to its page. */
export const Citations = ({ works }: { works: string[] }) => (
  <p className="flex flex-wrap gap-x-4 text-small">
    {worksWith(works).map((work) => (
      <Inside key={work.id} href={workPath(work)} prefetch={false} className="inline-block py-2.5">
        {cited(work)}
      </Inside>
    ))}
  </p>
);

/** What each work found, on threads of their own, and what they say when they are tied together. */
export const Together = ({ shows, so }: Pick<Synthesis, 'shows' | 'so'>) => (
  <div className="rounded-card bg-black p-5 text-cream field md:p-7">
    <ul className="space-y-3 border-l-3 border-line pl-5">
      {shows.map(({ text, works }) => (
        <li key={text} className="stack knot">
          <p>
            <Told>{text}</Told>
          </p>
          <Citations works={works} />
        </li>
      ))}
    </ul>
    <div className="mt-4 rounded-control bg-cream p-5 text-night">
      <h3 className="text-h3">Juntas, qué dicen</h3>
      <div className="stack mt-2">
        {so.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </div>
  </div>
);
