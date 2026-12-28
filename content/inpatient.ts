import type { Agreement, Centre, Photo } from '@/lib/inpatient';
import type { Source } from '@/lib/processes';
import type { Step } from './help';
import { MINISTRY_LIST, PARLIAMENT } from './services/inpatient';
import { BEDS_IN_2018, NOTES, PLACES_IN_2024, WARDS_REPORT } from './services/wards';

/*
 * What `/internacion` adds to the services that admit people for psychiatric care: pictures, what Google shows, who
 * admits there, and what is known to have gone wrong. The rules of the order are in `lib/inpatient.ts`.
 *
 * Before linking a page of the state purchases (comprasestatales.gub.uy), open its attachments too: some show the name
 * and the identity number of a patient. Those are neither linked nor mentioned here.
 */

export const CHECKED_ON = '2026-12-26';
/** The day the reviews of the clinics were read on Google Maps. */
const REVIEWS_READ_ON = '2026-12-25';

const map = (name: string, town = 'Montevideo') =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${town}`).replaceAll('%20', '+')}`;
const purchase = (id: number, name: string): Source => ({ name, url: `https://www.comprasestatales.gub.uy/consultas/detalle/id/${id}` });
const own = (says: string): Centre['listed'] => ({ says, source: MINISTRY_LIST });
const LISTED_IN_2024 = own(
  'Figura en la tabla de «centros habilitados» que el Ministerio de Salud Pública entregó en marzo de 2024, como alojamiento de larga estadía. No sabemos si la habilitación sigue vigente.',
);
const LISTED_FOR_ACUTE = own(
  'Figura en la tabla de «centros habilitados» que el Ministerio de Salud Pública entregó en marzo de 2024, como internación psiquiátrica. No sabemos si la habilitación sigue vigente.',
);
const humanRights2025 = (pages: string): Source => ({
  name: `INDDHH, Informe Anual 2025, páginas ${pages}`,
  url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/2026-04/INFORME%20ANUAL%202025_INDDHH.pdf',
});
const RULING_539: Source = {
  name: 'Suprema Corte de Justicia, sentencia 539 de 2024 (cuenta cómo murió la persona)',
  url: 'https://www.poderjudicial.gub.uy/sites/default/files/2025-09/sentencia539-2024.pdf',
};

const photosOf = (source: Source, files: Record<string, string>): Photo[] =>
  Object.entries(files).map(([file, alt]) => ({ file, alt, source }));
/** A picture of Wikimedia Commons, with the name of the hospital: the credits of several go together. */
const commons = (hospital: string, file: string, alt: string, page: string, by: string, year: number): Photo => ({
  file,
  alt,
  source: { name: `${hospital}, en Wikimedia Commons`, url: `https://commons.wikimedia.org/wiki/File:${page}` },
  licence: { by, year, name: 'CC BY-SA 3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/deed.es' },
});
const ofItsOwn = (provider: string, source: Source): Agreement => ({
  provider,
  says: 'Es un centro de la propia mutualista, para sus socios. No aclara si recibe a otras personas.',
  year: 2026,
  source,
});

/** A ward in a general hospital of ASSE: its service is in `services/wards.ts`. */
const ofAsse = (slug: string, more: Partial<Centre> = {}): Centre => ({
  slug,
  publicOf: 'ASSE',
  photos: [],
  agreements: [],
  answers: [],
  precedents: [],
  ...more,
});

/** It opened in April 2026: older reports do not count it. */
const NEW_WARD: Source = {
  name: 'Udelar, nueva sala de internación en salud mental',
  url: 'https://udelar.edu.uy/noticias/nueva-sala-de-internacion-en-salud-mental-en-el-hospital-de-clinicas',
};

