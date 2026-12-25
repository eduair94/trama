import type { Benefit } from '@/lib/benefits';
import { BILLS } from './bills';
import { CARE } from './care';
import { CULTURE } from './culture';
import { HEALTH } from './health';
import { HOUSING } from './housing';
import { LEGAL } from './legal';
import { MONEY } from './money';
import { STUDY } from './study';
import { TRANSPORT } from './transport';
import { WORK } from './work';

/** Every benefit, one file per area, in the order of the lists. Each fact was read on a page listed in its `sources`. */
export const BENEFITS: Benefit[] = [
  ...TRANSPORT,
  ...MONEY,
  ...WORK,
  ...HEALTH,
  ...CARE,
  ...HOUSING,
  ...STUDY,
  ...BILLS,
  ...CULTURE,
  ...LEGAL,
];
