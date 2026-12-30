import type { Source } from '@/lib/processes';
import type { Place } from '@/lib/situations';
import { INAU, LINES, NATIONAL_LINE } from '../help';

export { MSP_PLAN } from '../help';

/* The pages the guides of `/que-hacer` summarise, and the places most of them send to. */

/** The day every page below was read. */
export const CHECKED_ON = '2026-12-27';

export const WHO_SUICIDE: Source = { name: 'OMS, suicidio', url: 'https://www.who.int/es/news-room/fact-sheets/detail/suicide' };
export const MSP_TEENS: Source = {
  name: 'MSP, riesgo suicida en adolescentes (PDF, anexo 1)',
  url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/publicaciones/Gu%C3%ADa%20abordaje%20frente%20a%20riesgo%20suicida%20en%20adolescentes%20%28web%29.pdf',
};
export const MSP_TALK: Source = {
  name: 'MSP, tips para hablar con adolescentes',
  url: 'https://www.gub.uy/salud-mental-adolescente/adultos-referentes/tips-para-hablar-con-adolescentes',
};
export const MSP_TERMS: Source = {
  name: 'MSP, modalidad y plazos',
  url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
};
export const JND_GUIDE: Source = {
  name: 'Junta Nacional de Drogas, guía de riesgos y cuidados 2026 (PDF)',
  url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
};
/** The only official text found with the hours of the 1722. Read on 2026-12-30. */
export const JND_ALERT: Source = {
  name: 'Junta Nacional de Drogas, alerta temprana (documento de Word, 2022)',
  url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/noticias/Informe%20t%C3%A9cnico%20del%20Sistema%20de%20Alerta%20Temprana%20en%20Drogas.docx',
};
export const NIMH_SUICIDE: Source = {
  name: 'NIMH (Estados Unidos), preguntas frecuentes sobre el suicidio',
  url: 'https://www.nimh.nih.gov/health/publications/espanol/preguntas-frecuentes-sobre-el-suicidio',
};
export const NIMH_PSYCHOSIS: Source = {
  name: 'NIMH (Estados Unidos), qué es la psicosis',
  url: 'https://www.nimh.nih.gov/health/publications/espanol/como-comprender-que-es-la-psicosis',
};
export const NHS_SUICIDE: Source = {
  name: 'NHS (Reino Unido), ayuda con ideas de suicidio (en inglés)',
  url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/help-for-suicidal-thoughts/',
};
export const NHS_TEEN: Source = {
  name: 'NHS (Reino Unido), discusiones con adolescentes (en inglés)',
  url: 'https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/teen-aggression-and-arguments/',
};
export const NHS_ANGER: Source = {
  name: 'NHS (Reino Unido), enojo (en inglés)',
  url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anger/',
};
export const NHS_PSYCHOSIS: Source = {
  name: 'NHS (Reino Unido), psicosis (en inglés)',
  url: 'https://www.nhs.uk/mental-health/conditions/psychosis/overview/',
};
export const NHS_ALCOHOL: Source = {
  name: 'NHS (Reino Unido), intoxicación por alcohol (en inglés)',
  url: 'https://www.nhs.uk/conditions/alcohol-poisoning/',
};
export const SJA_RECOVERY: Source = {
  name: 'St John Ambulance (Reino Unido), posición de costado (en inglés)',
  url: 'https://www.sja.org.uk/first-aid-advice/recovery-position/',
};
export const RETHINK: Source = {
  name: 'Rethink Mental Illness (Reino Unido), acompañar a alguien con ideas de suicidio (en inglés)',
  url: 'https://www.rethink.org/advice-and-information/carers-hub/getting-help-for-someone-in-crisis/suicidal-thoughts-how-to-support-someone-signs-help-and-support/',
};
export const MAYO_ANGER: Source = {
  name: 'Mayo Clinic (Estados Unidos), trastorno explosivo intermitente',
  url: 'https://www.mayoclinic.org/es/diseases-conditions/intermittent-explosive-disorder/symptoms-causes/syc-20373921',
};
export const MAYO_ANGER_CARE: Source = {
  name: 'Mayo Clinic (Estados Unidos), trastorno explosivo intermitente: tratamiento y cómo controlar la ira',
  url: 'https://www.mayoclinic.org/es/diseases-conditions/intermittent-explosive-disorder/diagnosis-treatment/drc-20373926',
};
export const HARVARD_CALM: Source = {
  name: 'Harvard Health (Estados Unidos), bajar la tensión (en inglés)',
  url: 'https://www.harvardhealth.org/mindscape/for-parents-and-caregivers/giving-and-getting-support/giving-support/de-escalation',
};
export const HARVARD_REPAIR: Source = {
  name: 'Harvard Health (Estados Unidos), reparar después de una pelea (en inglés)',
  url: 'https://www.harvardhealth.org/mindscape/for-parents-and-caregivers/giving-and-getting-support/giving-support/repair',
};
export const REACHOUT: Source = {
  name: 'ReachOut Parents (Australia), calmar a un adolescente enojado (en inglés)',
  url: 'https://parents.au.reachout.com/life-skills-and-challenges/anger/how-to-calm-down-an-angry-teenager',
};
export const UNICEF: Source = {
  name: 'UNICEF, acompañar a un adolescente en una crisis',
  url: 'https://www.unicef.org/lac/crianza/seguridad-proteccion/como-ayudar-hijo-adolescente-confrontar-crisis-nerviosa',
};
export const FIRST_AID: Source = {
  name: 'Primeros auxilios en salud mental: psicosis, guía para Argentina y Chile (PDF)',
  url: 'https://www.mhfa.com.au/wp-content/uploads/2024/06/Psicosis-MHFA-en-Espanol-1.pdf',
};
export const MEDLINE_DRUGS: Source = {
  name: 'MedlinePlus (Estados Unidos), primeros auxilios por drogas',
  url: 'https://medlineplus.gov/spanish/ency/article/000016.htm',
};
export const MEDLINE_SUICIDE: Source = {
  name: 'MedlinePlus (Estados Unidos), suicidio y comportamiento suicida',
  url: 'https://medlineplus.gov/spanish/ency/article/001554.htm',
};
export const MEDLINE_WITHDRAWAL: Source = {
  name: 'MedlinePlus (Estados Unidos), abstinencia alcohólica',
  url: 'https://medlineplus.gov/spanish/ency/article/000764.htm',
};
export const NIDA: Source = {
  name: 'NIDA (Estados Unidos), tratamiento y recuperación',
  url: 'https://nida.nih.gov/es/publicaciones/las-drogas-el-cerebro-y-la-conducta-la-ciencia-de-la-adiccion/tratamiento-y-recuperacion',
};

