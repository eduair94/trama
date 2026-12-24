import type { Metadata } from 'next';
import Link from 'next/link';
import { Subscribe } from '@/components/chrome';
import { StoryList } from '@/components/story';
import { Choices, Heading, Page } from '@/components/ui';
import { PROFESSIONAL_TOPICS, TOPICS } from '@/lib/site';
import { findStories } from '@/lib/stories';

export const metadata: Metadata = {
  title: 'Para profesionales',
  description: 'Normativa, investigación, llamados y cursos de salud mental en Uruguay, con enlace al documento.',
  alternates: { canonical: '/profesionales' },
};

export default async function Professionals({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  const { tipo } = await searchParams;
  const topic = PROFESSIONAL_TOPICS.find((key) => key === tipo);
  const { stories, total } = findStories({ topics: topic ? [topic] : PROFESSIONAL_TOPICS, size: 40 });
  return (
    <>
      <Heading title="Para profesionales">
        <p>Normativa, investigación con autores en Uruguay, llamados y cursos. Con enlace directo al documento.</p>
        <p className="mt-2">
          <Link href="/tratamientos" className="link">
            Tratamientos: qué se autorizó, qué se cubre y quién puede indicarlo
          </Link>
        </p>
      </Heading>
      <Page className="py-8">
        <Choices
          label="Filtrar por tipo"
          options={[
            { href: '/profesionales', label: 'Todo', current: !topic },
            ...PROFESSIONAL_TOPICS.map((key) => ({ href: `/profesionales?tipo=${key}`, label: TOPICS[key].label, current: topic === key })),
          ]}
        />
        <div className="mt-5">
          {stories.length ? <StoryList stories={stories} /> : <p>Todavía no hay publicaciones de este tipo.</p>}
          {topic && total > stories.length && (
            <Link href={`/noticias?tema=${topic}`} className="inline-flex min-h-11 items-center font-sans font-bold link">
              Ver las {total}
            </Link>
          )}
        </div>
      </Page>
      <Subscribe edition="profesional" />
    </>
  );
}
