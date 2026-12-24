import type { Care, Place } from '@/lib/psychiatrists';
import type { Source } from '@/lib/processes';

/**
 * Private practice, read by hand on a page the person or their clinic wrote. Commercial guides that collect data on
 * their own do not count. The person must also be in the register of the Ministry: the `psychiatrists` job checks it
 * and gives the address (`slug`) of the page.
 */
export interface PrivatePractice {
  slug: string;
  /** As the page writes it; the job looks for it in the register. */
  name: { given: string; family: string };
  /** Who they see, when that page says it. */
  care: Care[];
  /** Clinic, when it is not an office of their own. */
  clinic?: string;
  /** Offices for patients. Where the person lives is not one: empty when they only work online. */
  places: Place[];
  online?: boolean;
  home?: boolean;
  /** Only when that page publishes it for patients. */
  phone?: string;
  site?: string;
  /** What the person says about their training and work. No promises of results. */
  about: string[];
  /** In pesos, with what it covers. Empty: the page gives no price. */
  price?: { amount: number; detail: string };
  checkedOn: string;
  source: Source;
}

const READ = '2026-12-24';
const IPM = {
  clinic: 'Instituto de Psiquiatría y Psicología de Montevideo (IPM)',
  places: [{ name: 'IPM', address: 'Melitón González 1284', department: 'Montevideo' }],
  phone: '2624 0448',
  checkedOn: READ,
  source: { name: 'IPM, equipo de trabajo', url: 'https://www.ipm.com.uy/equipo/' },
};
const PSICOSALUD = {
  clinic: 'Psico Salud',
  places: [{ name: 'Psico Salud', department: 'Montevideo' }],
  phone: '093 983 131',
  checkedOn: READ,
  source: { name: 'Psico Salud, equipo', url: 'https://psicosaluduruguay.com.uy/equipo.html' },
};

export const PRIVATE_PRACTICE: PrivatePractice[] = [
  {
    slug: 'alvaro-trindade',
    name: { given: 'Álvaro', family: 'Trindade' },
    care: ['adultos', 'adolescentes'],
    places: [
      { name: 'Pocitos', department: 'Montevideo' },
      { name: 'Centro', department: 'Montevideo' },
      { name: 'Carrasco', department: 'Montevideo' },
    ],
    online: true,
    home: true,
    phone: '099 463 872',
    site: 'https://dralvarotrindade.com.uy/',
    about: ['Atiende a personas adultas y adolescentes.', 'Agenda de lunes a viernes de 9 a 18.'],
    checkedOn: READ,
    source: { name: 'Sitio propio', url: 'https://dralvarotrindade.com.uy/' },
  },
  {
    slug: 'vanessa-chappe',
    name: { given: 'Vanessa', family: 'Chappe' },
    care: ['adultos'],
    places: [
      { name: 'Consultorio o domicilio', department: 'Maldonado' },
      { name: 'Consultorio o domicilio', department: 'Montevideo' },
      { name: 'Consultorio o domicilio en Minas', department: 'Lavalleja' },
    ],
    online: true,
    home: true,
    phone: '092 986 209',
    about: ['Psiquiatría general de personas adultas, consumo problemático y psiquiatría perinatal.', 'Consultas en español o inglés.'],
    checkedOn: READ,
    source: { name: 'Médicos UY, perfil verificado', url: 'https://medicos.uy/perfil/dra-vanessa-chappe/' },
  },
  {
    slug: 'katherin-bone',
    name: { given: 'Katherin', family: 'Boné' },
    care: ['adultos'],
    places: [],
    online: true,
    about: ['Psiquiatra de personas adultas y perita forense.', 'Atiende en línea a todo el país.'],
    checkedOn: READ,
    source: { name: 'psiquiatria.com, su perfil', url: 'https://psiquiatria.com/directorio/katherin-bone/psiquiatra/carmelo/uruguay' },
  },
  {
    slug: 'natalia-aurrecochea-duval',
    name: { given: 'Natalia', family: 'Aurrecochea Duval' },
    care: [],
    places: [{ name: 'Consultorio', address: 'Bulevar Artigas 1925', department: 'Montevideo' }],
    about: ['Formación en neurología y neuropsiquiatría, y en trauma complejo.', 'Horario a convenir.'],
    checkedOn: READ,
    source: {
      name: 'psiquiatria.com, su perfil',
      url: 'https://psiquiatria.com/directorio/natalia-aurrecochea-duval/psiquiatra/montevideo/uruguay',
    },
  },
  {
    slug: 'paula-zuccato',
    name: { given: 'Paula', family: 'Zuccato' },
    care: ['ninos'],
    places: [{ name: 'Montevideo', department: 'Montevideo' }],
    about: [
      'Médica de la Universidad de Buenos Aires, especialista en psiquiatría de niñez, adolescencia y juventud.',
      'Máster en neuropsiquiatría de adolescentes y jóvenes, Universidad Autónoma de Barcelona.',
      'Trabaja por temporadas en Uruguay, Argentina y España.',
    ],
    checkedOn: READ,
    source: {
      name: 'psiquiatria.com, su perfil',
      url: 'https://psiquiatria.com/directorio/paula-zuccato/psiquiatra-infantil/montevideo/uruguay',
    },
  },
  {
    slug: 'alexander-lyford-pike',
    name: { given: 'Alexander', family: 'Lyford-Pike' },
    care: [],
    ...IPM,
    about: ['Fundador y director general de IPM.', 'Certificado en estimulación magnética transcraneal.'],
  },
  {
    slug: 'erika-olave',
    name: { given: 'Erika', family: 'Olave' },
    care: ['adultos'],
    ...IPM,
    about: ['Atiende a personas adultas.', 'Fue docente grado 2 de la Facultad de Medicina (Udelar).'],
  },
  {
    slug: 'andrea-constanst',
    name: { given: 'Andrea', family: 'Constanst' },
    care: ['ninos'],
    ...IPM,
    about: ['Dirige el Departamento de Niños y Adolescentes de IPM.', 'Psicoterapeuta cognitivo comportamental.'],
  },
  {
    slug: 'johann-schoepf-barchi',
    name: { given: 'Johann', family: 'Schoepf' },
    care: ['ninos'],
    ...IPM,
    about: ['Atiende a niños, niñas y adolescentes.'],
  },
  {
    slug: 'gabriela-morales',
    name: { given: 'Gabriela', family: 'Morales' },
    care: ['ninos'],
    ...PSICOSALUD,
    about: ['Psiquiatra pediátrica (Udelar), con posgrado en psicotraumatología.', 'Terapeuta EMDR. Diplomada en psicofarmacología.'],
  },
  {
    slug: 'juan-insfran',
    name: { given: 'Juan', family: 'Insfran' },
    care: [],
    ...PSICOSALUD,
    about: ['Tratamientos farmacológicos e interdisciplinarios.'],
  },
  {
    slug: 'enrique-pera',
    name: { given: 'Enrique', family: 'Pera' },
    care: [],
    clinic: 'Clínica InterCrea',
    places: [{ name: 'Clínica InterCrea', department: 'Montevideo' }],
    phone: '091 218 946',
    about: ['Fue jefe de servicio en el Hospital Vilardebó.', 'Asesora a laboratorios farmacéuticos, según la página de la clínica.'],
    checkedOn: READ,
    source: { name: 'Clínica InterCrea, quiénes somos', url: 'https://www.clinicaintercrea.com.uy/quienes-somos/' },
  },
];
