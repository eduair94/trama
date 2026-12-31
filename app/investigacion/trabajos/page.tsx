import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Filters } from '@/components/filters';
import { CatalogBox, WorkList } from '@/components/research';
import { Columns, Heading, Pager, Small } from '@/components/ui';
import { AGES, AUDIENCES, CONTRIBUTIONS, FORMATS, GROUPS, METHODS, THEMES } from '@/content/research-vocabulary';
import { choicesOf, namesOf, type Choice, type Question } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import { PRACTICE_QUESTION } from '@/lib/practice';
import { pageOf, type Search } from '@/lib/requests';
import { DEPARTMENTS, findWorks, workFilters, worksAddress, type WorkFilters } from '@/lib/research';
import { plural } from '@/lib/text';

const SIZE = 25;

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const search = await searchParams;
  return pageMetadata('/investigacion/trabajos', { index: !Object.keys(workFilters(search)).length && pageOf(search.pagina) === 1 });
}

const labels = (list: Record<string, { label: string }>) =>
  Object.fromEntries(Object.entries(list).map(([key, { label }]) => [key, label]));
const question = (name: keyof WorkFilters, title: string, none: string, options: Choice[]): Question => ({
  name,
  title,
  none,
  groups: [{ options }],
});
const QUESTIONS = [
  question('tema', 'Tema', 'Todos los temas', choicesOf(labels(THEMES))),
  question('aporte', 'Aporte', 'Cualquiera', choicesOf(labels(CONTRIBUTIONS))),
  question('sirve', 'A quién le sirve', 'A cualquiera', choicesOf(AUDIENCES)),
  question('formato', 'Tipo', 'Todos los tipos', choicesOf(FORMATS)),
  question('edad', 'Edad', 'Cualquier edad', choicesOf(AGES)),
  question('grupo', 'Grupo', 'Cualquier grupo', choicesOf(GROUPS)),
  question('metodo', 'Método', 'Cualquier método', choicesOf(METHODS)),
  question('depto', 'Departamento', 'Todo el país', namesOf(DEPARTMENTS)),
];

export default async function Works({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const filters = workFilters(search);
  const works = findWorks(filters);
  const page = pageOf(search.pagina);
  const pages = Math.max(1, Math.ceil(works.length / SIZE));
  // Not `notFound()`: from here it sends an empty document, blank without JavaScript.
  if (page > pages) redirect(worksAddress(filters, pages));
  return (
    <>
      <Heading
        title="Tesis y artículos sobre salud mental en Uruguay"
        trail={{ section: '/investigacion', label: 'Investigación', path: '/investigacion/trabajos' }}
        tone="black"
      >
        <p>Cada título lleva a su página: qué encontró, qué aporta y hasta dónde llega. Desde ahí se abre el trabajo original.</p>
      </Heading>
      <Columns aside={<CatalogBox />}>
        <Filters
          action="/investigacion/trabajos"
          filters={filters}
          addressOf={worksAddress}
          search={{ label: 'Título, autor o revista', example: 'Esquizofrenia, liceos, Vilardebó…' }}
          // Only for who comes from an action: all of them are too many to choose here, and on a phone the list would start too low.
          questions={filters.accion ? [PRACTICE_QUESTION, ...QUESTIONS] : QUESTIONS}
        />
        <Small muted role="status" className="my-4 border-t border-hair pt-4">
          {plural(works.length, 'trabajo', 'trabajos')}, del más nuevo al más antiguo.
        </Small>
        {works.length ? (
          <WorkList works={works.slice((page - 1) * SIZE, page * SIZE)} level={2} />
        ) : (
          <p className="max-w-text">Ningún trabajo del catálogo cumple todo eso. Probá con menos filtros o con otra palabra.</p>
        )}
        <Pager page={page} pages={pages} href={(to) => worksAddress(filters, to)} />
      </Columns>
    </>
  );
}
