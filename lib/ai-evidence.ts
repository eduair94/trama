import data from '@/content/ai-sources.json';
import type { Source } from './processes';

/** A source of the pages about artificial intelligence, with its own words that prove what we say of it. */
export interface Evidence extends Source {
  title: string;
  /** A page that says no date has none. */
  year: number | null;
  /** Whether we read it whole or only its abstract. */
  read: 'completo' | 'resumen';
  quotes: string[];
}
export const EVIDENCE = data as Record<string, Evidence>;

/** What links to them, in the order the text names them. A name that is not in the file is a mistake of ours. */
export const sourcesOf = (ids: string[]): Source[] =>
  ids.map((id) => {
    const { name, url } = EVIDENCE[id]!;
    return { name, url };
  });
export const allRead = Object.values(EVIDENCE).filter(({ read }) => read === 'completo').length;
