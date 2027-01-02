import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ArticleList } from '@/components/articles/list';
import { HelpBox } from '@/components/blocks';
import { MoreHelp, NotDiagnosis } from '@/components/about-health';
import { Choices, Columns, Heading, Inside, Pager, Section } from '@/components/ui';
import { CATEGORIES, categoryKeys, countByCategory, findArticles, type Category } from '@/lib/articles';
import { withFilters } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import { one, pageOf, type Search } from '@/lib/requests';

const categoryFrom = (word: string): Category | undefined => categoryKeys.find((key) => key === word);
const addressOf = (category: Category | undefined, page = 1) => withFilters('/temas', { sobre: category }, page);

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const { sobre, pagina } = await searchParams;
  const category = categoryFrom(one(sobre));
  return pageMetadata('/temas', {
    canonical: addressOf(category, pageOf(pagina)),
    ...(category && {
      title: CATEGORIES[category].title,
      description: `${CATEGORIES[category].about} Temas de salud mental explicados para Uruguay, con sus fuentes.`,
    }),
  });
}

export default async function Articles({ searchParams }: { searchParams: Search }) {
  const { sobre, pagina } = await searchParams;
  const category = categoryFrom(one(sobre));
  const page = pageOf(pagina);
  const { articles, pages } = findArticles({ category, page });
  if (page > pages) redirect(addressOf(category, pages));
  const counts = countByCategory();
  return (
    <>
      <Heading
        path={addressOf(category, page)}
        title={category ? CATEGORIES[category].title : 'Temas de salud mental, explicados'}
        symbol="libro"
      >
        <p>
          {category
            ? CATEGORIES[category].about
            : 'Respuestas a lo que la gente busca en Uruguay: a quién consultar, qué hacer y qué te corresponde.'}
        </p>
        <p>Cada página dice de dónde sale lo que cuenta. Sumamos temas nuevos todos los días.</p>
        <p>
          También podés ver <Inside href="/indice">la lista completa, de la A a la Z</Inside>.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <HelpBox />
            <MoreHelp />
            <NotDiagnosis about="/temas" />
          </>
        }
      >
        {counts.size > 1 && (
          <Choices
            label="Sobre qué"
            options={[
              { href: addressOf(undefined), label: 'Todos', current: !category },
              ...categoryKeys
                .filter((key) => counts.has(key))
                .map((key) => ({ href: addressOf(key), label: CATEGORIES[key].label, current: key === category })),
            ]}
          />
        )}
        <Section id="lista" title={category ? CATEGORIES[category].label : 'Los más nuevos'} className="mt-6 first:mt-0">
          {articles.length ? (
            <ArticleList articles={articles} />
          ) : (
            <p>
              No hay nada en esta página. <Inside href="/temas">Mirá todos los temas</Inside>.
            </p>
          )}
          <Pager page={page} pages={pages} href={(next) => addressOf(category, next)} />
        </Section>
      </Columns>
    </>
  );
}
