import Link from 'next/link';
import type { ReactNode } from 'react';
import { sourceName } from '@/lib/sources';
import { TOPICS, TREATMENTS } from '@/lib/site';
import { sourcesOf, type Story } from '@/lib/stories';
import { Box, Day } from './ui';
import { Symbol } from './symbols';

const names = (ids: string[]) => {
  const list = [...new Set(ids.map(sourceName))];
  return list.length > 3 ? `${list.slice(0, 3).join(', ')} y ${list.length - 3} más` : list.join(', ');
};

/** "Normas", or "Normas, tratamientos: cobertura" when it tells a decision about one. */
export const kindOf = ({ topic, treatment }: Story) =>
  `${TOPICS[topic].label}${treatment ? `, tratamientos: ${TREATMENTS[treatment].toLowerCase()}` : ''}`;

/** Goes wherever a decision about a treatment is told. */
export const NotAdvice = ({ className, children }: { className?: string; children?: ReactNode }) => (
  <Box title="Aprobado no quiere decir recomendado para vos" tone="wash" className={className}>
    <p>
      Acá contamos decisiones oficiales, no qué tratamiento conviene. Si tomás una medicación, no la dejes ni la cambies por tu cuenta:
      consultá con quien te atiende.
    </p>
    {children}
  </Box>
);

export function StoryList({ stories, level = 2 }: { stories: Story[]; level?: 2 | 3 }) {
  const sources = sourcesOf(stories.map((story) => story.id));
  const Title = level === 2 ? 'h2' : 'h3';
  return (
    <ul>
      {stories.map((story) => (
        <li key={story.id} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 border-t border-hair py-4.5">
          <Symbol name={TOPICS[story.topic].symbol} className="size-11 border-2 border-line p-1" />
          <article>
            <Title className="text-h3">
              <Link href={`/noticias/${story.slug}`} className="hover:underline">
                {story.title}
              </Link>
            </Title>
            <p className="mt-1.5 max-w-text">{story.summary}</p>
            <p className="mt-1 font-sans text-small text-muted">
              {kindOf(story)}. <Day day={story.happened_on} />. {names(sources.get(story.id) ?? [])}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}
