import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Follow } from '@/components/account';
import { ListLinks } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { StoryList } from '@/components/story';
import { Filters } from '@/components/filters';
import { Body, Heading, Inside, Pager, Small } from '@/components/ui';
import { chosenFrom, given, listOf, lone, withFilters, wordsFrom, type Question } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';
import { TOPICS, topicKeys } from '@/lib/site';
import { pageOf, type Search } from '@/lib/requests';
import { findStories } from '@/lib/stories';
import { plural } from '@/lib/text';

const TOPIC_QUESTION: Question = {
  name: 'tema',
  title: 'Tema',
  none: 'Todos los temas',
  groups: [{ options: topicKeys.map((value) => ({ value, label: TOPICS[value].label })) }],
};
const filtersFrom = ({ tema, q }: Awaited<Search>) => given({ tema: chosenFrom(tema, topicKeys), q: wordsFrom(q) });
const addressOf = (filters: ReturnType<typeof filtersFrom>, page = 1) => withFilters('/noticias', filters, page);

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const search = await searchParams;
  const { tema, q } = filtersFrom(search);
  const page = pageOf(search.pagina);
  if (q) return pageMetadata('/noticias', { title: `«${q}» en noticias`, index: false });
  const topic = lone(tema);
  // Several topics together are one of too many mixes to be a page of their own.
  if (tema && !topic) return pageMetadata('/noticias', { index: false });
  const label = topic && TOPICS[topic].label;
  const part = page > 1 ? `, página ${page}` : '';
  return pageMetadata('/noticias', {
    // Each page of the list holds other stories, so each one is its own address for a search engine.
    canonical: addressOf(given({ tema, q: undefined }), page),
    index: findStories({ topics: listOf(tema), size: 1 }).total > 0,
    title: `${label ? `${label}: noticias de salud mental` : PAGES['/noticias'].title}${part}`,
    ...(label && { description: `${label}: hechos sobre salud mental en Uruguay, con enlaces a todas las fuentes.` }),
  });
}

export default async function News({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const filters = filtersFrom(search);
  const page = pageOf(search.pagina);
  const { stories, total, pages } = findStories({ topics: listOf(filters.tema), words: filters.q, page });
  // Not `notFound()`: from here it sends an empty document, blank without JavaScript.
  if (page > pages) redirect(addressOf(filters, pages));
  const topic = lone(filters.tema);
  return (
    <>
      <Heading path={addressOf(given({ tema: filters.tema, q: undefined }), page)} title="Noticias">
        <p>Un hecho, una nota, aunque lo cuenten varios medios. Siempre con sus fuentes.</p>
        <Small>
          <Inside href="/tratamientos" alone>
            Qué se decidió sobre tratamientos
          </Inside>
        </Small>
      </Heading>
      <Body>
        <Filters
          action="/noticias"
          filters={filters}
          addressOf={addressOf}
          search={{ label: 'Buscar en las noticias', example: 'Vilardebó, presupuesto, ley…' }}
          questions={[TOPIC_QUESTION]}
        />
        {topic && (
          <div className="mt-4">
            <Follow kind="tema" id={topic} path={addressOf({ tema: topic, q: undefined })}>
              Seguir este tema
            </Follow>
          </div>
        )}
        <Small muted role="status" className="my-4">
          {plural(total, 'nota', 'notas')}
          {filters.q && ` con «${filters.q}»`}
        </Small>
        {stories.length ? (
          <StoryList stories={stories} two />
        ) : (
          <p className="max-w-text">
            No hay notas con ese filtro. <Inside href="/noticias">Ver todas</Inside>
          </p>
        )}
        <Pager page={page} pages={pages} href={(to) => addressOf(filters, to)} />
        <ListLinks
          summary="Noticias por tema"
          className="mt-6"
          links={topicKeys.map((tema) => ({ href: addressOf({ tema, q: undefined }), label: TOPICS[tema].label }))}
        />
      </Body>
      <Subscribe />
    </>
  );
}
