import type { Level, Medicine } from '@/lib/medicines';
import type { Source } from '@/lib/processes';
import { slugify } from '@/lib/text';
import { REGISTER_COPY } from './treatments';

/** The day the documents below were read whole. */
export const CHECKED_ON = '2027-01-01';

const MSP = 'https://www.gub.uy/ministerio-salud-publica';
const answer = (number: string): Source => ({
  name: `MSP, respuesta ${number} a un pedido de información`,
  url: `${MSP}/institucional/informacion-gestion/informes-sobre-solicitudes-acceso-informacion-publica-${number}`,
});
const ordinance = (number: string, slug: string): Source => ({
  name: `MSP, Ordenanza ${number}`,
  url: `${MSP}/institucional/normativa/${slug}`,
});

/** The ministry's list, a file it gave to somebody who asked for the whole register. */
export const LIST = REGISTER_COPY;
/** The last whole text of the formulary that the ministry published, and the page with what came after. */
export const FORMULARY: Source[] = [
  {
    name: 'MSP, Formulario Terapéutico de Medicamentos de 2012',
    url: `${MSP}/sites/ministerio-salud-publica/files/documentos/publicaciones/Formulario%20Terap%C3%A9utico%20de%20Medicamentos%20del%202012.pdf`,
  },
  { name: 'MSP, página del formulario con sus cambios', url: `${MSP}/formulario-terapeutico-de-medicamentos-FTM` },
];
export const USE: Source = {
  name: 'MSP, dispensación de medicamentos controlados, enero a octubre de 2018',
  url: `${MSP}/sites/ministerio-salud-publica/files/documentos/publicaciones/Dispensaci%C3%B3n%20medicamentos%20controlados.pdf`,
};
/** The ministry says that it has no newer count. */
export const NO_COUNT: Source[] = [answer('2026-327'), answer('2026-160'), answer('2025-260')];

export const GENERAL_SINCE_2026 = ordinance('426/026', 'ordenanza-n-426026-cambio-nivel-prescripcion-del-formulario-terapeutico');
export const HYDROXYZINE = ordinance('1090/026', 'ordenanza-n-1090026-modificacion-nivel-prescripcion-del-formulario');
export const NICOTINE = ordinance('1039/026', 'ordenanza-n-1039026-modificacion-nivel-prescripcion-del-formulario');
const ARIPIPRAZOLE = ordinance('1706 de 2019', 'ordenanza-1706020-apruebase-siguiente-modificacion-formulario');
export const LISDEXAMFETAMINE = answer('2026-139');

/** Works of the catalog that counted what is prescribed in Uruguay, by their id, with the one thing each adds. */
export const LOCAL_USE: { id: string; adds: string }[] = [
  {
    id: 'openalex:W4293175816',
    adds: 'En siete instituciones, con el 65% de la población, el uso de benzodiacepinas subió 7% entre 2014 y 2018. Creció sobre todo el clonazepam, con datos incompletos.',
  },
  {
    id: 'openalex:W3193452402',
    adds: 'En 13 instituciones, con el 69% de la población, el uso de antidepresivos subió 23% entre 2010 y 2014. La sertralina fue el primero. Bajaron la fluoxetina, la moclobemida y los tricíclicos.',
  },
  {
    id: 'spu:2024-prescripcion-de-psicofarmacos-al-egreso-hospitalario-durante',
    adds: 'En las altas del Vilardebó, de abril a setiembre de 2022, la clozapina se indicó mucho menos de lo esperado. El 8,8% salió con tres antipsicóticos o más. En 2012 era el 19%.',
  },
];

/**
 * The same year and the same unit in two counts: the ministry's, where half of the pharmacies answered, and the one of the
 * seven institutions of the first work above (its table 1). They do not even agree on which one goes first.
 */
export const TWO_COUNTS: { slug: string; institutions: number }[] = [
  { slug: 'clonazepam', institutions: 54.43 },
  { slug: 'alprazolam', institutions: 28.55 },
  { slug: 'flunitrazepam', institutions: 19.91 },
  { slug: 'diazepam', institutions: 11.32 },
  { slug: 'lorazepam', institutions: 4.62 },
  { slug: 'bromazepam', institutions: 4.11 },
  { slug: 'midazolam', institutions: 1.07 },
];

