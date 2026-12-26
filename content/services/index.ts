import type { Service } from '@/lib/services';
import { APOYO } from './groups';
import { CLINICA } from './clinics';
import { DROGAS } from './drugs';
import { INFORMACION } from './information';
import { INTERNACION } from './inpatient';
import { PSICOTERAPIA } from './psychotherapy';
import { PUBLICO } from './public-care';
import { REHABILITACION } from './rehabilitation';

/** Every service of the directory, one file per kind, and one for the places with psychiatric admission. Each fact was read on a page listed in its `sources`. */
export const SERVICES: Service[] = [
  ...REHABILITACION,
  ...DROGAS,
  ...PUBLICO,
  ...CLINICA,
  ...INTERNACION,
  ...PSICOTERAPIA,
  ...APOYO,
  ...INFORMACION,
];
