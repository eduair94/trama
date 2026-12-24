import type { Metadata } from 'next';
import Link from 'next/link';
import { Subscribe } from '@/components/chrome';
import { StoryList } from '@/components/story';
import { Button, Choices, Heading, input, Page } from '@/components/ui';
import { isTopic, TOPICS, topicKeys } from '@/lib/site';
import { findStories } from '@/lib/stories';
import { plural } from '@/lib/text';

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? '';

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
  return {
    title: words ? `«${words}» en noticias` : isTopic(topic) ? `Noticias: ${TOPICS[topic].label}` : 'Noticias',
    description: 'Hechos sobre salud mental en Uruguay, con enlaces a todas las fuentes.',
    alternates: { canonical: isTopic(topic) ? href(topic, '') : '/noticias' },
    robots: words ? { index: false } : undefined,
  };
}

export default async function News({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const topic = isTopic(one(search.tema)) ? one(search.tema) : '';
  const words = one(search.q).trim().slice(0, 80);
  const page = Math.min(500, Math.max(1, Math.floor(Number(one(search.pagina))) || 1));
  const { stories, total, pages } = findStories({ topics: isTopic(topic) ? [topic] : [], words, page });
  return (
    <>
      <Heading title="Noticias">
        <p>Un hecho, una nota, aunque lo cuenten varios medios. Siempre con sus fuentes.</p>
      </Heading>
      <Page className="py-8">
        <form action="/noticias" role="search" className="mb-5 flex max-w-text flex-wrap items-end gap-2">
          <div className="min-w-0 grow">
            <label htmlFor="q" className="mb-1 block font-bold">
              Buscar en las noticias
            </label>
            <input id="q" name="q" type="search" defaultValue={words} maxLength={80} className={input} />
          </div>
          {topic && <input type="hidden" name="tema" value={topic} />}
          <Button strong className="min-h-12">
            Buscar
          </Button>
        </form>
        <Choices
          label="Filtrar por tema"
          options={[
            { href: href('', words), label: 'Todo', current: !topic },
            ...topicKeys.map((key) => ({ href: href(key, words), label: TOPICS[key].label, current: topic === key })),
          ]}
        />
        <p role="status" className="my-4 font-sans text-small text-muted">
          {plural(total, 'nota', 'notas')}
          {words && ` con «${words}»`}
        </p>
        {stories.length ? (
          <StoryList stories={stories} />
        ) : (
          <p className="max-w-text">
            No hay notas con ese filtro.{' '}
            <Link href="/noticias" className="link">
              Ver todas
            </Link>
          </p>
        )}
        {pages > 1 && (
          <nav aria-label="Páginas" className="mt-6 flex flex-wrap items-center gap-4 border-t border-hair pt-5 font-sans">
            {page > 1 && (
              <Link rel="prev" href={href(topic, words, page - 1)} className="inline-flex min-h-11 items-center font-bold link">
                Más nuevas
              </Link>
            )}
            <span>
              Página {page} de {pages}
            </span>
            {page < pages && (
              <Link rel="next" href={href(topic, words, page + 1)} className="inline-flex min-h-11 items-center font-bold link">
                Más antiguas
              </Link>
            )}
          </nav>
        )}
      </Page>
      <Subscribe />
    </>
  );
}
