import type { Service } from '@/lib/services';
import { APOYO } from './groups';
import { CLINICA } from './clinics';
import { DROGAS } from './drugs';
import { INFORMACION } from './information';
import { INTERNACION } from './inpatient';
import { PSICOTERAPIA } from './psychotherapy';
import { PUBLICO } from './public-care';
import { REHABILITACION } from './rehabilitation';
import { WARDS, WARDS_TOGETHER } from './wards';

/** Every service of the directory, one file per kind, and two for the places with psychiatric admission: the wards of the general hospitals and the rest. Each fact was read on a page listed in its `sources`. */
export const SERVICES: Service[] = [
  ...REHABILITACION,
  ...DROGAS,
  ...PUBLICO,
  WARDS_TOGETHER,
  ...WARDS,
  ...CLINICA,
  ...INTERNACION,
  ...PSICOTERAPIA,
  ...APOYO,
  ...INFORMACION,
];
