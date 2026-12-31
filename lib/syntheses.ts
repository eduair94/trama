import { SYNTHESES, type Synthesis } from '@/content/syntheses';
import type { ThemeKey } from '@/content/research-vocabulary';
import { isDelicateTheme, worksWith, type Work } from './research';

/** The works a synthesis rests on, each one once, in the order it names them. One that left the catalog is not there: a test says so. */
export const worksOf = ({ shows }: Synthesis) => worksWith([...new Set(shows.flatMap(({ works }) => works))]);
/** Whether its page shows the help lines first: it tells of something delicate, or one of its works does. */
export const needsHelpFirst = (synthesis: Synthesis) =>
  [synthesis, ...worksOf(synthesis)].some(({ themes }) => themes.some(isDelicateTheme));
export const synthesesAbout = (theme: ThemeKey) => SYNTHESES.filter(({ themes }) => themes.includes(theme));
export const synthesesWith = (work: Work) => SYNTHESES.filter(({ shows }) => shows.some(({ works }) => works.includes(work.id)));
/** What is known next to a question of `research-gaps.ts` that is still open. */
export const synthesesFor = (gapId: string) => SYNTHESES.filter(({ gap }) => gap === gapId);
export const KNOWN = '/investigacion/que-se-sabe';
export const synthesisPath = ({ id }: Synthesis) => `${KNOWN}/${id}`;
export const synthesisById = (id: string) => SYNTHESES.find((synthesis) => synthesis.id === id);
/** "2014 a 2023", or the only year. */
export const yearsOf = (works: Work[]) => {
  const years = works.map(({ year }) => year);
  const [from, to] = [Math.min(...years), Math.max(...years)];
  return from === to ? String(from) : `${from} a ${to}`;
};