export const CENTRES: Centre[] = [
  {
    slug: 'centro-klinos',
    neighbourhood: 'Punta Carretas',
    photos: [
      ...photosOf(
        { name: 'Centro Klinos, inicio', url: 'https://centroklinos.com.uy/' },
        {
          'klinos-frente':
            'Esquina de la casa blanca de Centro Klinos en Bulevar Artigas 449, con rejas en las ventanas, plantas y una escalera roja de entrada.',
        },
      ),
      ...photosOf(
        { name: 'Centro Klinos, Servicios', url: 'https://centroklinos.com.uy/servicios-2/' },
        {
          'klinos-jardin':
            'Jardín de Centro Klinos con césped y tres bancos, uno rojo y dos verdes, contra una pared de ladrillo pintada de blanco.',
          'klinos-sala': 'Sala de Centro Klinos con piso de parqué, mesas redondas blancas, sillas y dos cuadros.',
          'klinos-patio-adolescentes':
            'Patio con césped, un banco y un mural de corazones de colores, en el sector de niños y adolescentes de Centro Klinos.',
        },
      ),
    ],
    reviews: { rating: 3.4, count: 151, stars: [75, 15, 5, 4, 52], url: map('Centro Klinos'), readOn: REVIEWS_READ_ON },
    agreements: [
      {
        provider: 'Hospital Militar',
        says: 'Le compró días de internación para adultos en setiembre de 2026 y los amplió en noviembre. El proveedor figura como Alsara Asociados, la empresa de Klinos.',
        year: 2026,
        source: purchase(1369363, 'Compras Estatales, Compra Directa 535/2026'),
      },
      {
        provider: 'ASSE',
        says: 'El Hospital Pediátrico del Pereira Rossell le compró en mayo de 2026 900 días de internación «para pacientes agudos con alta médica».',
        year: 2026,
        source: purchase(1338240, 'Compras Estatales, Compra Directa 7337/2026'),
      },
      {
        provider: 'ASSE',
        says: 'El Hospital de San Carlos le compró 15 unidades de internación en noviembre de 2026. Es una compra suelta, no un convenio.',
        year: 2026,
        source: purchase(1386385, 'Compras Estatales, Compra Directa 18948/2026'),
      },
    ],
    claims: {
      says: 'Dice que trabaja «con todas las instituciones mutuales, así como con pacientes particulares». No publica la lista.',
      year: 2026,
      source: { name: 'Centro Klinos, Instalaciones', url: 'https://centroklinos.com.uy/instalaciones/' },
    },
    listed: LISTED_IN_2024,
    answers: ['edades', 'equipo', 'lugar', 'dia'],
    precedents: [
      {
        year: 2026,
        stage: 'open',
        text: 'En febrero murió una mujer que estaba internada ahí. La Fiscalía investiga y la familia demandó a la clínica, según Montevideo Portal. La clínica no respondió a las consultas de ese medio. Todavía nadie estableció si hubo responsabilidad.',
        sources: [
          {
            name: 'Montevideo Portal, 2 de noviembre de 2026 (la nota nombra a la persona y cuenta cómo murió)',
            url: 'https://www.montevideo.com.uy/Noticias/uc980498',
          },
        ],
      },
    ],
  },
  {
    slug: 'sanatorio-villa-carmen',
    photos: [
      ...photosOf(
        { name: 'Sanatorio Villa Carmen, Paseo', url: 'https://www.sanatoriovillacarmen.com.uy/nosotros/paseo' },
        {
          'villa-carmen-frente':
            'Frente del Sanatorio Villa Carmen: casa de ladrillo con techo de tejas, escalera de entrada, un farol y un cantero con plantas.',
          'villa-carmen-parque': 'Parque del Sanatorio Villa Carmen, con árboles, senderos y césped delante del edificio de ladrillo.',
          'villa-carmen-habitacion':
            'Habitación del Sanatorio Villa Carmen con una mesa redonda y una silla; por la puerta abierta se ven la cama y un sillón.',
        },
      ),
      ...photosOf(
        { name: 'Sanatorio Villa Carmen, inicio', url: 'https://www.sanatoriovillacarmen.com.uy/' },
        {
          'villa-carmen-jardin':
            'Jardín del Sanatorio Villa Carmen visto desde arriba, con un cantero redondo, dos bancos, arbustos y árboles.',
        },
      ),
    ],
    reviews: { rating: 2.8, count: 103, stars: [34, 10, 5, 7, 47], url: map('Sanatorio Villa Carmen'), readOn: REVIEWS_READ_ON },
    agreements: [
      {
        provider: 'Sanidad Policial',
        says: 'La clínica dijo en el Parlamento que trabaja con la Dirección Nacional de Sanidad Policial. El último contrato que encontramos es de 2022, por 24 meses.',
        year: 2026,
        source: PARLIAMENT,
      },
    ],
    claims: {
      says: 'Dijo en el Parlamento que recibe a pacientes de todas las mutualistas de Montevideo y del interior, «salvo contados casos»: con algunas tiene convenio y con otras no. No las nombró.',
      year: 2026,
      source: PARLIAMENT,
    },
    listed: LISTED_IN_2024,
    answers: ['ingreso', 'visitas', 'edades', 'lugar', 'dia'],
    precedents: [],
  },
  {
    slug: 'clinica-de-los-pocitos',
    neighbourhood: 'Pocitos',
    photos: [],
    reviews: { rating: 3.1, count: 97, stars: [41, 9, 4, 4, 39], url: map('Clínica de los Pocitos'), readOn: REVIEWS_READ_ON },
    agreements: [
      {
        provider: 'Hospital Militar',
        says: 'Le contrató en marzo de 2026 la internación de menores de 18 años con un cuadro agudo.',
        year: 2026,
        source: purchase(1282545, 'Compras Estatales, Licitación Abreviada 591/2025'),
      },
    ],
    claims: {
      says: 'Dijo en el Parlamento que trabaja con pacientes de mutualistas, de seguros y del interior. No los nombró.',
      year: 2026,
      source: PARLIAMENT,
    },
    listed: LISTED_IN_2024,
    answers: ['equipo', 'dia'],
    precedents: [],
    comments: [
      {
        received: '2026-12',
        says: [
          'Dice que había muchas cucarachas.',
          'Se queja del trato de enfermería.',
          'Dice que no dejan tener aparatos electrónicos en la habitación.',
        ],
      },
    ],
  },
  {
    slug: 'sanatorio-parque',
    neighbourhood: 'Parque Carrasco',
    photos: [
      ...photosOf(
        { name: 'Sanatorio Parque, inicio', url: 'https://sanatorioparque.com.uy/' },
        { 'parque-frente': 'Entrada del Sanatorio Parque: edificio de una planta con techo de tejas rojas, frente de piedra y una rampa.' },
      ),
      ...photosOf(
        { name: 'Sanatorio Parque, Salud mental', url: 'https://sanatorioparque.com.uy/salud-mental/' },
        {
          'parque-habitacion': 'Habitación del Sanatorio Parque con una cama, mesa de luz con lámpara, placar y una ventana grande.',
          'parque-sala': 'Sala de estar del Sanatorio Parque con sillones oscuros, mesas bajas de madera y una biblioteca.',
          'parque-comedor': 'Comedor del Sanatorio Parque con mesas y sillas de madera, ventanas y una palmera en maceta.',
        },
      ),
    ],
    reviews: { rating: 4.3, count: 18, stars: [13, 1, 2, 0, 2], url: map('Sanatorio Parque'), readOn: REVIEWS_READ_ON },
    agreements: [],
    listed: LISTED_IN_2024,
    answers: ['edades', 'equipo', 'lugar', 'dia'],
    precedents: [],
  },
  {
    slug: 'comeca-internacion-psiquiatrica',
    neighbourhood: 'Santa Lucía',
    photos: [],
    agreements: [ofItsOwn('COMECA', { name: 'COMECA, Servicios', url: 'https://comeca.uy/web/servicios/' })],
    listed: LISTED_FOR_ACUTE,
    answers: ['dia'],
    precedents: [],
  },
  {
    slug: 'medica-uruguaya-salud-mental',
    photos: [],
    reviews: { rating: 2.4, count: 18, stars: [3, 3, 2, 1, 9], url: map('Médica Uruguaya Salud Mental'), readOn: REVIEWS_READ_ON },
    agreements: [
      ofItsOwn('Médica Uruguaya', {
        name: 'Médica Uruguaya, Área ambulatoria de adicciones',
        url: 'https://www.medicauruguaya.com.uy/auc.aspx?129%2C21=',
      }),
    ],
    listed: LISTED_FOR_ACUTE,
    // Its page only describes the sector of addictions, not the psychiatric admission.
    answers: [],
    precedents: [],
  },
  {
    slug: 'casa-fuente-del-prado',
    neighbourhood: 'Prado',
    photos: [],
    reviews: { rating: 2.9, count: 41, stars: [13, 7, 2, 1, 18], url: map('Casa Fuente del Prado'), readOn: REVIEWS_READ_ON },
    agreements: [
      {
        provider: 'ASSE',
        says: 'El Hospital Vilardebó contrata lugares ahí, según la Institución Nacional de Derechos Humanos.',
        year: 2025,
        source: humanRights2025('166 y 167'),
      },
    ],
    listed: LISTED_IN_2024,
    answers: [],
    precedents: [
      {
        year: 2025,
        stage: 'proven',
        text: 'La Institución Nacional de Derechos Humanos visitó los lugares contratados para personas presas. Encontró poco personal de enfermería: dos auxiliares para 35 personas en un ala y dos para 39 en la otra, con un licenciado por ala que no está en todos los turnos. La atención médica, psicológica y social de esas personas no es de la clínica: está a cargo del Hospital Vilardebó.',
        sources: [humanRights2025('166 y 167')],
      },
      {
        year: 2018,
        stage: 'unclear',
        text: 'Un paciente murió en un incendio en el Sanatorio Etchepare, el nombre anterior del lugar. No encontramos cómo terminó la investigación ni si la empresa era la misma.',
        sources: [
          {
            name: 'Montevideo Portal, 17 de julio de 2018',
            url: 'https://www.montevideo.com.uy/Noticias/Fallecio-un-hombre-en-un-incendio-en-el-sanatorio-Etchepare-uc689202',
          },
        ],
      },
    ],
  },
  {
    slug: 'sanatorio-xikos',
    photos: [],
    reviews: { rating: 1.7, count: 30, stars: [4, 2, 0, 0, 24], url: map('Xikos'), readOn: REVIEWS_READ_ON },
    agreements: [
      {
        provider: 'Asociación Española',
        says: 'Tenían un contrato que se renovó en abril de 2019, según la Suprema Corte. No sabemos si sigue.',
        year: 2019,
        past: true,
        source: RULING_539,
      },
    ],
    listed: LISTED_IN_2024,
    answers: [],
    precedents: [
      {
        year: 2024,
        stage: 'proven',
        text: 'La Suprema Corte confirmó que la clínica y la Asociación Española tienen que responder por la muerte de un paciente internado en 2017. Fijó su parte en un 40 %.',
        sources: [RULING_539],
      },
    ],
  },
  {
    slug: 'clinica-senderos',
    halfway: true,
    neighbourhood: 'Prado',
    photos: photosOf(
      { name: 'Clínica Senderos, inicio', url: 'https://clinicasenderos.uy/' },
      {
        'senderos-jardin': 'Jardín de Clínica Senderos con árboles, muros de piedra y un parrillero blanco al fondo.',
        'senderos-sala': 'Sala de estar de Clínica Senderos con estufa de piedra, biblioteca y un sofá naranja.',
        'senderos-dormitorio': 'Dormitorio de Clínica Senderos con dos camas, mesas de luz y una ventana grande.',
        'senderos-parque': 'Parque de Clínica Senderos, con un árbol en primer plano y sombra al fondo.',
      },
    ),
    reviews: { rating: 3.6, count: 21, stars: [13, 1, 0, 0, 7], url: map('Clínica Senderos'), readOn: REVIEWS_READ_ON },
    agreements: [
      {
        provider: 'Tutela Social de las Fuerzas Armadas',
        says: 'La clínica dice que trabaja con ese servicio, y que no tiene convenio con ninguna mutualista.',
        year: 2026,
        source: { name: 'Clínica Senderos, Preguntas frecuentes', url: 'https://clinicasenderos.uy/preguntas-frecuentes/' },
      },
    ],
    listed: LISTED_IN_2024,
    answers: ['ingreso', 'visitas', 'edades', 'equipo', 'lugar', 'dia'],
    precedents: [],
  },
  {
    slug: 'hospital-de-clinicas',
    neighbourhood: 'Parque Batlle',
    publicOf: 'ASSE',
    photos: [
      ...photosOf(NEW_WARD, {
        'clinicas-sala-estar':
          'Sala de estar de la internación en salud mental del Hospital de Clínicas, con sillas de madera y ventanas grandes.',
        'clinicas-sala-puerta': 'Puerta de vidrio con el cartel «Programa de Salud Mental, Salas de internación, Hospital de Clínicas».',
      }),
      commons(
        'Hospital de Clínicas',
        'clinicas-edificio',
        'Edificio del Hospital de Clínicas, de muchos pisos, visto entre los árboles.',
        'Hospital_de_Cl%C3%ADnicas._Dr._Manuel_Quintela._Montevideo_-_Uruguay.JPG',
        'Maxima Susana Gómez Lotito',
        2013,
      ),
    ],
    agreements: [],
    answers: [],
    precedents: [],
  },
  ofAsse('hospital-maciel', {
    neighbourhood: 'Ciudad Vieja',
    photos: photosOf(NOTES.maciel, {
      'maciel-estar': 'Entrepiso de la sala de salud mental del Hospital Maciel, con sillones y techo de bóvedas.',
      'maciel-comedor': 'Comedor de la sala, con mesas de madera, sillas rojas y piso en damero.',
      'maciel-dormitorio': 'Dormitorio de la sala, con cuatro camas y una ventana.',
      'maciel-entrada': 'Entrada de la sala, con el cartel «Salud Mental, Internación».',
    }),
    precedents: [
      {
        year: 2023,
        stage: 'proven',
        text: 'La Institución Nacional de Derechos Humanos la visitó en agosto. La sala no tenía extintores.',
        sources: [WARDS_REPORT],
      },
    ],
  }),
  ofAsse('hospital-pasteur', {
    neighbourhood: 'Unión',
    photos: photosOf(NOTES.pasteur, {
      'pasteur-dormitorio': 'Sala de salud mental del Hospital Pasteur en 2014, con camas, sillas y ventanas altas.',
    }),
  }),
  ofAsse('hospital-de-durazno', {
    photos: photosOf(NOTES.durazno, {
      'durazno-policlinicas':
        'Edificio verde de las policlínicas de salud mental del Hospital de Durazno, en 2016. No es la sala de internación.',
    }),
  }),
  ofAsse('hospital-de-florida', {
    works: true,
    precedents: [
      {
        year: 2023,
        stage: 'proven',
        text: 'La Institución Nacional de Derechos Humanos la visitó tres veces antes de la obra. La sala estaba muy deteriorada, y en marzo funcionaba un solo baño para todos.',
        sources: [WARDS_REPORT],
      },
    ],
  }),
  ofAsse('hospital-de-fray-bentos', {
    photos: photosOf(NOTES.frayBentos, {
      'fray-bentos-dormitorio': 'Dormitorio del Hospital de Fray Bentos con tres camas nuevas, en 2026.',
      'fray-bentos-pasillo': 'Pasillo del Hospital de Fray Bentos con puertas de madera abiertas y sillas.',
    }),
  }),
  ofAsse('hospital-de-melo'),
  ofAsse('hospital-de-mercedes', {
    photos: photosOf(NOTES.mercedes, {
      'mercedes-edificio': 'Edificio blanco de dos pisos de la Unidad de Salud Mental de Mercedes, con jardín y bancos de colores.',
      'mercedes-dormitorio': 'Dormitorio de la unidad, con cuatro camas y piso amarillo.',
      'mercedes-estar': 'Sala de estar de la unidad, con mesas de madera y una puerta verde.',
    }),
  }),
  ofAsse('hospital-de-minas', {
    photos: photosOf(NOTES.minas, {
      'minas-edificio': 'Entrada del Hospital Dr. Alfredo Vidal y Fuentes, en Minas, con árboles en la vereda.',
    }),
  }),
  ofAsse('hospital-de-paysandu'),
  ofAsse('hospital-de-rivera', {
    photos: photosOf(NOTES.rivera, {
      'rivera-dormitorio': 'Dormitorio del sector de salud mental del Hospital de Rivera, con tres camas, en 2019.',
    }),
  }),
  ofAsse('hospital-de-rocha', {
    precedents: [
      {
        year: 2023,
        stage: 'proven',
        text: 'La Institución Nacional de Derechos Humanos la visitó en octubre. Había cámaras en los baños, y en la sala de aislamiento un colchón en el piso en lugar de una cama. También advirtió un riesgo si hubiera que evacuar: cada ala tiene una sola salida, que está siempre cerrada.',
        sources: [WARDS_REPORT],
      },
    ],
  }),
  ofAsse('hospital-de-salto', {
    photos: photosOf(NOTES.salto, {
      'salto-sala': 'Sala de psiquiatría del Hospital de Salto cuando se inauguró, con sillones negros y un ventanal.',
      'salto-pasillo': 'Pasillo del sector, con paredes revestidas y puertas claras.',
    }),
  }),
  ofAsse('hospital-de-san-carlos', {
    photos: photosOf(NOTES.sanCarlos, {
      'san-carlos-comedor': 'Comedor de la Unidad de Salud Mental de San Carlos, con mesas de madera y ventanas grandes.',
      'san-carlos-dormitorio': 'Dormitorio de la unidad, con dos camas separadas por un panel.',
      'san-carlos-edificio': 'Edificio de la unidad, blanco con paneles de colores, visto desde la calle.',
    }),
  }),
  ofAsse('hospital-de-san-jose', {
    photos: photosOf(NOTES.sanJose, {
      'san-jose-dormitorio': 'Dormitorio de la sala de salud mental del Hospital de San José, con dos camas, en 2022.',
      'san-jose-pasillo': 'Pasillo de la sala, con puertas de madera.',
    }),
  }),
  ofAsse('hospital-de-treinta-y-tres'),
  {
    slug: 'hospital-vilardebo',
    neighbourhood: 'Reducto',
    publicOf: 'ASSE',
    closed: true,
    photos: [
      commons(
        'Hospital Vilardebó',
        'vilardebo-patio',
        'Patio del Hospital Vilardebó con plantas, camino de baldosas y una galería de arcos.',
        'Hospital_Vilardeb%C3%B3_-_panoramio.jpg',
        'Andrés Franchi Ugart…',
        2008,
      ),
      commons(
        'Hospital Vilardebó',
        'vilardebo-frente',
        'Entrada del Hospital Vilardebó, con tres arcos, rejas altas y una escalera ancha.',
        'Hospital_Vilardeb%C3%B3.jpg',
        'Hoverfish',
        2010,
      ),
    ],
    reviews: { rating: 2.9, count: 159, stars: [50, 18, 17, 8, 66], url: map('Hospital Vilardebó'), readOn: '2026-12-26' },
    agreements: [],
    answers: [],
    precedents: [
      {
        year: 2026,
        stage: 'open',
        text: 'En diciembre murió una mujer internada, en un homicidio dentro del hospital. ASSE abrió una investigación interna e interviene la Fiscalía. El Ministerio de Salud Pública citó ese hecho cuando pidió el plan de cierre.',
        sources: [
          {
            name: 'Presidencia, 21 de diciembre de 2026',
            url: 'https://www.gub.uy/presidencia/comunicacion/noticias/msp-insta-asse-presentar-plan-cese-actividades-del-vilardebo-centro',
          },
          {
            name: 'UyPress, 23 de diciembre de 2026',
            url: 'https://www.uypress.net/Secciones/FFSP-advierte-que-es-imposible-cerrar-el-Vilardebo-uc158847',
          },
          {
            name: 'El Observador, 18 de diciembre de 2026',
            url: 'https://www.elobservador.com.uy/nacional/lustemberg-convoco-urgencia-al-directorio-asse-homicidio-el-vilardebo-que-advertencias-no-fueron-escuchadas-segun-el-sindicato-n6067683',
          },
        ],
      },
    ],
  },
  {
    slug: 'ex-colonias-etchepare-rossi',
    publicOf: 'ASSE',
    closed: true,
    photos: photosOf(
      {
        name: 'ASSE, recorrida por las Colonias en mayo de 2015',
        url: 'https://www.asse.com.uy/contenido/Colonias-Etchepare-y-Santin-Carlos-Rossi-con-el-70-de-sus-instalaciones-remodeladas-7813',
      },
      { 'ex-colonias-edificio': 'Edificio blanco de dos pisos de las ex Colonias, con un árbol delante, en 2015.' },
    ),
    reviews: {
      rating: 3.3,
      count: 27,
      stars: [11, 2, 3, 5, 6],
      url: map('Ex Colonia Dr. Bernardo Etchepare', 'San José'),
      readOn: '2026-12-26',
    },
    agreements: [],
    answers: [],
    precedents: [
      {
        year: 2025,
        stage: 'proven',
        text: 'La Institución Nacional de Derechos Humanos la visitó tres veces. En la mayoría de los pabellones duermen más de 20 personas por dormitorio, y en varios los baños están deteriorados y sin privacidad. También advirtió un riesgo de abusos por la falta de espacios dignos y privados. Encontró buena higiene y personal calificado, y nadie se quejó de maltrato.',
        sources: [humanRights2025('164 y 165')],
      },
    ],
  },
];

