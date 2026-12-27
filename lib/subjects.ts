import { ALSO_NAMED, PAGE_NAMES } from '@/content/also-named';
import { BENEFITS } from '@/content/benefits';
import { CONCERNS } from '@/content/concerns';
import { SITUATIONS } from '@/content/situations';
import { allArticles, articlePath } from './articles';
import { pathOf } from './concerns';
import { guidePath } from './situations';
import { plain } from './text';

/** A line of the index from A to Z. `within`: what its page is called, when the reader knows it by another name. */
export interface Subject {
  href: string;
  name: string;
  within?: string;
}

const written: Subject[] = [
  ...CONCERNS.map((concern) => ({ href: pathOf(concern), name: concern.name })),
  ...SITUATIONS.map((situation) => ({ href: guidePath(situation), name: situation.name })),
  ...BENEFITS.map(({ slug, name }) => ({ href: `/beneficios/${slug}`, name })),
  ...Object.entries(PAGE_NAMES).map(([href, name]) => ({ href, name })),
];
const nameOf = new Map(written.map(({ href, name }) => [href, name]));
const alsoNamed: Subject[] = Object.entries(ALSO_NAMED).flatMap(([href, names]) =>
  names.map((name) => ({ href, name, within: nameOf.get(href.replace(/#.*/, '')) })),
);

/** "Sertralina: para qué sirve…" is under its subject; a heading without one, whole. */
const subjectOf = (heading: string) => heading.split(':')[0]!.trim();
/** The place of a letter in the page. */
export const letterId = (letter: string) => `letra-${letter.toLowerCase()}`;
const letterOf = (name: string) => (plain(name).match(/[a-z]/)?.[0] ?? 'a').toUpperCase();

/** Every subject with a page, by letter. The ones of /temas come while the site runs, so this is read each time. */
export function subjectsByLetter(): [letter: string, subjects: Subject[]][] {
  const articles = allArticles().map(({ slug, heading }) => ({ href: articlePath(slug), name: subjectOf(heading) }));
  const subjects = [...written, ...alsoNamed, ...articles].sort((a, b) => a.name.localeCompare(b.name, 'es'));
  return [...Map.groupBy(subjects, ({ name }) => letterOf(name))].sort(([a], [b]) => a.localeCompare(b));
}
