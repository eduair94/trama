import { LINES } from '@/content/help';
import { serviceBySlug, type Service } from './services';

/* Whoever is hurt by somebody: who to call and who sees them, the same in the assistant and in the search. */

const lineNamed = (start: string) => LINES.find(({ name }) => name.startsWith(start))!;
export const WOMEN_LINE = lineNamed('Violencia doméstica');
export const CHILDREN_LINE = lineNamed('Niñas, niños');
export const ELDERS_LINE = lineNamed('Personas mayores');

const WOMEN = 'violencia-de-genero-mides';
const CHILDREN = 'inau-maltrato-y-abuso';
const ELDERS = 'inmayores-personas-mayores-vulnerabilidad';
/** Whoever opens one of these may have beside them the person who hurts them. */
export const isAboutHarm = (slug: string) => [WOMEN, CHILDREN, ELDERS].includes(slug);
/** Who goes first when it is said who is hurt. A service that leaves the directory leaves this too. */
export const whoSeesThem = (whose?: 'child' | 'elder'): Service[] =>
  (whose === 'child' ? [CHILDREN, WOMEN] : whose === 'elder' ? [ELDERS, WOMEN] : [WOMEN, CHILDREN]).flatMap(
    (slug) => serviceBySlug(slug) ?? [],
  );
