import type { Source } from '@/lib/processes';
import { CON_LA_TUYA } from '@/lib/medicine-pages';

/** The day the articles below were read at the official gazette, and the whole law was searched for them. */
export const CHECKED_ON = '2027-01-01';

const LAW_URL = 'https://www.impo.com.uy/bases/leyes/20446-2025';
export const BUDGET: Source = { name: 'IMPO, Ley 20.446, Presupuesto Nacional 2025-2029', url: LAW_URL };
/** Its later budget review: about mental health it only moves money to train police officers. */
export const REVIEW: Source = { name: 'IMPO, Ley 20.531, rendición de cuentas', url: 'https://www.impo.com.uy/bases/leyes/20531-2026' };
const at = (article: number): Source => ({ name: `Artículo ${article}`, url: `${LAW_URL}/${article}` });

export interface Assigned {
  who: string;
  what: string;
  /** Pesos for 2026 and for each year from 2027 on, at the values of January 2025. */
  first: number;
  later: number;
  source: Source;
}
/** Every article of the budget that gives an amount for mental health, or for a programme that is about it. */
export const ASSIGNED: Assigned[] = [
  {
    who: 'ASSE',
    what: 'Red de atención en salud mental y equipos comunitarios.',
    first: 170_000_000,
    later: 170_000_000,
    source: at(528),
  },
  {
    who: 'MIDES',
    what: 'Salud mental y consumo problemático en personas con alta vulnerabilidad social. Va a organizaciones sin fines de lucro.',
    first: 40_000_000,
    later: 50_000_000,
    source: at(445),
  },
  {
    who: 'INJU, del MIDES',
    what: 'Programa «Ni Silencio Ni Tabú», para adolescentes y jóvenes.',
    first: 10_000_000,
    later: 23_000_000,
    source: at(448),
  },
  {
    who: 'MSP',
    what: 'Sus tareas en salud mental y adicciones.',
    first: 10_000_000,
    later: 10_000_000,
    source: at(393),
  },
  {
    who: 'Facultad de Medicina',
    what: 'Proyecto ECHO: salud mental y teleclínica en el interior. Es dinero que ya estaba en otra partida.',
    first: 4_000_000,
    later: 4_000_000,
    source: at(509),
  },
  {
    who: 'Tres centros',
    what: 'Subsidios al Centro Nélida Giacoya, al Centro Sur Palermo y al Instituto de Rehabilitación Psicosocial de Colonia.',
    first: 750_000,
    later: 750_000,
    source: at(585),
  },
];
/** It gives 60 million to two things and does not say how much goes to each. */
export const SHARED: Source = at(508);
export const VALUES: Source = at(2);

/** What Con la tuya adds up, and why it is less than what we do. */
export const CON_LA_TUYA_COUNT = { first: 224_250_000, url: `${CON_LA_TUYA}/investigaciones/suicidios-recursos` };
/** What the medicine that is bought most often is also for. */
export const MIDAZOLAM: Source = {
  name: 'MedlinePlus, inyección de midazolam',
  url: 'https://medlineplus.gov/spanish/druginfo/meds/a609014-es.html',
};

const investigation = (path: string) => `${CON_LA_TUYA}/investigaciones/${path}`;
/** Where Con la tuya goes on: address, name and what it tells. Each page was read on `CHECKED_ON`. */
export const FOLLOW: [href: string, name: string, about: string][] = [
  [
    investigation('temas/salud-mental'),
    'Todas las fichas sobre salud mental',
    'Diez temas donde se discute el dinero, con las fuentes de cada uno.',
  ],
  [
    investigation('casos/presupuesto-real-reforma-salud-mental'),
    'Cuánto dinero tiene la reforma',
    'Los montos que se anunciaron desde 2018 y las críticas que recibieron.',
  ],
  [investigation('casos/vilardebo-guardias-psiquiatria-edificio'), 'El Vilardebó', 'Las guardias sin cubrir y el estado del edificio.'],
  [
    investigation('casos/comision-contralor-salud-mental-sin-recursos'),
    'La comisión que controla',
    'El órgano que creó la ley estuvo años sin funcionar.',
  ],
  [
    investigation('casos/salud-mental-ninos-adolescentes-dispositivos'),
    'Atención para adolescentes',
    'Qué dicen los informes sobre los servicios que faltan.',
  ],
  [
    investigation('suicidios-recursos'),
    'Recursos para prevenir el suicidio',
    'Qué metas y qué prestaciones tiene el Estado, y por qué el gasto no se puede sumar.',
  ],
];
