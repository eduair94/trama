import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SearchForm } from '@/components/forms';
import { CatalogBox, WorkList } from '@/components/research';
import { Choices, Columns, Details, Heading, Inside, Pager, Small } from '@/components/ui';
import { AGES, FORMATS, GROUPS, METHODS, THEMES } from '@/content/research-vocabulary';
import { pageMetadata } from '@/lib/metadata';
import { pageOf, type Search } from '@/lib/requests';
import { findWorks, tally, workFilters, WORKS, worksAddress, type WorkFilters } from '@/lib/research';
import { plural } from '@/lib/text';

const SIZE = 25;

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const search = await searchParams;
  return pageMetadata('/investigacion/trabajos', { index: !Object.keys(workFilters(search)).length && pageOf(search.pagina) === 1 });
}

const DEPARTMENTS = Object.fromEntries(
  tally(WORKS, (work) => work.departments)
    .map(([name]) => [name, name])
    .sort(([a = ''], [b = '']) => a.localeCompare(b, 'es')),
);
const labels = (list: Record<string, string | { label: string }>) =>
  Object.fromEntries(Object.entries(list).map(([key, value]) => [key, typeof value === 'string' ? value : value.label]));
const QUESTIONS: { name: keyof WorkFilters; title: string; options: Record<string, string> }[] = [
  { name: 'tema', title: 'Tema', options: labels(THEMES) },
  { name: 'formato', title: 'Tipo de trabajo', options: FORMATS },
  { name: 'edad', title: 'Edad estudiada', options: AGES },
  { name: 'grupo', title: 'Grupo estudiado', options: GROUPS },
  { name: 'metodo', title: 'Método', options: METHODS },
  { name: 'depto', title: 'Departamento', options: DEPARTMENTS },
];

export default async function Works({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const filters = workFilters(search);
  const { q, ...chosen } = filters;
  const works = findWorks(filters);
  const page = pageOf(search.pagina);
  const pages = Math.max(1, Math.ceil(works.length / SIZE));
  if (page > pages) notFound();
  return (
    <>
      <Heading title="Tesis y artículos sobre salud mental en Uruguay" tone="black">
        <p>Cada título lleva al trabajo original. La frase de abajo dice qué estudia, no qué concluye.</p>
      </Heading>
      <Columns aside={<CatalogBox />}>
        <SearchForm action="/investigacion/trabajos" label="Buscar por título, autor o revista" words={q} keep={chosen} />
        {QUESTIONS.map(({ name, title, options }) => {
          const value = filters[name];
          return (
            <Details key={name} summary={value ? `${title}: ${options[value]}` : title}>
              <Choices
                label={title}
                options={[['', 'Todo'], ...Object.entries(options)].map(([key = '', label = '']) => ({
                  href: worksAddress({ ...filters, [name]: key }),
                  label,
                  current: (value ?? '') === key,
                }))}
              />
            </Details>
          );
        })}
        <Small muted role="status" className="my-4 border-t border-hair pt-4">
          {plural(works.length, 'trabajo', 'trabajos')}, del más nuevo al más antiguo.{' '}
          {Object.keys(filters).length > 0 && <Inside href="/investigacion/trabajos">Quitar los filtros</Inside>}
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
