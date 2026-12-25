import type { Kind } from '@/lib/psychiatrists';
import type { Source } from '@/lib/processes';

/** The day the pages and the price list below were read. */
export const PRICES_CHECKED_ON = '2026-12-24';

export interface Institution {
  name: string;
  kind: Kind;
  /** The page where it lists its doctors. */
  source: Source;
  /** Day a person read that page, when the job does not. */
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
  asesp: {
    name: 'Asociación Española',
    kind: 'mutualista',
    source: { name: 'Asociación Española, agenda médica', url: 'https://www.asesp.com.uy/categoria/Agenda-Medica-94' },
    ceiling: 435.07,
  },
  mucam: {
    name: 'Médica Uruguaya',
    kind: 'mutualista',
    source: { name: 'Médica Uruguaya, horarios de consultas', url: 'https://www.medicauruguaya.com.uy/acategoria.aspx?5' },
    ceiling: 535.6,
  },
  smi: {
    name: 'SMI',
    kind: 'mutualista',
    source: { name: 'SMI, horarios médicos', url: 'https://www.smi.com.uy/mvdcms/Horarios-Medicos/Horarios-medicos-uc605' },
    caveat: 'La página da una hora por día y no dice hasta qué hora atiende.',
    ceiling: 397.3,
  },
  medicare: {
    name: 'Medicare',
    kind: 'seguro',
    source: { name: 'Medicare, especialidades', url: 'https://www.medicare.com.uy/especialidads/listado' },
    caveat: 'La página no dice dónde queda cada consultorio.',
  },
  gremeda: {
    name: 'GREMEDA',
    kind: 'mutualista',
    source: { name: 'GREMEDA, psiquiatría', url: 'https://www.gremeda.com.uy/especialidad/psiquiatria/' },
    caveat: 'La página no dice en qué sede atiende cada profesional.',
    ceiling: 207.1,
  },
  camedur: {
    name: 'CAMEDUR',
    kind: 'mutualista',
    source: { name: 'CAMEDUR, profesionales', url: 'https://web.camedur.com.uy/profesionales/' },
    caveat: 'La página no dice en qué sede atiende cada profesional.',
    ceiling: 272.71,
  },
  amedrin: {
    name: 'AMEDRIN',
    kind: 'mutualista',
    source: { name: 'AMEDRIN, equipo médico', url: 'https://amedrin.com.uy/institucional/equipo-medico/' },
    caveat: 'La página no dice en qué sede atiende cada profesional.',
    ceiling: 450.11,
  },
  iac: {
    name: 'IAC',
    kind: 'mutualista',
    source: { name: 'IAC, salud mental', url: 'https://www.iac.com.uy/iac/salud-mental/' },
    caveat: 'La página no dice en qué sede atiende cada profesional.',
    ceiling: 382.44,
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
