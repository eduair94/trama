import { HOME } from './home';
import { DECISIONS } from './decisions';
import { SERVICES } from './services';
import { TEACHING } from './teaching';
import type { Action, PlaceKey } from './types';
import { WORK } from './work';

export * from './types';

/*
 * What can be done with what was investigated in Uruguay, for whoever can do it. Each action was written after reading
 * together the pages of the works that lead to it, on `PRACTICE_CHECKED_ON`: a figure must be in one of the works that its
 * sentence cites, and `firm` never says more than what was tried here (`tests/practice.test.ts`). The job `research` says
 * which actions each work of the catalog leads to (`pipeline/practice.ts`), or why it leads to none. Never a treatment for a
 * person, never a cause.
 */
export const PRACTICE_CHECKED_ON = '2026-12-31';

export const ACTIONS: Record<PlaceKey, Action[]> = {
  casa: HOME,
  ensenanza: TEACHING,
  trabajo: WORK,
  servicios: SERVICES,
  decisiones: DECISIONS,
};
