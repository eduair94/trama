import { articlePath, CATEGORIES, type ArticleCard } from '@/lib/articles';
import { Day, Entries, Entry, Section, Small, TitleLink } from '../ui';

export const ArticleList = ({ articles, level = 3 }: { articles: ArticleCard[]; level?: 2 | 3 }) => (
  <Entries two>
    {articles.map((article) => (
      <Entry key={article.slug}>
        <TitleLink href={articlePath(article.slug)} level={level} prefetch={false}>
          {article.heading}
        </TitleLink>
        <p>{article.description}</p>
        <Small muted>
          {CATEGORIES[article.category].label}. Revisada el <Day day={article.checked_on} />.
        </Small>
      </Entry>
    ))}
  </Entries>
);

/** At the end of a page that some article names, or nothing. */
export const MoreToRead = ({ articles }: { articles: ArticleCard[] }) =>
  articles.length > 0 && (
    <Section id="para-leer" title="Para leer más">
      <ArticleList articles={articles} />
    </Section>
  );
