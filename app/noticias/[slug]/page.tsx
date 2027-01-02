import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Save } from '@/components/account';
import { AboutMedicineLinks, asItIs, tellingMedicines } from '@/components/medicine';
import { HelpBox, ReadingLevel, Report, Unknowns, Ways } from '@/components/blocks';
import { Claims, kindOf, NotAdvice, StoryList, StorySources } from '@/components/story';
import { Body, Box, Columns, Day, Details, Footnote, Heading, Inside, JsonLd, Section, Small } from '@/components/ui';
import { PROCESSES } from '@/content/processes';
import { isDelicate } from '@/lib/cards';
import { dayOf } from '@/lib/dates';
import { pageMetadata } from '@/lib/metadata';
import { TOPICS } from '@/lib/site';
import { findStories, movedTo, storyBySlug, storyClaims, storySources } from '@/lib/stories';
import { articleData } from '@/lib/structured';
import { clip } from '@/lib/text';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ para?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = storyBySlug((await params).slug);
  if (!story) return { title: 'No encontramos esa nota' };
  return pageMetadata(`/noticias/${story.slug}`, {
    title: story.title,
    description: clip(story.summary, 160),
    article: { published: story.happened_on, modified: story.updated_at },
  });
}

export default async function StoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const story = storyBySlug(slug);
  if (!story) {
    const moved = movedTo(slug);
    if (moved) permanentRedirect(`/noticias/${moved}`);
    notFound();
  }
  const path = `/noticias/${story.slug}`;
  const forPros = (await searchParams).para === 'profesionales';
  const sources = storySources(story.id);
  const claims = storyClaims(story.id);
  const process = PROCESSES.find((candidate) => candidate.slug === story.process);
  const { label } = TOPICS[story.topic];
  const texts = forPros ? story.pro : story.plain;
  // A delicate story may tell of a death: no page about a medicine hangs from it.
  const { tell, some } = isDelicate(story.sensitive) ? { tell: asItIs, some: false } : tellingMedicines(texts);
  const others = findStories({ topics: [story.topic], size: 4 }).stories.filter((other) => other.id !== story.id);
  return (
    <>
      <JsonLd
        data={articleData({
          path,
          title: story.title,
          summary: story.summary,
          published: story.happened_on,
          modified: story.updated_at,
          sources: sources.map((source) => source.url),
        })}
      />
      <Heading title={story.title} trail={{ section: '/noticias', label: 'Noticias', path }} tone="blue">
        <p>{story.summary}</p>
        <Small>
          {kindOf(story)}. <Day day={story.happened_on} long />.
          {dayOf(story.updated_at) !== story.happened_on && (
            <>
              {' '}
              Actualizada el <Day day={dayOf(story.updated_at)} long />.
            </>
          )}
        </Small>
      </Heading>
      <Columns
        first={isDelicate(story.sensitive) && <HelpBox />}
        aside={
          <>
            {story.treatment && (
              <NotAdvice>
                <p>
                  <Inside href="/tratamientos" alone>
                    Otras decisiones sobre tratamientos
                  </Inside>
                </p>
              </NotAdvice>
            )}
            {story.disagreement && (
              <Box title="Las fuentes no coinciden" tone="wash">
                <p>{story.disagreement}</p>
              </Box>
            )}
            <Section title="Fuentes">
              <StorySources sources={sources} />
              {process && (
                <Small className="mt-3">
                  La nota puede sumar hechos que estas publicaciones no cuentan. Están, con sus documentos, en el proceso de acá abajo.
                </Small>
              )}
            </Section>
            {process && <Ways title="Es parte de un proceso que seguimos" ways={[[`/seguimiento/${process.slug}`, process.title]]} />}
          </>
        }
      >
        <ReadingLevel path={path} forPros={forPros} />
        <div className="prose mt-5">
          {texts.map((text) => (
            <p key={text}>{tell(text)}</p>
          ))}
        </div>
        {some && <AboutMedicineLinks />}
        <div className="mt-4">
          <Save story={story} path={path} />
        </div>
        {claims.length > 0 && (
          <Details className="mt-4 max-w-text" summary="En qué se basa cada afirmación">
            {process && (
              <Small className="mb-4">
                Una afirmación puede sumar algo que su cita no dice, como lo que pasó después. Eso está, con sus documentos, en{' '}
                <Inside href={`/seguimiento/${process.slug}`}>{process.title}</Inside>.
              </Small>
            )}
            <Claims claims={claims} sources={sources} />
          </Details>
        )}
        <Unknowns items={story.unknowns} />
        <Footnote>
          {story.reviewed_at ? (
            <>
              Escrita con IA a partir de las fuentes enlazadas. Revisada por un profesional de la salud el{' '}
              <Day day={dayOf(story.reviewed_at)} long />.
            </>
          ) : (
            'Escrita con IA a partir de las fuentes enlazadas, con controles automáticos. Todavía no la revisó un profesional de la salud.'
          )}{' '}
          <Report about={path}>¿Ves un error? Avisanos</Report>
        </Footnote>
      </Columns>
      {others.length > 0 && (
        <Body className="pt-0 md:pt-0">
          <Section title={`Más sobre ${label.toLowerCase()}`}>
            <StoryList stories={others.slice(0, 3)} level={3} three />
            <p className="mt-5">
              <Inside href={`/noticias?tema=${story.topic}`} alone>
                Todas las noticias de este tema
              </Inside>
            </p>
          </Section>
        </Body>
      )}
    </>
  );
}
