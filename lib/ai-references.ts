import data from '@/content/ai-references.json';
import { READING_IDS } from '@/content/ai-bibliography';

interface Author {
  family?: string;
  given?: string;
  /** An institution, which has no family name. */
  name?: string;
}
/** A work with what it takes to cite it. */
export interface Reference {
  title: string;
  authors: Author[];
  year: number;
  venue: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  url: string;
  kind: 'articulo' | 'norma' | 'informe';
  lang: 'es' | 'en';
  read: 'completo' | 'resumen';
}
export const REFERENCES = data as Record<string, Reference>;

const initials = (given = '') =>
  given
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((name) =>
      name
        .split('-')
        .map((part) => `${part[0]}.`)
        .join('-'),
    )
    .join(' ');
const named = ({ family, given, name }: Author) => (family ? [family, initials(given)].filter(Boolean).join(', ') : (name ?? ''));
const SHOWN = 3;
/** Who signs, for a page: three names. The files to download have them all. */
export const signedBy = ({ authors }: Reference) =>
  authors.length > SHOWN
    ? `${authors.slice(0, SHOWN).map(named).join(', ')} y otros`
    : authors
        .map(named)
        .join(', ')
        .replace(/, ([^,]+, [^,]+)$/, authors.length > 1 ? ' y $1' : ', $1');
/** Where it came out: "27, 2700-2708". */
export const placeIn = ({ volume, issue, pages }: Reference) =>
  [volume && `${volume}${issue ? `(${issue})` : ''}`, pages].filter(Boolean).join(', ');

const all = () => READING_IDS.map((id) => [id, REFERENCES[id]!] as const);
const whole = ({ family, given, name }: Author) => (family ? [family, given].filter(Boolean).join(', ') : `{${name}}`);
/** LaTeX reads these as orders. An address and a DOI go as they are, because whoever cites puts them in a link. */
const plainly = (text = '') => text.replace(/[&%$#_]/g, '\\$&');
const field = (name: string, value?: string | number) => (value ? `  ${name} = {${value}},\n` : '');
/** Every one in the format that Zotero, Mendeley and LaTeX read. */
export const bibtex = () =>
  all()
    .map(([id, one]) => {
      const isArticle = one.kind === 'articulo';
      return [
        `@${isArticle ? 'article' : 'techreport'}{${id},\n`,
        field('title', `{${plainly(one.title)}}`),
        field('author', plainly(one.authors.map(whole).join(' and '))),
        field('year', one.year),
        field(isArticle ? 'journal' : 'institution', plainly(one.venue)),
        field('volume', one.volume),
        field('number', one.issue),
        field('pages', one.pages?.replace(/-/, '--')),
        field('doi', one.doi),
        field('url', one.url),
        '}\n',
      ].join('');
    })
    .join('\n');

const line = (tag: string, value?: string | number) => (value ? `${tag}  - ${value}\r\n` : '');
/** The same for EndNote and the rest. */
export const ris = () =>
  all()
    .map(([, one]) => {
      const [from, to] = one.pages?.split('-') ?? [];
      return [
        line('TY', one.kind === 'articulo' ? 'JOUR' : 'RPRT'),
        line('TI', one.title),
        ...one.authors.map(({ family, given, name }) => line('AU', family ? [family, given].filter(Boolean).join(', ') : name)),
        line('PY', one.year),
        line(one.kind === 'articulo' ? 'JO' : 'PB', one.venue),
        line('VL', one.volume),
        line('IS', one.issue),
        line('SP', from),
        line('EP', to),
        line('DO', one.doi),
        line('UR', one.url),
        'ER  - \r\n',
      ].join('');
    })
    .join('\r\n');