interface Rest {
  level?: Level;
  used?: number;
  unlaunched?: true;
  note?: Medicine['note'];
}
const G = 'general';
const E = 'especialista';
const inGroup = (group: Medicine['group'], rows: [name: string, registers: number, rest?: Rest][]): Medicine[] =>
  rows.map(([name, registers, { level, ...rest } = {}]) => ({
    slug: slugify(name),
    name,
    group,
    registers,
    ...(level && { formulary: level }),
    ...rest,
  }));
const since2026 = { text: 'Lo puede indicar medicina general desde la ordenanza de abril de 2026.', source: GENERAL_SINCE_2026 };

/**
 * `registers` is counted in the list of 30 December 2025, by active ingredient. 123 of its rows came without one, so each
 * count is a floor. `level` is the one of the formulary with its ordinances up to September 2026.
 */
export const MEDICINES: Medicine[] = [
  ...inGroup('antidepresivos', [
    ['Agomelatina', 2],
    ['Amitriptilina', 2, { level: G }],
    [
      'Bupropión',
      5,
      { level: E, note: { text: 'El formulario lo incluye para dejar de fumar y para la depresión.', source: FORMULARY[0]! } },
    ],
    ['Citalopram', 3, { level: E }],
    ['Clomipramina', 1, { level: E }],
    ['Desvenlafaxina', 8],
    ['Dextrometorfano con bupropión', 0],
    ['Duloxetina', 7],
    ['Escitalopram', 14, { level: G, used: 6.2, note: since2026 }],
    [
      'Esketamina',
      1,
      {
        note: {
          text: 'Es un inyectable, con farmacovigilancia adicional. La lista no dice para qué se autorizó. El aerosol nasal no figura.',
          source: LIST,
        },
      },
    ],
    ['Fluoxetina', 4, { level: G, used: 2.1, note: since2026 }],
    ['Fluvoxamina', 4, { level: E }],
    ['Gepirona', 0],
    ['Imipramina', 1, { level: E }],
    ['Levomilnacipran', 0],
    ['Mirtazapina', 3, { level: E }],
    ['Moclobemida', 1],
    ['Nortriptilina', 1],
    ['Paroxetina', 7, { level: E, used: 1.2 }],
    ['Reboxetina', 0],
    ['Sertralina', 17, { level: G, used: 7.9, note: since2026 }],
    ['Tianeptina', 0],
    ['Trazodona', 1],
    ['Venlafaxina', 9, { level: E, used: 1.6 }],
    ['Vilazodona', 3],
    ['Vortioxetina', 9],
    ['Zuranolona', 0],
  ]),
  ...inGroup('antipsicoticos', [
    ['Aripiprazol', 10, { level: E, note: { text: 'Una ordenanza de 2019 sumó usos en niños y adolescentes.', source: ARIPIPRAZOLE } }],
    ['Asenapina', 0],
    ['Brexpiprazol', 3],
    ['Cariprazina', 8],
    ['Clorpromazina', 3, { level: E }],
    ['Clorprotixeno', 4, { level: E, note: { text: 'El formulario sólo nombra el inyectable.', source: FORMULARY[0]! } }],
    ['Clozapina', 3, { level: E }],
    ['Flufenazina', 0],
    ['Haloperidol', 11, { level: E, used: 3.3, note: { text: 'Incluye el decanoato, un inyectable.', source: LIST } }],
    ['Iloperidona', 0],
    ['Levomepromazina', 2, { level: E }],
    ['Lumateperona', 0],
    ['Lurasidona', 10],
    ['Milsaperidona', 0],
    ['Olanzapina', 6, { level: E, used: 2.6 }],
    ['Paliperidona', 0],
    ['Periciazina', 0, { level: E }],
    ['Pimavanserina', 1],
    ['Pipotiazina', 2, { level: E, note: { text: 'Es un inyectable.', source: LIST } }],
    ['Quetiapina', 33, { level: E, used: 3.6 }],
    [
      'Risperidona',
      10,
      {
        level: E,
        used: 1.8,
        note: {
          text: 'La lista incluye un inyectable de acción prolongada. El formulario sólo nombra la forma por boca.',
          source: FORMULARY[0]!,
        },
      },
    ],
    ['Sulpirida', 2, { level: E }],
    ['Tiaprida', 4, { level: G }],
    ['Tioridazina', 0, { level: E }],
    ['Trifluoperazina', 0],
    ['Xanomelina con trospio', 0],
    [
      'Ziprasidona',
      0,
      { note: { text: 'Entró por uso compasivo en 2022 y 2023: un permiso para pacientes concretos.', source: answer('2024-49') } },
    ],
    ['Zuclopentixol', 0],
  ]),
  ...inGroup('animo', [
    ['Carbamazepina', 5, { level: E }],
    [
      'Gabapentina',
      8,
      { level: E, note: { text: 'El formulario la incluye para la epilepsia y el dolor neuropático.', source: FORMULARY[0]! } },
    ],
    ['Lamotrigina', 15, { level: E }],
    ['Litio', 3, { level: E }],
    ['Oxcarbazepina', 2, { level: E, note: { text: 'El formulario la incluye para la epilepsia.', source: FORMULARY[0]! } }],
    ['Pregabalina', 20],
    ['Topiramato', 8, { level: E, note: { text: 'El formulario lo incluye para la epilepsia.', source: FORMULARY[0]! } }],
    ['Valproato y divalproato', 11, { level: E }],
  ]),
  ...inGroup('ansioliticos', [
    ['Alprazolam', 21, { level: G, used: 11 }],
    ['Bromazepam', 12, { level: G, used: 2 }],
    ['Buspirona', 0],
    ['Clobazam', 3, { used: 0.16 }],
    ['Clonazepam', 13, { level: E, used: 4 }],
    ['Clordiazepóxido', 1],
    ['Daridorexant', 0],
    ['Diazepam', 12, { level: G, used: 4.5 }],
    ['Eszopiclona', 5],
    ['Flunitrazepam', 5, { level: G, used: 13 }],
    [
      'Hidroxicina',
      5,
      { level: G, note: { text: 'La puede indicar medicina general desde la ordenanza de setiembre de 2026.', source: HYDROXYZINE } },
    ],
    ['Lemborexant', 0],
    ['Lorazepam', 8, { level: G, used: 3.1 }],
    ['Melatonina', 9],
    ['Midazolam', 17, { level: G, used: 1.2, note: { text: 'El nivel es el del inyectable.', source: FORMULARY[0]! } }],
    ['Oxazepam', 1],
    [
      'Prometazina',
      0,
      { level: G, note: { text: 'El nivel es el de la forma por boca. El inyectable es para internación.', source: FORMULARY[0]! } },
    ],
    ['Suvorexant', 0],
    ['Zolpidem', 5, { level: G, used: 3.9 }],
  ]),
  ...inGroup('atencion', [
    ['Armodafinilo', 1],
    ['Atomoxetina', 7],
    ['Centanafadina', 0],
    ['Guanfacina', 0],
    [
      'Lisdexanfetamina',
      0,
      {
        unlaunched: true,
        note: {
          text: 'En octubre de 2025 el MSP informó tres concentraciones aprobadas sin lanzamiento, y otro producto en evaluación.',
          source: LISDEXAMFETAMINE,
        },
      },
    ],
    ['Metilfenidato', 7, { level: E }],
    ['Modafinilo', 3],
    ['Viloxazina', 0],
  ]),
  ...inGroup('demencias', [
    ['Donanemab', 0],
    ['Donepezilo', 10, { level: E }],
    ['Galantamina', 3, { level: E }],
    ['Lecanemab', 0],
    ['Memantina', 11, { level: E }],
    ['Rivastigmina', 6],
  ]),
  ...inGroup('adicciones', [
    ['Acamprosato', 0],
    ['Buprenorfina', 0],
    ['Citisina', 0],
    ['Disulfiram', 0],
    ['Metadona', 3, { level: E, used: 0.024 }],
    ['Nalmefeno', 0],
    ['Naltrexona', 1],
    [
      'Nicotina en parches o chicles',
      1,
      {
        level: G,
        note: {
          text: 'Entró al formulario en setiembre de 2026, para dejar de fumar. En la lista del MSP sólo figura un chicle.',
          source: NICOTINE,
        },
      },
    ],
    ['Vareniclina', 0],
  ]),
  ...inGroup('movimiento', [
    ['Biperideno', 4, { level: E }],
    ['Deutetrabenazina', 0],
    ['Profenamina', 0, { level: E }],
    ['Tetrabenazina', 1],
    ['Valbenazina', 0],
  ]),
];
