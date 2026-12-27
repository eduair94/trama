import type { Situation } from '@/lib/situations';
import { ANGER } from './anger';
import { PSYCHOSIS } from './psychosis';
import { REFUSES_HELP } from './refusing';
import { RELAPSE, TOO_MUCH } from './substances';
import { AFTER_AN_ATTEMPT, TALKS_OF_DYING } from './suicide';

/** The guides of `/que-hacer`, in the order of the page. Each reason was read on a page in its `sources`. */
export const SITUATIONS: Situation[] = [ANGER, TALKS_OF_DYING, AFTER_AN_ATTEMPT, PSYCHOSIS, TOO_MUCH, RELAPSE, REFUSES_HELP];