/** The page of a line of `/ayuda`. */
const sourceOf = (number: string) => LINES.find(({ numbers }) => numbers.includes(number))!.source;
export const MEDICAL_EMERGENCY: Place = {
  phone: '105',
  source: INAU,
  name: 'Emergencia médica',
  why: 'Atiende urgencias de salud las 24 horas. Si tenés emergencia móvil, también podés llamar a la tuya.',
};
export const CRISIS_LINE: Place = {
  phone: NATIONAL_LINE.number,
  source: sourceOf(NATIONAL_LINE.number),
  name: 'Línea de Prevención del Suicidio',
  why: 'Atienden profesionales las 24 horas. También podés llamar por alguien que te preocupa.',
};
export const SUPPORT_LINE: Place = {
  phone: '0800 1920',
  source: sourceOf('0800 1920'),
  name: 'Apoyo emocional',
  why: 'Para hablar cuando la estás pasando mal, aunque no haya una emergencia. Las 24 horas.',
};
export const DRUGS_LINE: Place = {
  phone: '*1020',
  source: sourceOf('*1020'),
  name: 'Drogas: información y apoyo',
  why: 'Orienta las 24 horas a quien consume, a su familia y a cualquiera que tenga dudas. Es desde un celular: de un teléfono fijo, 2309 1020.',
};
export const VIOLENCE_LINE: Place = {
  phone: '0800 4141',
  source: sourceOf('0800 4141'),
  name: 'Violencia doméstica hacia mujeres',
  why: 'Si en tu casa hay golpes, amenazas o miedo, te ayudan a pensar cómo cuidarte. También puede llamar alguien cercano.',
};
export const CHILDREN_LINE: Place = {
  phone: '0800 5050',
  source: sourceOf('0800 5050'),
  name: 'Línea Azul',
  why: 'Si alguien menor de 18 está siendo maltratado o descuidado. De lunes a viernes de 8 a 20; sábados y domingos de 9 a 19; feriados laborables de 10 a 16. Fuera de ese horario, si hay peligro, al 911.',
};
export const ELDERS_LINE: Place = {
  phone: '098 846 943',
  source: sourceOf('098 846 943'),
  name: 'Maltrato a personas mayores',
  why: 'Si tenés más de 65 años y alguien de tu familia te maltrata. De lunes a viernes de 9 a 15: no es una línea de crisis.',
};
export const ASK_FOR_CARE: Place = {
  href: '/ayuda#atenderte',
  name: 'Pedir atención en tu prestador',
  why: 'La primera entrevista se pide sin derivación, y te tienen que recibir en 15 días como máximo.',
};
export const YOUTH: Place = {
  service: 'centros-ni-silencio-ni-tabu',
  why: 'De 14 a 24 años: se va sin agenda, a hablar con profesionales. No es un servicio de emergencia.',
};
export const PUBLIC_TEAMS: Place = {
  service: 'equipos-salud-mental-asse',
  why: 'Si te atendés en ASSE: el equipo de tu zona. Se llega con derivación de tu policlínica o desde una emergencia.',
};
