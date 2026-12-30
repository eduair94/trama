import type { ReactNode } from 'react';
import { dayOf } from '@/lib/dates';
import { sourceName, sourceOf } from '@/lib/sources';
import { TOPICS, TREATMENTS } from '@/lib/site';
import { sourcesOf, type Claim, type Story, type StorySource } from '@/lib/stories';
import { SymbolTile } from './symbols';
import { Box, Day, Entries, Entry, Outside, Row, Small, TitleLink } from './ui';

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

/** `brief`: only what happened and when, for a page where the news are not what most people come for. */
export function StoryList({
  stories,
  level = 2,
  brief,
  ...rest
}: {
  stories: Story[];
  level?: 2 | 3;
  brief?: boolean;
  two?: boolean;
  three?: boolean;
}) {
  const sources = sourcesOf(brief ? [] : stories.map((story) => story.id));
  return (
    <Entries {...rest}>
      {stories.map((story) => (
        <Entry key={story.id}>
          {/* The drawing beside the title; with very big letters there is no room for it. */}
          <article className="grid grid-cols-1 gap-x-4 gap-y-2 @min-[15rem]:grid-cols-[2.75rem_minmax(0,1fr)]">
            <div className="@max-[15rem]:hidden @min-[30rem]:row-span-2">
              <SymbolTile name={TOPICS[story.topic].symbol} />
            </div>
            <div className="self-center @min-[30rem]:self-start">
              <TitleLink href={`/noticias/${story.slug}`} level={level}>
                {story.title}
              </TitleLink>
            </div>
            <div className="stack col-span-full @min-[30rem]:col-start-2">
              {!brief && <p className="max-w-text">{story.summary}</p>}
              <Small muted>
                {kindOf(story)}. <Day day={story.happened_on} />
                {!brief && <>. {names(sources.get(story.id) ?? [])}</>}
              </Small>
            </div>
          </article>
        </Entry>
      ))}
    </Entries>
  );
}

/** The publications a story comes from. */
export const StorySources = ({ sources }: { sources: StorySource[] }) => (
  <ul>
    {sources.map((source) => {
      const from = sourceOf(source.source);
      return (
        <Row key={source.id} compact>
          <Outside href={source.url} lang={from?.lang}>
            {source.title}
          </Outside>
          <Small muted>
            {sourceName(source.source)}, <Day day={dayOf(source.published_at)} />
            {from?.caveat && <span className="block">{from.caveat}</span>}
          </Small>
        </Row>
      );
    })}
  </ul>
);

/** Each statement of a story beside the sentence that backs it. */
export function Claims({ claims, sources }: { claims: Claim[]; sources: StorySource[] }) {
  const byId = new Map(sources.map((source) => [source.id, source]));
  return (
    <dl className="space-y-4">
      {claims.map((claim) => {
        const source = byId.get(claim.item_id);
        return (
          <div key={claim.text}>
            <dt>{claim.text}</dt>
            <dd className="mt-1 border-l-3 border-hair pl-3 text-muted">
              «<span lang={source && sourceOf(source.source)?.lang}>{claim.quote}</span>»
              {source && (
                <>
                  , <Outside href={source.url}>{sourceName(source.source)}</Outside>
                </>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
