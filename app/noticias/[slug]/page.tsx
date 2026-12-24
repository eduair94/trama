import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { kindOf, NotAdvice } from '@/components/story';
import { Box, Choices, Columns, Day, Heading, HelpBox, JsonLd, Outside } from '@/components/ui';
import { PROCESSES } from '@/content/processes';
import { dayOf } from '@/lib/dates';
import { absolute, SITE } from '@/lib/site';
import { sourceName, sourceOf } from '@/lib/sources';
import { movedTo, storyBySlug, storyClaims, storySources } from '@/lib/stories';
import { clip } from '@/lib/text';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ para?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = storyBySlug((await params).slug);
  if (!story) return { title: 'No encontramos esa nota' };
  return {
    title: story.title,
    description: clip(story.summary, 160),
    alternates: { canonical: `/noticias/${story.slug}` },
    openGraph: {
      type: 'article',
      title: story.title,
      description: story.summary,
      publishedTime: story.happened_on,
      modifiedTime: story.updated_at,
    },
  };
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
  const urlOf = new Map(sources.map((source) => [source.id, source]));
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: story.title,
          description: story.summary,
          datePublished: story.happened_on,
          dateModified: story.updated_at,
          inLanguage: 'es-UY',
          mainEntityOfPage: absolute(path),
          image: absolute('/opengraph-image'),
          author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
          publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
          isBasedOn: sources.map((source) => source.url),
        }}
      />
      <Heading title={story.title} tone="blue">
        <p>{story.summary}</p>
        <p className="mt-3 font-sans text-small">
          {kindOf(story)}. <Day day={story.happened_on} long />.
          {dayOf(story.updated_at) !== story.happened_on && (
            <>
              {' '}
              Actualizada el <Day day={dayOf(story.updated_at)} long />.
            </>
          )}
        </p>
      </Heading>
      <Columns
        aside={
          <div className="space-y-7">
            {story.treatment && (
              <NotAdvice>
                <p>
                  <Link href="/tratamientos" className="link">
                    Otras decisiones sobre tratamientos
                  </Link>
                </p>
              </NotAdvice>
            )}
            {story.disagreement && (
              <Box title="Las fuentes no coinciden" tone="wash">
                <p>{story.disagreement}</p>
              </Box>
            )}
            {story.unknowns.length > 0 && (
              <section>
                <h2 className="mb-2 text-h2">Lo que no se sabe</h2>
                <ul className="list-[square] space-y-1.5 pl-5">
                  {story.unknowns.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </section>
            )}
            <section>
              <h2 className="mb-2 text-h2">Fuentes</h2>
              <ul>
                {sources.map((source) => (
                  <li key={source.id} className="border-t border-hair py-3">
                    <Outside href={source.url} lang={sourceOf(source.source)?.lang}>
                      {source.title}
                    </Outside>
                    <p className="font-sans text-small text-muted">
                      {sourceName(source.source)}, <Day day={dayOf(source.published_at)} />
                      {sourceOf(source.source)?.caveat && <span className="block">{sourceOf(source.source)?.caveat}</span>}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
            {process && (
              <section className="border-3 border-line p-5">
                <h2 className="text-h3">Es parte de un proceso que seguimos</h2>
                <p className="mt-2">
                  <Link href={`/seguimiento/${process.slug}`} className="link">
                    {process.title}
                  </Link>
                </p>
              </section>
            )}
            {(story.sensitive.includes('suicidio') || story.sensitive.includes('violencia')) && <HelpBox />}
          </div>
        }
      >
        <Choices
          label="Nivel de detalle"
          options={[
            { href: path, label: 'En claro', current: !forPros },
            { href: `${path}?para=profesionales`, label: 'Para profesionales', current: forPros },
          ]}
        />
        <div className="prose mt-6">
          {(forPros ? story.pro : story.plain).map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        {claims.length > 0 && (
          <details className="mt-8 max-w-text border-t border-hair pt-3">
            <summary className="min-h-11 py-2 font-sans font-bold">En qué se basa cada afirmación</summary>
            <dl className="mt-2 space-y-4">
              {claims.map((claim) => {
                const source = urlOf.get(claim.item_id);
                return (
                  <div key={claim.text}>
                    <dt>{claim.text}</dt>
                    <dd className="mt-1 border-l-3 border-hair pl-3 text-muted">
                      «<span lang={source && sourceOf(source.source)?.lang}>{claim.quote}</span>»,{' '}
                      {source && <Outside href={source.url}>{sourceName(source.source)}</Outside>}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </details>
        )}
        <p className="mt-8 max-w-text border-t border-hair pt-4 font-sans text-small text-muted">
          {story.reviewed_at ? (
            <>
              Escrita con IA a partir de las fuentes enlazadas. Revisada por un profesional de la salud el{' '}
              <Day day={dayOf(story.reviewed_at)} long />.
            </>
          ) : (
            'Escrita con IA a partir de las fuentes enlazadas, con controles automáticos. Todavía no la revisó un profesional de la salud.'
          )}{' '}
          <Link href={`/contacto?sobre=${encodeURIComponent(path)}`} className="link">
            ¿Ves un error? Avisanos
          </Link>
        </p>
      </Columns>
    </>
  );
}
