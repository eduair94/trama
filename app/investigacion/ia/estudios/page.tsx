import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AI_TRAIL, AiPages, MapBox, StudyList, TestedLegend } from '@/components/ai';
import { Filters } from '@/components/filters';
import { Columns, Heading, Inside, Pager, Small } from '@/components/ui';
import {
  ABOUT,
  CONDITIONS,
  findStudies,
  KINDS,
  LOOKS,
  MARKS,
  STUDIES,
  STUDIES_PATH,
  studiesAddress,
  studyFilters,
  TESTED,
  type StudyFilters,
} from '@/lib/ai-studies';
import { choicesOf, type Question } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import { pageOf, type Search } from '@/lib/requests';
import { plural, thousands } from '@/lib/text';

const SIZE = 25;

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const search = await searchParams;
  return pageMetadata(STUDIES_PATH, { index: !Object.keys(studyFilters(search)).length && pageOf(search.pagina) === 1 });
}

const question = (name: keyof StudyFilters, title: string, none: string, options: Record<string, string>): Question => ({
  name,
  title,
  none,
  groups: [{ options: choicesOf(options) }],
});
const QUESTIONS = [
  question('que', 'Tecnología', 'Cualquiera', ABOUT),
  question('mira', 'Qué mira', 'Cualquier cosa', LOOKS),
  question('condicion', 'Condición', 'Cualquiera', CONDITIONS),
  question('tipo', 'Tipo', 'Todos los tipos', KINDS),
  question('prueba', 'Cómo se probó', 'De cualquier forma', TESTED),
  question('marca', 'Además', 'Nada más', MARKS),
];

export default async function Studies({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const filters = studyFilters(search);
  const studies = findStudies(filters);
  const page = pageOf(search.pagina);
  const pages = Math.max(1, Math.ceil(studies.length / SIZE));
  // Not `notFound()`: from here it sends an empty document, blank without JavaScript.
  if (page > pages) redirect(studiesAddress(filters, pages));
  return (
    <>
      <Heading title="Estudios de IA que mira y de realidad aumentada" trail={{ ...AI_TRAIL, path: STUDIES_PATH }} tone="black">
        <p>
          Son {thousands(STUDIES.length)} trabajos de PubMed sobre salud mental, de todo el mundo. Cada título abre su resumen original,
          casi siempre en inglés.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <MapBox>
              <p>
                <Inside href="/investigacion/ia/estudios.csv" alone download>
                  Descargar la lista (CSV)
                </Inside>
              </p>
            </MapBox>
            <AiPages current={STUDIES_PATH} />
          </>
        }
      >
        <Filters
          action={STUDIES_PATH}
          filters={filters}
          addressOf={studiesAddress}
          search={{ label: 'Título, primer autor o revista', example: 'eye tracking, Dawson…' }}
          questions={QUESTIONS}
        />
        <div className="stack my-4 border-t border-hair pt-4">
          <Small muted role="status">
            {plural(studies.length, 'trabajo', 'trabajos')}, del más nuevo al más antiguo.
          </Small>
          <TestedLegend />
        </div>
        {studies.length ? (
          <StudyList studies={studies.slice((page - 1) * SIZE, page * SIZE)} />
        ) : (
          <p className="max-w-text">Ningún trabajo cumple todo eso. Probá con menos filtros o con otra palabra en inglés.</p>
        )}
        <Pager page={page} pages={pages} href={(to) => studiesAddress(filters, to)} />
      </Columns>
    </>
  );
}
