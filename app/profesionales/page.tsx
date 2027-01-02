import { Doors } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { Filters } from '@/components/filters';
import { StoryList } from '@/components/story';
import { Body, Heading, Inside } from '@/components/ui';
import { articlePath, articlesAbout } from '@/lib/articles';
import { chosenFrom, given, listOf, withFilters, type Question } from '@/lib/filters';
import { staticMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import { PROFESSIONAL_TOPICS, TOPICS } from '@/lib/site';
import { findStories } from '@/lib/stories';

const DOORS = [
  ['/trabajo', 'Trabajo', 'Llamados y suplencias en salud mental, con aviso por correo.'],
  ['/tratamientos', 'Tratamientos', 'Qué se autorizó, qué se cubre y quién puede indicarlo.'],
  ['/profesionales/novedades', 'Tratamientos nuevos', 'Medicamentos, equipos y normas recientes, y cómo están en Uruguay.'],
  ['/tratamientos/medicamentos', 'Medicamentos', 'Cuáles figuran en la lista del MSP, quién los indica y cuáles se usan más.'],
  ['/guia#profesional', 'Qué pide la norma', 'Internación, recetas y registros.'],
  ['/servicios', 'Servicios', 'Para derivar o coordinar.'],
  ['/profesionales/salud-mental', 'La salud mental de quienes trabajan en salud', 'Cómo está, según los estudios.'],
  ['/investigacion/que-falta', 'Qué falta investigar', 'Preguntas abiertas, qué estudio las respondería y quién tiene los datos.'],
  ['/apps', 'Apps', 'Para proponer a pacientes, con sus estudios.'],
  ['/investigacion/ia', 'Inteligencia artificial', 'Qué se probó, qué preguntar antes de usarla y una calculadora.'],
  ['/profesionales/aportar', 'Aportá lo que sabés', 'Una corrección, un servicio que falta, tu tesis o un curso.'],
  ['/profesionales/revisar', 'Ayudanos a revisar', 'Leé una página y decinos qué está mal o puede hacer daño.'],
  ['/recursos', 'Webs y recursos', 'Páginas oficiales, observatorios, estudios y redes.'],
] as const;

export const metadata = staticMetadata('/profesionales');

const TOPIC_QUESTION: Question = {
  name: 'tipo',
  title: 'Tipo',
  none: 'Todo',
  groups: [{ options: PROFESSIONAL_TOPICS.map((value) => ({ value, label: TOPICS[value].label })) }],
};

export default async function Professionals({ searchParams }: { searchParams: Search }) {
  const { tipo } = await searchParams;
  const filters = given({ tipo: chosenFrom(tipo, PROFESSIONAL_TOPICS) });
  const topics = listOf(filters.tipo);
  const articles = articlesAbout('/profesionales').map(
    ({ slug, heading, description }) => [articlePath(slug), heading, description] as const,
  );
  const { stories, total } = findStories({ topics: topics.length ? topics : PROFESSIONAL_TOPICS, size: 40 });
  return (
    <>
      <Heading path="/profesionales" title="Para profesionales">
        <p>Normativa, investigación con autores en Uruguay, llamados y cursos. Con enlace directo al documento.</p>
      </Heading>
      <Body>
        <Doors level={2} doors={[...DOORS, ...articles]} three className="mb-5" />
        <Filters
          action="/profesionales"
          filters={filters}
          addressOf={(chosen) => withFilters('/profesionales', chosen)}
          questions={[TOPIC_QUESTION]}
        />
        <div className="stack">
          {stories.length ? <StoryList stories={stories} /> : <p>Todavía no hay publicaciones de este tipo.</p>}
          {topics.length > 0 && total > stories.length && (
            <Inside href={withFilters('/noticias', { tema: filters.tipo })} alone strong>
              Ver las {total}
            </Inside>
          )}
        </div>
      </Body>
      <Subscribe edition="profesional" />
    </>
  );
}
