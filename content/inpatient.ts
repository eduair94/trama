import type { Agreement, Centre, Photo } from '@/lib/inpatient';
import type { Source } from '@/lib/processes';
import type { Step } from './help';
import { MINISTRY_LIST, PARLIAMENT } from './services/inpatient';

/*
 * What `/internacion` adds to the services that admit people for psychiatric care: pictures, what Google shows, who
 * admits there, and what is known to have gone wrong. The rules of the order are in `lib/inpatient.ts`.
 *
 * Before linking a page of the state purchases (comprasestatales.gub.uy), open its attachments too: some show the name
 * and the identity number of a patient. Those are neither linked nor mentioned here.
 */

export const CHECKED_ON = '2026-12-25';

const map = (name: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} Montevideo`).replaceAll('%20', '+')}`;
const purchase = (id: number, name: string): Source => ({ name, url: `https://www.comprasestatales.gub.uy/consultas/detalle/id/${id}` });
const own = (says: string): Centre['listed'] => ({ says, source: MINISTRY_LIST });
const LISTED_IN_2024 = own(
  'Figura en la tabla de «centros habilitados» que el Ministerio de Salud Pública entregó en marzo de 2024, como alojamiento de larga estadía. No sabemos si la habilitación sigue vigente.',
);
const LISTED_FOR_ACUTE = own(
  'Figura en la tabla de «centros habilitados» que el Ministerio de Salud Pública entregó en marzo de 2024, como internación psiquiátrica. No sabemos si la habilitación sigue vigente.',
);
const HUMAN_RIGHTS_2025: Source = {
  name: 'INDDHH, Informe Anual 2025, páginas 166 y 167',
  url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/2026-04/INFORME%20ANUAL%202025_INDDHH.pdf',
};
const RULING_539: Source = {
  name: 'Suprema Corte de Justicia, sentencia 539 de 2024 (cuenta cómo murió la persona)',
  url: 'https://www.poderjudicial.gub.uy/sites/default/files/2025-09/sentencia539-2024.pdf',
};

const photosOf = (source: Source, files: Record<string, string>): Photo[] =>
  Object.entries(files).map(([file, alt]) => ({ file, alt, source }));
const ofItsOwn = (provider: string, source: Source): Agreement => ({
  provider,
  says: 'Es un centro de la propia mutualista, para sus socios. No aclara si recibe a otras personas.',
  year: 2026,
  source,
});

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
    reviews: { rating: 3.4, count: 151, stars: [75, 15, 5, 4, 52], url: map('Centro Klinos'), readOn: CHECKED_ON },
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
    reviews: { rating: 2.8, count: 103, stars: [34, 10, 5, 7, 47], url: map('Sanatorio Villa Carmen'), readOn: CHECKED_ON },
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
    reviews: { rating: 3.1, count: 97, stars: [41, 9, 4, 4, 39], url: map('Clínica de los Pocitos'), readOn: CHECKED_ON },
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
    reviews: { rating: 4.3, count: 18, stars: [13, 1, 2, 0, 2], url: map('Sanatorio Parque'), readOn: CHECKED_ON },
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
    reviews: { rating: 2.4, count: 18, stars: [3, 3, 2, 1, 9], url: map('Médica Uruguaya Salud Mental'), readOn: CHECKED_ON },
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
    reviews: { rating: 2.9, count: 41, stars: [13, 7, 2, 1, 18], url: map('Casa Fuente del Prado'), readOn: CHECKED_ON },
    agreements: [
      {
        provider: 'ASSE',
        says: 'El Hospital Vilardebó contrata lugares ahí, según la Institución Nacional de Derechos Humanos.',
        year: 2025,
        source: HUMAN_RIGHTS_2025,
      },
    ],
    listed: LISTED_IN_2024,
    answers: [],
    precedents: [
      {
        year: 2025,
        stage: 'proven',
        text: 'La Institución Nacional de Derechos Humanos visitó los lugares contratados para personas presas. Encontró poco personal de enfermería: dos auxiliares para 35 personas en un ala y dos para 39 en la otra, con un licenciado por ala que no está en todos los turnos. La atención médica, psicológica y social de esas personas no es de la clínica: está a cargo del Hospital Vilardebó.',
        sources: [HUMAN_RIGHTS_2025],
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
    reviews: { rating: 1.7, count: 30, stars: [4, 2, 0, 0, 24], url: map('Xikos'), readOn: CHECKED_ON },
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
    reviews: { rating: 3.6, count: 21, stars: [13, 1, 0, 0, 7], url: map('Clínica Senderos'), readOn: CHECKED_ON },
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
];

/** Hospitals that admit people in a ward of their own, not in one of the clinics above. */
export const OWN_WARDS: Step[] = [
  {
    title: 'Hospital de Clínicas',
    detail: 'Tiene una sala de salud mental con 10 camas, para personas que entran por su emergencia y necesitan una internación breve.',
    source: {
      name: 'Udelar, nueva sala de internación en salud mental',
      url: 'https://udelar.edu.uy/noticias/nueva-sala-de-internacion-en-salud-mental-en-el-hospital-de-clinicas',
    },
  },
  {
    title: 'Hospitales de ASSE',
    detail:
      'Varios hospitales generales de Montevideo y del interior tienen sala de salud mental. En diciembre de 2026, ASSE anunció que el Vilardebó deja de recibir ingresos.',
    source: {
      name: 'Debate, 21 de diciembre de 2026',
      url: 'https://www.debate.com.uy/actualidad/asse-cerrara-los-ingresos-al-hospital-vilardebo-tras-el-homicidio-de-una-paciente-de-47-anos-20261221-0029.html',
    },
    more: { href: '/servicios/salas-salud-mental-hospitales', label: 'Ver las salas, una por una' },
  },
  {
    title: 'Hospital Militar',
    detail: 'Inauguró en 2021 una sala para 16 personas. Además compra lugares en Klinos y en Clínica de los Pocitos.',
    source: {
      name: 'Sanidad de las Fuerzas Armadas, inauguración de la sala',
      url: 'https://www.dnsffaa.gub.uy/todos-los-articulos/detalle/inauguracion-de-la-sala-de-internacion-del-departamento-de-salud-mental',
    },
  },
  {
    title: 'CAMEC, en Colonia',
    detail: 'Su centro CITEM interna a personas con cuadros agudos, según su página, que no tiene fecha.',
    source: { name: 'CAMEC, Servicios', url: 'https://camec.com.uy/servicios/' },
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
