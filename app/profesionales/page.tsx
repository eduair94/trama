import { Subscribe } from '@/components/chrome';
import { StoryList } from '@/components/story';
import { Body, Filter, Heading, Inside } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';
import { PROFESSIONAL_TOPICS, TOPICS } from '@/lib/site';
import { findStories } from '@/lib/stories';

export const metadata = staticMetadata('/profesionales');

export default async function Professionals({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  const { tipo } = await searchParams;
  const topic = PROFESSIONAL_TOPICS.find((key) => key === tipo);
  const { stories, total } = findStories({ topics: topic ? [topic] : PROFESSIONAL_TOPICS, size: 40 });
  return (
    <>
      <Heading title="Para profesionales">
        <p>Normativa, investigación con autores en Uruguay, llamados y cursos. Con enlace directo al documento.</p>
        <p>
          <Inside href="/tratamientos">Tratamientos: qué se autorizó, qué se cubre y quién puede indicarlo</Inside>
        </p>
        <p>
          <Inside href="/profesionales/salud-mental">Cómo está la salud mental de quienes trabajan en salud</Inside>
        </p>
        <p>
          <Inside href="/guia#profesional">Internación, recetas y registros: qué pide la norma</Inside>
        </p>
        <p>
          <Inside href="/servicios">Servicios para derivar o coordinar</Inside>
        </p>
        <p>
          <Inside href="/investigacion/que-falta">
            Qué falta investigar: preguntas abiertas, qué estudio las respondería y quién tiene los datos
          </Inside>
        </p>
        <p>
          <Inside href="/apps">Apps para proponer a pacientes, con sus estudios</Inside>
        </p>
      </Heading>
      <Body>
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
