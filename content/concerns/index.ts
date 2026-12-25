import type { Concern } from '@/lib/concerns';
import { ADDICTIONS } from './addictions';
import { DISORDERS } from './disorders';

/** Every addiction, disorder and hard time with a page, in the order of the lists. Each fact was read on a page in its `sources`. */
export const CONCERNS: Concern[] = [...ADDICTIONS, ...DISORDERS];