/** Others that say they admit people, and that have no card: too little is published about them. */
export const OTHERS: Step[] = [
  {
    title: 'Hospital Militar',
    detail: 'Inauguró en 2021 una sala para 16 personas. Además compra lugares en Klinos y en Clínica de los Pocitos.',
    source: {
      name: 'Sanidad de las Fuerzas Armadas, inauguración de la sala',
      url: 'https://www.dnsffaa.gub.uy/todos-los-articulos/detalle/inauguracion-de-la-sala-de-internacion-del-departamento-de-salud-mental',
    },
  },
  {
    title: 'Centro Hospitalario Pereira Rossell',
    detail:
      'Es el hospital de niños de ASSE. En 2018 no tenía una sala de psiquiatría: quienes se internaban por salud mental usaban unas 25 camas de pediatría.',
    source: BEDS_IN_2018,
    more: { href: '/servicios/psiquiatria-pediatrica-pereira-rossell', label: 'Su atención en salud mental' },
  },
  {
    title: 'Canelones, Colonia, Flores y Tacuarembó',
    detail:
      'En 2024 ASSE no tenía sala de salud mental en ningún hospital de estos departamentos. Quien necesitaba internarse iba a otro de la región.',
    source: PLACES_IN_2024,
  },
  {
    title: 'Hospital de Artigas',
    detail:
      'En junio de 2026 el presidente de ASSE contó su sala de salud mental entre las mejoras ya hechas. No encontramos cuándo abrió ni si hoy recibe gente: llamá antes.',
    source: {
      name: 'La Noticia de Artigas, 1 de junio de 2026',
      url: 'https://diariolanoticia.com.uy/contenido/8204/asse-fortalece-la-atencion-rural-en-artigas-y-proyecta-nuevas-inversiones-en-sal',
    },
  },
  {
    title: 'CAMEC, en Colonia',
    detail: 'Su centro CITEM interna a personas con cuadros agudos, según su página, que no tiene fecha.',
    source: { name: 'CAMEC, Servicios', url: 'https://camec.com.uy/servicios/' },
  },
  {
    title: '+Bienestar, en el Prado',
    detail:
      'Centro privado que se presentó en octubre de 2026, en Av. Millán 3958. Dice que interna por salud mental. No aclara si recibe crisis, y no encontramos su habilitación publicada.',
    source: { name: '+Bienestar, Un lugar para sanar', url: 'https://masbienestar.com.uy/noticias/un-lugar-para-sanar/' },
  },
  {
    title: 'Residencias de larga estadía',
    detail:
      'El Ministerio entregó en marzo de 2024 una lista de todo el país, con sus direcciones. Son lugares para vivir, y algunas clínicas de arriba también figuran así. No comprobamos cuáles siguen abiertos.',
    source: MINISTRY_LIST,
  },
];

