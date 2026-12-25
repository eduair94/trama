import { Doors } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { StoryList } from '@/components/story';
import { Body, Filter, Heading, Inside } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';
import { PROFESSIONAL_TOPICS, TOPICS } from '@/lib/site';
import { findStories } from '@/lib/stories';

const DOORS = [
  ['/tratamientos', 'Tratamientos', 'Qué se autorizó, qué se cubre y quién puede indicarlo.'],
  ['/guia#profesional', 'Qué pide la norma', 'Internación, recetas y registros.'],
  ['/servicios', 'Servicios', 'Para derivar o coordinar.'],
  ['/profesionales/salud-mental', 'La salud mental de quienes trabajan en salud', 'Cómo está, según los estudios.'],
  ['/investigacion/que-falta', 'Qué falta investigar', 'Preguntas abiertas, qué estudio las respondería y quién tiene los datos.'],
  ['/apps', 'Apps', 'Para proponer a pacientes, con sus estudios.'],
  ['/recursos', 'Webs y recursos', 'Páginas oficiales, observatorios, estudios y redes.'],
] as const;

export const metadata = staticMetadata('/profesionales');

export default async function Professionals({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  const { tipo } = await searchParams;
  const topic = PROFESSIONAL_TOPICS.find((key) => key === tipo);
  const { stories, total } = findStories({ topics: topic ? [topic] : PROFESSIONAL_TOPICS, size: 40 });
  return (
    <>
      <Heading title="Para profesionales">
        <p>Normativa, investigación con autores en Uruguay, llamados y cursos. Con enlace directo al documento.</p>
      </Heading>
      <Body>
        <Doors level={2} doors={DOORS} className="mb-10 sm:grid-cols-2 lg:grid-cols-3" />
        <Filter
          bare
          title="Tipo"
          options={[
            { href: '/profesionales', label: 'Todo', current: !topic },
            ...PROFESSIONAL_TOPICS.map((key) => ({ href: `/profesionales?tipo=${key}`, label: TOPICS[key].label, current: topic === key })),
          ]}
        />
        <div className="mt-5">
          {stories.length ? <StoryList stories={stories} /> : <p>Todavía no hay publicaciones de este tipo.</p>}
          {topic && total > stories.length && (
            <Inside href={`/noticias?tema=${topic}`} alone strong>
              Ver las {total}
            </Inside>
          )}
        </div>
      </Body>
      <Subscribe edition="profesional" />
    </>
  );
}
