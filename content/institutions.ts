import type { Kind } from '@/lib/psychiatrists';
import type { Source } from '@/lib/processes';

/** The day the pages and the price list below were read. */
export const PRICES_CHECKED_ON = '2026-12-24';

export interface Institution {
  name: string;
  kind: Kind;
  /** The page where it lists its doctors. */
  source: Source;
  /** Day a person read or saved that page. Without it, the job reads it: `DIRECTORY.checkedOn`. */
  readOn?: string;
  /** What to know about that page. */
  caveat?: string;
  /**
   * Highest price in pesos the Ministry allows for a visit to a specialist in the office, before VAT and stamps.
   * Row "Consulta no urgente consultorio: otras especialidades", column "Valor máximo autorizado".
   */
  ceiling?: number;
}

export const CEILINGS: Source = {
  name: 'MSP, precios de tickets y órdenes de las mutualistas, julio de 2026',
  url: 'https://www.gub.uy/ministerio-salud-publica/datos-y-estadisticas/datos/precios-tickets-ordenes-instituciones-asistencia-medica-colectiva-iamc-julio-2026',
};

export const INSTITUTIONS = {
  britanico: {
    name: 'Hospital Británico',
    kind: 'seguro',
    source: {
      name: 'Hospital Británico, horarios médicos',
      url: 'https://www.hospitalbritanico.org.uy/medicos_horarios_de_consulta_medica.php',
    },
  },
  mp: {
    name: 'MP',
    kind: 'seguro',
    source: { name: 'MP, médicos', url: 'https://www.mp.com.uy/medicos/' },
    readOn: '2026-12-24',
  },
  summum: {
    name: 'SUMMUM',
    kind: 'seguro',
    source: { name: 'SUMMUM, cartilla de profesionales', url: 'https://summum.com.uy/profesionales/' },
    caveat: 'La cartilla no dice dónde queda cada consultorio.',
  },
  casmu: {
    name: 'CASMU',
    kind: 'mutualista',
    source: { name: 'CASMU, nuestros médicos', url: 'https://casmu.com.uy/nuestros-medicos/' },
    ceiling: 455.77,
  },
  cosem: {
    name: 'COSEM',
    kind: 'mutualista',
    source: { name: 'COSEM, equipo médico', url: 'https://www.cosem.com.uy/equipo-medico' },
    ceiling: 525.95,
  },
  evangelico: {
    name: 'Hospital Evangélico',
    kind: 'mutualista',
    source: { name: 'Hospital Evangélico, horarios médicos', url: 'https://www.hospitalevangelico.com.uy/horarios-medicos' },
    ceiling: 392.9,
  },
  camec: {
    name: 'CAMEC',
    kind: 'mutualista',
    source: { name: 'CAMEC, staff médico', url: 'https://camec.com.uy/staff-medico/' },
    caveat: 'La página no dice en qué sede atiende cada profesional.',
    ceiling: 395.51,
  },
  camoc: {
    name: 'CAMOC',
    kind: 'mutualista',
    source: { name: 'CAMOC, nómina de médicos', url: 'https://www.camoc.com.uy/nomina/' },
    caveat: 'La página no dice en qué sede atiende cada profesional.',
    ceiling: 325.07,
  },
  comepa: {
    name: 'COMEPA',
    kind: 'mutualista',
    source: { name: 'COMEPA, recursos humanos médicos', url: 'https://www.comepa.com.uy/rrhh-medicos/' },
    caveat: 'La página no dice en qué sede atiende cada profesional.',
    ceiling: 305.99,
  },
  udelar: {
    name: 'Unidad Académica de Psiquiatría, Facultad de Medicina (Udelar)',
    kind: 'publica',
    source: {
      name: 'Clínica de Psiquiatría, integrantes (copia del 9 de mayo de 2026)',
      url: 'https://web.archive.org/web/20260509223317/http://www.psiquiatria.fmed.edu.uy/content/integrantes-0',
    },
    readOn: '2026-12-24',
    caveat: 'Es un cargo docente. La página original no tiene fecha y no dice en qué hospital atiende cada docente.',
  },
} as const satisfies Record<string, Institution>;

export type InstitutionKey = keyof typeof INSTITUTIONS;
/** The same entries with their optional fields visible. */
export const institution = (key: InstitutionKey): Institution => INSTITUTIONS[key];