const VILLA_CARMEN_QUESTIONS: Source = {
  name: 'Sanatorio Villa Carmen, Preguntas frecuentes',
  url: 'https://www.sanatoriovillacarmen.com.uy/preguntas_frecuentes',
};
const law = (article: number): Source => ({
  name: `Ley 19.529, artículo ${article}`,
  url: `https://www.impo.com.uy/bases/leyes/19529-2017/${article}`,
});
export const ADMISSION: Step[] = [
  {
    title: 'Empezá por tu prestador',
    detail:
      'Las clínicas son servicios que contratan las mutualistas y ASSE. En la práctica, es tu prestador quien dice a cuál te manda. Si es una crisis, andá a su emergencia o llamá a tu emergencia móvil.',
    source: PARLIAMENT,
    more: { href: '/ayuda', label: 'Teléfonos para una crisis' },
  },
  {
    title: 'Qué papeles piden',
    detail:
      'Cada clínica tiene sus reglas. Villa Carmen, por ejemplo, pide el pase de un psiquiatra. Si vas por tu mutualista, también su autorización y la orden de internación.',
    source: VILLA_CARMEN_QUESTIONS,
  },
  {
    title: 'Cuánto dura',
    detail: 'Entre 15 y 18 días en promedio, según lo que las clínicas privadas dijeron en el Parlamento.',
    source: PARLIAMENT,
  },
  {
    title: 'Tu prestador no puede ponerle un tope de días',
    detail: 'La cobertura de la internación no tiene límite de tiempo, a ninguna edad.',
    source: law(25),
  },
  {
    title: 'Si es menor de 18 años',
    detail:
      'En Villa Carmen tiene que tener un acompañante todo el tiempo, y en Clínica de los Pocitos los niños también están siempre acompañados. Preguntá quién lo paga.',
    source: PARLIAMENT,
  },
  {
    title: 'Si fue por su voluntad, puede irse',
    detail:
      'Quien se internó por decisión propia puede dejar la internación en cualquier momento, salvo que se cumplan las condiciones de una involuntaria.',
    source: law(28),
  },
];

/** What to ask before an admission, by phone or at the door. */
export const ASK = [
  'Si mi prestador tiene convenio con ustedes hoy, y qué autorización hace falta.',
  'Qué se paga aparte: acompañante, medicación, estudios.',
  'Quién es el psiquiatra a cargo y cada cuánto lo ve.',
  'Cuántas personas de enfermería hay de noche.',
  'Qué se hace durante el día.',
  'Cuándo son las visitas y si puede usar el teléfono.',
  'Qué se lleva y qué no se puede entrar.',
  'Cómo avisan a la familia si pasa algo.',
  'Cómo se prepara el alta y con quién sigue el tratamiento.',
];
