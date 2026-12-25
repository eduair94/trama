import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Follow } from '@/components/account';
import { Subscribe } from '@/components/chrome';
import { StoryList } from '@/components/story';
import { SearchForm } from '@/components/forms';
import { Body, Filter, Heading, Inside, Pager, Small } from '@/components/ui';
import { pageMetadata } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';
import { isTopic, TOPICS, topicKeys } from '@/lib/site';
import { one, pageOf, type Search } from '@/lib/requests';
import { findStories } from '@/lib/stories';
import { plural } from '@/lib/text';

const href = (topic: string, words: string, page = 1) => {
  const query = new URLSearchParams();
  if (topic) query.set('tema', topic);
  if (words) query.set('q', words);
  if (page > 1) query.set('pagina', String(page));
  return `/noticias${query.size ? `?${query}` : ''}`;
};

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const search = await searchParams;
  const topic = one(search.tema);
  const words = one(search.q).slice(0, 80);
  const page = pageOf(search.pagina);
  if (words) return pageMetadata('/noticias', { title: `«${words}» en noticias`, index: false });
  const label = isTopic(topic) && TOPICS[topic].label;
  const part = page > 1 ? `, página ${page}` : '';
  return pageMetadata('/noticias', {
    // Each page of the list holds other stories, so each one is its own address for a search engine.
    canonical: href(label ? topic : '', '', page),
    index: findStories({ topics: isTopic(topic) ? [topic] : [], size: 1 }).total > 0,
    title: `${label ? `${label}: noticias de salud mental` : PAGES['/noticias'].title}${part}`,
    ...(label && { description: `${label}: hechos sobre salud mental en Uruguay, con enlaces a todas las fuentes.` }),
  });
}

export default async function News({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const topic = isTopic(one(search.tema)) ? one(search.tema) : '';
  const words = one(search.q).trim().slice(0, 80);
  const page = pageOf(search.pagina);
  const { stories, total, pages } = findStories({ topics: isTopic(topic) ? [topic] : [], words, page });
  if (page > pages) notFound();
  return (
    <>
      <Heading title="Noticias">
        <p>Un hecho, una nota, aunque lo cuenten varios medios. Siempre con sus fuentes.</p>
        <Small>
          <Inside href="/tratamientos" alone>
            Qué se decidió sobre tratamientos
          </Inside>
        </Small>
      </Heading>
      <Body>
        <SearchForm action="/noticias" label="Buscar en las noticias" words={words} keep={{ tema: topic }} />
        <Filter
          bare
          title="Tema"
          options={[
            { href: href('', words), label: 'Todo', current: !topic },
            ...topicKeys.map((key) => ({ href: href(key, words), label: TOPICS[key].label, current: topic === key })),
          ]}
        />
        {isTopic(topic) && (
          <div className="mt-4">
            <Follow kind="tema" id={topic} path={href(topic, '')}>
              Seguir este tema
            </Follow>
          </div>
        )}
        <Small muted role="status" className="my-4">
          {plural(total, 'nota', 'notas')}
          {words && ` con «${words}»`}
        </Small>
        {stories.length ? (
          <StoryList stories={stories} className="lg:grid-cols-2" />
        ) : (
          <p className="max-w-text">
            No hay notas con ese filtro. <Inside href="/noticias">Ver todas</Inside>
          </p>
        )}
        <Pager page={page} pages={pages} href={(to) => href(topic, words, to)} />
      </Body>
      <Subscribe />
    </>
  );
}
