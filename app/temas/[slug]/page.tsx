import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Blocks } from '@/components/articles/blocks';
import { ArticleList } from '@/components/articles/list';
import { Rich } from '@/components/articles/rich';
import { HelpBox, PageIndex, Part, Report, Ways } from '@/components/blocks';
import { MoreHelp, NotDiagnosis } from '@/components/about-health';
import { AboutMedicineLinks } from '@/components/medicine';
import { Bullets, Columns, Day, Footnote, Heading, JsonLd, Outside, Section, Small } from '@/components/ui';
import { articleBySlug, articleMovedTo, articlePath, findArticles } from '@/lib/articles';
import { longDate } from '@/lib/dates';
import { linkingMedicines } from '@/lib/medicine-pages';
import { pageMetadata } from '@/lib/metadata';
import { titleOfPage } from '@/lib/search';
import { articleData } from '@/lib/structured';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = articleBySlug((await params).slug);
  if (!article) return { title: 'No encontramos ese tema' };
  return pageMetadata(articlePath(article.slug), {
    title: article.title,
    description: article.description,
    article: { published: article.publishedOn, modified: article.checkedOn },
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) {
    const moved = articleMovedTo(slug);
    if (moved) permanentRedirect(articlePath(moved));
    notFound();
  }
  const path = articlePath(slug);
  const { sources, unknowns = [], updates = [] } = article;
  const { sections, some } = linkingMedicines(article.sections);
  const numbers = new Map(sources.map(({ id }, index) => [id, index + 1]));
  const names = new Map(sources.map(({ id, name }) => [id, name]));
  const others = findArticles({ category: article.category, size: 5 }).articles.filter((other) => other.slug !== slug);
  const ways = article.related.flatMap((href) => {
    const title = titleOfPage(href);
    return title ? [[href, title] as const] : [];
  });
  return (
    <>
      <JsonLd
        data={articleData({
          type: 'Article',
          path,
          title: article.heading,
          summary: article.description,
          published: article.publishedOn,
          modified: article.checkedOn,
          sources: sources.map(({ url }) => url),
        })}
      />
      <Heading title={article.heading} trail={{ section: '/temas', label: 'Temas', path }}>
        {article.summary.map((text) => (
          <p key={text}>
            <Rich numbers={numbers}>{text}</Rich>
          </p>
        ))}
        <Small>
          Publicada el <Day day={article.publishedOn} long />. Fuentes leídas el <Day day={article.checkedOn} long />.
        </Small>
      </Heading>
      <Columns
        first={
          <>
            <PageIndex sections={{ ...Object.fromEntries(sections.map(({ id, title }) => [id, title])), fuentes: 'Fuentes' }} />
            {article.sensitive && <HelpBox />}
          </>
        }
        aside={
          <>
            {!article.sensitive && <HelpBox />}
            {ways.length > 0 && <Ways title="Seguir en Trama" ways={ways} />}
            <MoreHelp />
            <NotDiagnosis about={path} />
          </>
        }
      >
        {sections.map(({ id, title, blocks }) => (
          <Section key={id} id={id} title={title}>
            <Blocks blocks={blocks} numbers={numbers} names={names} />
          </Section>
        ))}
        {some && <AboutMedicineLinks />}
        {unknowns.length > 0 && (
          <Section id="falta" title="Qué no encontramos">
            <Bullets
              items={unknowns.map((text) => (
                <Rich key={text} numbers={numbers}>
                  {text}
                </Rich>
              ))}
            />
          </Section>
        )}
        <Section id="fuentes" title="Fuentes">
          <ol className="max-w-text list-decimal space-y-3 pl-6">
            {sources.map((source) => (
              <li key={source.id} id={`fuente-${source.id}`}>
                <Outside href={source.url} lang={source.lang}>
                  {source.name}
                </Outside>
                <Small muted>
                  {source.by}. Leída el <Day day={source.readOn} />.
                </Small>
              </li>
            ))}
          </ol>
        </Section>
        {others.length > 0 && (
          <Section id="seguir" title="Otros temas">
            <ArticleList articles={others.slice(0, 4)} />
          </Section>
        )}
        <Part id="cambios" title="Qué cambió en esta página" items={updates.map(({ on, what }) => `${longDate(on)}. ${what}`)} />
        <Footnote>
          Escrita con IA a partir de las fuentes enlazadas, con controles automáticos: cada cifra está en una cita textual de su fuente.
          Todavía no la revisó un profesional de la salud. <Report about={path}>¿Ves un error? Avisanos</Report>
        </Footnote>
      </Columns>
    </>
  );
}
