import type { Source } from '@/lib/processes';
import type { Service, ServicePlace } from '@/lib/services';

/*
 * The general hospitals of ASSE with a mental health ward, one entry for each. Their pictures and what a public body found
 * in them are in `content/inpatient.ts`. What all of them have in common is told in `salas-salud-mental-hospitales`.
 */

const asse = (name: string, path: string): Source => ({ name: `ASSE, ${name}`, url: `https://www.asse.com.uy/contenido/${path}` });
/** Nine wards, visited between November 2021 and October 2023. */
export const WARDS_REPORT: Source = {
  name: 'INDDHH, informe 143 sobre las salas de salud mental',
  url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones/143.%20Informe%20_IP_Salas%20SM_2024-02-07.pdf',
};
const WARDS_IN_2025: Source = {
  name: 'INDDHH, Informe Anual 2025, páginas 161 a 163',
  url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/2026-04/INFORME%20ANUAL%202025_INDDHH.pdf',
};
/** Its count of beds for the whole country, ward by ward. */
export const BEDS_IN_2018: Source = {
  name: 'ASSE, Atención de la salud mental, marzo de 2018 (tabla 6)',
  url: 'https://www.asse.com.uy/aucdocumento.aspx?10377,71011',
};
const CHANGES_OF_DECEMBER: Source = {
  name: 'Montevideo Portal, 21 de diciembre de 2026 (cuenta cómo murió una persona)',
  url: 'https://www.montevideo.com.uy/Noticias/ASSE-cambia-la-emergencia-del-Vilardebo-tras-asesinato-de-interna-como-funcionara-uc986338',
};
const WORKS_OF_2026: Source = {
  name: 'Todo Artigas, plan de ASSE de agosto de 2026',
  url: 'https://todoartigas.uy/asse-cambia-por-completo-su-equipo-de-salud-mental-y-apuesta-a-un-enfoque-mas-comunitario/',
};
/** Its note 54 counts the places of every ward. */
export const PLACES_IN_2024: Source = {
  name: 'INDDHH, XI Informe del Mecanismo Nacional de Prevención, 2024, página 71',
  url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones/XI%20Informe%20Anual%20del%20Mecanismo%20Nacional%20de%20Prevenci%C3%B3n%20de%20la%20Tortura_web.pdf',
};
/** Its table 8 names the wards visited in 2025. */
const VISITS_IN_2025: Source = {
  name: 'INDDHH, XII Informe del Mecanismo Nacional de Prevención, página 65',
  url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones/XII%20Informe%20Anual%20del%20Mecanismo%20Nacional%20de%20Prevenci%C3%B3n%20de%20la%20Tortura_web-1.pdf',
};
/** The notes of ASSE that some pictures come from too. */
export const NOTES = {
  maciel: asse(
    'Hospital Maciel, julio de 2016',
    'Unidad-de-Salud-Mental-en-Hospital-Maciel-ASSE-liderando-los-cambios-en-el-modelo-de-atencion-9015',
  ),
  pasteur: asse(
    'Hospital Pasteur, setiembre de 2014',
    'Hospital-Pasteur-inauguro-Area-de-Salud-Mental-y-presento-avances-en-las-obras-del-nuevo-edificio-7452',
  ),
  durazno: asse(
    'Hospital de Durazno, setiembre de 2016',
    'Hospital-de-Durazno-inauguro-nueva-planta-fisica-de-su-Servicio-de-Policlinicas-de-Salud-Mental-9188',
  ),
  florida: asse('Hospital de Florida, setiembre de 2026', 'Hospital-de-Florida-en-proceso-de-modernizacion-15518'),
  frayBentos: asse(
    'Hospital de Fray Bentos, diciembre de 2026',
    'ASSE-abrio-base-del-SAME-105-y-presento-las-obras-del-Servicio-de-Salud-Mental-15579',
  ),
  mercedes: asse('Hospital de Mercedes, octubre de 2019', 'Hospital-de-Mercedes-inauguro-nuevas-instalaciones-de-Salud-Mental-11870'),
  minas: asse(
    'Hospital de Lavalleja',
    'Hospital-de-Lavalleja-destaca-por-avances-en-historia-clinica-electronica-imagenologia-y-mejoras-en-infraestructura-10356',
  ),
  rivera: asse(
    'Hospital de Rivera, agosto de 2019',
    'Hospital-de-Rivera-Inauguracion-de-nuevo-sector-de-internacion-de-Salud-Mental-11764',
  ),
  salto: asse('Hospital de Salto, inauguración de psiquiatría', 'Area-de-Psiquiatria-se-inauguro-en-Hospital-de-Salto-4474'),
  sanCarlos: asse(
    'Hospital de San Carlos, agosto de 2018',
    'Unidad-de-Salud-Mental-en-Hospital-de-San-Carlos-fortalece-Derechos-y-la-Inclusion-Social-10888',
  ),
  sanJose: asse(
    'Hospital de San José, setiembre de 2022',
    'ASSE-inauguro-Sala-de-Internacion-de-Salud-Mental-en-el-Hospital-de-San-Jose-14023',
  ),
} satisfies Record<string, Source>;

const FROM_FIFTEEN =
  'Recibe adolescentes desde los 15 años, en los mismos sectores que las personas adultas. Tiene que haber un acompañante todo el tiempo.';
const ALONE_IN_THE_ROOM = 'Tiene una habitación individual para adolescentes. Tiene que haber un acompañante todo el tiempo.';
const HOW_LONG = 'La mayoría de las personas se queda entre 15 y 30 días, según el informe 143.';
/** Nobody says it of this ward, only of the wards of ASSE as a whole (`WARDS_IN_2025`). `isSilent` reads this line. */
const AGES_UNKNOWN = 'Qué edades recibe: las salas de ASSE lo hacen desde los 15 años, según la Institución Nacional de Derechos Humanos';
const EMERGENCY = 'Emergencia psiquiátrica, en la emergencia del hospital';
const EMERGENCY_WITHOUT_SPECIALIST = 'Emergencia psiquiátrica, en la emergencia del hospital, casi siempre sin psiquiatra de guardia';

interface Ward {
  slug: string;
  name: string;
  place: Omit<ServicePlace, 'name' | 'phones'>;
  phone: string;
  /** Its page in the site of ASSE, with the address and the phone. */
  page: string;
  /** How many beds, of when, and for whom: the card shows it. */
  summary: string;
  about: string[];
  /** When its ward is not open for sure. */
  offers?: string[];
  /** Its ages are not published. */
  adultsOnly?: true;
  unknowns?: string[];
  caveat?: string;
  sources: Source[];
  /** The day its sources were read, when it is later than the rest. */
  checkedOn?: string;
}
const ward = ({
  slug,
  name,
  place,
  phone,
  page,
  summary,
  about,
  offers,
  adultsOnly,
  unknowns = [],
  caveat,
  sources,
  checkedOn = '2026-12-26',
}: Ward): Service => ({
  slug,
  name,
  searchTitle: `${name}: internación en salud mental`,
  kind: 'publico',
  runBy: 'publico',
  people: adultsOnly ? ['adultos', 'mayores'] : ['adolescentes', 'adultos', 'mayores'],
  summary,
  about,
  offers: offers ?? ['Internación breve en salud mental, con psiquiatra y enfermería', EMERGENCY],
  access: ['Ser usuario de ASSE.', 'Ir a la emergencia del hospital: ahí te evalúan y deciden si hace falta internar.'],
  places: [{ name, ...place }],
  phones: [{ number: phone, note: 'Central del hospital: pedí por salud mental' }],
  site: `https://www.asse.com.uy/contenido/${page}`,
  unknowns: ['Horarios de visita', 'Si hay lugar hoy', ...(adultsOnly ? [AGES_UNKNOWN] : []), ...unknowns],
  caveat,
  checkedOn,
  sources: [asse(name, page), ...sources, ...(adultsOnly ? [WARDS_IN_2025] : [])],
});

export const WARDS: Service[] = [
  ward({
    slug: 'hospital-maciel',
    name: 'Hospital Maciel',
    place: { address: '25 de Mayo 174', department: 'Montevideo' },
    phone: '2915 3000',
    page: 'Hospital-Maciel-5212',
    summary: 'Sala de salud mental con 8 camas (2024), en la Ciudad Vieja de Montevideo. Desde los 15 años.',
    about: [
      'Cuatro camas son para varones y cuatro para mujeres, en dormitorios de cuatro.',
      'Recibe cuadros agudos de baja complejidad, primeros episodios y personas que además tienen otra enfermedad. Los casos más complejos iban al Vilardebó, que ya no recibe ingresos.',
      'Recibe adolescentes desde los 15 años, pero la sala no siempre tiene lugar para el acompañante.',
      'De las nueve salas que visitó la Institución Nacional de Derechos Humanos, era la única con talleres y acompañante terapéutico. No tiene patio.',
      HOW_LONG,
    ],
    caveat: 'El presidente de ASSE reconoció en diciembre de 2026 que las salas del Maciel y del Pasteur son chicas.',
    checkedOn: '2026-12-27',
    sources: [WARDS_REPORT, PLACES_IN_2024, NOTES.maciel, CHANGES_OF_DECEMBER],
  }),
  ward({
    slug: 'hospital-pasteur',
    name: 'Hospital Pasteur',
    place: { address: 'Larravide 2458', department: 'Montevideo' },
    phone: '2508 8131',
    page: 'Hospital-Pasteur-5213',
    summary: 'Sala de salud mental con 9 camas (2024), en la Unión, Montevideo. Desde los 15 años.',
    about: [
      'En 2023 tenía 8 camas: cuatro para varones y cuatro para mujeres, en dormitorios de cuatro.',
      'Recibe cuadros agudos de baja complejidad, primeros episodios y personas que además tienen otra enfermedad. Los casos más complejos iban al Vilardebó, que ya no recibe ingresos.',
      FROM_FIFTEEN,
      'El equipo tiene psiquiatría, psicología, trabajo social y enfermería. No tiene patio.',
      HOW_LONG,
    ],
    caveat: 'El presidente de ASSE reconoció en diciembre de 2026 que las salas del Maciel y del Pasteur son chicas.',
    checkedOn: '2026-12-27',
    sources: [WARDS_REPORT, PLACES_IN_2024, NOTES.pasteur, CHANGES_OF_DECEMBER],
  }),
  ward({
    slug: 'hospital-de-durazno',
    name: 'Hospital de Durazno',
    place: { address: 'Francisco Maciel s/n esquina Miguel C. Rubino', department: 'Durazno' },
    phone: '4362 7701',
    page: 'Hospital-Durazno-5258',
    summary: 'Internación en salud mental con 12 camas (agosto de 2026).',
    about: [
      'En agosto de 2026 ASSE contó 12 camas, y otras personas internadas en otros sectores del hospital.',
      'También atiende a gente de Paso de los Toros y de Flores.',
      'Las policlínicas de salud mental funcionan en un edificio aparte, dentro del hospital.',
    ],
    adultsOnly: true,
    sources: [
      {
        name: 'El Acontecer, 4 de agosto de 2026',
        url: 'https://elacontecer.com.uy/politica/cuadrado-asse-hospital-penza-durazno-tomografo-obras-ultimo-piso/',
      },
      NOTES.durazno,
      BEDS_IN_2018,
    ],
  }),
  ward({
    slug: 'hospital-de-florida',
    name: 'Hospital de Florida',
    place: { address: 'Baltasar Brum 414 esquina Lavalleja', department: 'Florida', note: 'La sala está en obras.' },
    phone: '4352 2021',
    page: 'Hospital-de-Florida-2307',
    summary: 'Sala de salud mental en obras: va a tener 9 camas. En diciembre de 2026 ASSE dijo que abre pronto.',
    about: [
      'La reforma de la sala de internación suma un lugar de aislamiento, un consultorio, enfermería propia y un lugar de recreación.',
      'Antes de la obra tenía 8 camas, en dormitorios de dos personas, y recibía desde los 15 años.',
    ],
    offers: [EMERGENCY],
    unknowns: ['Qué día abre', 'Dónde internan mientras dura la obra'],
    sources: [NOTES.florida, CHANGES_OF_DECEMBER, WARDS_REPORT],
  }),
  ward({
    slug: 'hospital-de-fray-bentos',
    name: 'Hospital de Fray Bentos',
    place: { address: 'Echevarría y Lavalleja s/n', city: 'Fray Bentos', department: 'Río Negro' },
    phone: '4562 3512',
    page: 'Hospital-de-Fray-Bentos-Rio-Negro-5261',
    summary: 'Internación en salud mental para cuadros agudos, con 13 camas. La reformaron en diciembre de 2026.',
    about: ['Tenía 11 camas y pasó a 13. La reforma anterior era de 2006.', 'Atiende también a Nuevo Berlín, San Javier y la zona rural.'],
    adultsOnly: true,
    sources: [NOTES.frayBentos],
  }),
  ward({
    slug: 'hospital-de-melo',
    name: 'Hospital de Melo',
    place: { address: 'Treinta y Tres 226', city: 'Melo', department: 'Cerro Largo' },
    phone: '4642 2175',
    page: 'Hospital-Cerro-Largo-5253',
    summary: 'Sala de salud mental en el hospital de Cerro Largo. Tenía 12 camas en 2024.',
    about: ['La Institución Nacional de Derechos Humanos visitó la sala en setiembre de 2025.'],
    offers: ['Internación en salud mental', EMERGENCY],
    adultsOnly: true,
    unknowns: ['Cuántas camas tiene hoy: el dato que encontramos es de 2024', 'Si hay psiquiatra en la emergencia'],
    checkedOn: '2026-12-27',
    sources: [PLACES_IN_2024, VISITS_IN_2025],
  }),
  ward({
    slug: 'hospital-de-mercedes',
    name: 'Hospital de Mercedes',
    place: { address: 'Florencio Sánchez 204 esquina Pozzolo', city: 'Mercedes', department: 'Soriano' },
    phone: '4532 2177',
    page: 'Hospital-de-Mercedes-Soriano-5267',
    summary: 'Unidad de salud mental con 16 camas (2024), en un edificio propio. Desde los 15 años.',
    about: [
      'Ocho camas son para varones y ocho para mujeres. Hay dormitorios de cuatro personas y otros de dos.',
      FROM_FIFTEEN,
      'El sector se inauguró en 2019 y tiene patio.',
      HOW_LONG,
    ],
    checkedOn: '2026-12-27',
    sources: [WARDS_REPORT, PLACES_IN_2024, NOTES.mercedes],
  }),
  ward({
    slug: 'hospital-de-minas',
    name: 'Hospital de Minas',
    place: { address: 'Av. Varela 1185', city: 'Minas', department: 'Lavalleja' },
    phone: '4442 2483',
    page: 'Hospital-de-Lavalleja-Minas-2308',
    summary: 'Sala de salud mental en el hospital de Lavalleja, con 11 camas (julio de 2026). Desde los 15 años.',
    about: [
      ALONE_IN_THE_ROOM,
      'Su directora dijo en julio de 2026 que casi nunca hay una cama libre.',
      'También dijo que casi nunca hay psiquiatra de guardia, sólo algunos fines de semana.',
      'Se llama Hospital Dr. Alfredo Vidal y Fuentes.',
    ],
    offers: ['Internación breve en salud mental', EMERGENCY_WITHOUT_SPECIALIST],
    checkedOn: '2026-12-27',
    sources: [
      WARDS_IN_2025,
      {
        name: 'Primera Página, entrevista a la directora, julio de 2026',
        url: 'https://primerapagina.com.uy/salud/tania-zipitria-no-hay-atrasos-en-farmacia-ni-en-la-distribucion-ni-falta-de-medicamentos/',
      },
      NOTES.minas,
    ],
  }),
  ward({
    slug: 'hospital-de-paysandu',
    name: 'Hospital de Paysandú',
    place: { address: 'Monte Caseros 520', department: 'Paysandú' },
    phone: '4722 4836',
    page: 'HOSPITAL-DEPARTAMENTAL-PAYSANDU-Escuela-del-Litoral-Galan-y-Rocha--2313',
    summary: 'Sala de salud mental con 14 camas (2024). Desde los 15 años.',
    about: [
      'Seis camas son para varones y seis para mujeres. Otras dos están en habitaciones individuales que se usan como apartados, según el informe 143.',
      'En las visitas de 2021 a 2023 había dormitorios de cinco camas o más.',
      FROM_FIFTEEN,
      'Tiene patio. El edificio es antiguo y sólo una parte está reformada.',
      HOW_LONG,
    ],
    unknowns: ['Si las obras cambian la cantidad de camas'],
    caveat:
      'La sala está en obras desde julio de 2026. Se hacen por etapas para no cortar el servicio, y su director esperaba terminar a principios de 2027, sin un plazo exacto.',
    checkedOn: '2026-12-27',
    sources: [
      WARDS_REPORT,
      PLACES_IN_2024,
      {
        name: 'El Telégrafo, 16 de julio de 2026',
        url: 'https://www.eltelegrafo.com/2026/07/comenzaron-obras-en-sala-de-psiquiatria-del-hel-trasladaran-y-ampliaran-laboratorio/',
      },
      {
        name: 'El Telégrafo, 18 de setiembre de 2026',
        url: 'https://www.eltelegrafo.com/2026/09/comenzaron-obras-para-la-instalacion-del-ascensor-en-el-hospital-mientras-avanza-la-refaccion-en-psiquiatria/',
      },
    ],
  }),
  ward({
    slug: 'hospital-de-rivera',
    name: 'Hospital de Rivera',
    place: { address: 'Bvar. Presidente Viera s/n', department: 'Rivera' },
    phone: '4622 3307',
    page: 'HOSPITAL-RIVERA-Dr-Andres-Toriani--5260',
    summary: 'Sala de salud mental con 23 camas (2024), de referencia para el norte del país.',
    about: [
      'El sector es de 2019. Tiene comedor, consultorio y dos espacios verdes.',
      'También atiende a personas con consumo de drogas y a quienes manda la Justicia.',
      'El hospital tiene un psiquiatra infantil.',
    ],
    adultsOnly: true,
    sources: [
      asse(
        'Hospital de Rivera, noviembre de 2024',
        'ASSE-inauguro-nueva-Emergencia-en-el-Hospital-de-Rivera-con-una-intervencion-de-casi-50-millones-de-pesos-y-que-beneficiara-a-75-mil-usuarios-14964',
      ),
      NOTES.rivera,
    ],
  }),
  ward({
    slug: 'hospital-de-rocha',
    name: 'Hospital de Rocha',
    place: { address: 'Av. Martínez Rodríguez esquina Treinta y Tres', department: 'Rocha' },
    phone: '4472 2608',
    page: 'Hospital-de-Rocha-5263',
    summary: 'Sala de salud mental con 22 camas (2024). Desde los 15 años.',
    about: [
      'En 2023 tenía 14 camas: siete para varones y siete para mujeres, en habitaciones de una o dos personas.',
      FROM_FIFTEEN,
      'Sólo tiene un patio chico y techado en cada ala.',
      HOW_LONG,
    ],
    checkedOn: '2026-12-27',
    sources: [WARDS_REPORT, PLACES_IN_2024],
  }),
  ward({
    slug: 'hospital-de-salto',
    name: 'Hospital de Salto',
    place: { address: 'Cervantes esquina 18 de Julio', department: 'Salto' },
    phone: '4733 3292',
    page: 'HOSPITAL-REGIONAL-SALTO-2332',
    summary: 'Sala de salud mental con 18 camas (2024). Desde los 15 años.',
    about: [
      'Nueve camas son para varones y nueve para mujeres, en dormitorios de cuatro y dos habitaciones individuales.',
      FROM_FIFTEEN,
      'Tiene patio.',
      HOW_LONG,
    ],
    checkedOn: '2026-12-27',
    sources: [WARDS_REPORT, PLACES_IN_2024, NOTES.salto],
  }),
  ward({
    slug: 'hospital-de-san-carlos',
    name: 'Hospital de San Carlos',
    place: { address: 'Av. Andrés Ceberio 519', city: 'San Carlos', department: 'Maldonado' },
    phone: '4266 9043',
    page: 'Hospital-de-San-Carlos-Florencio-Alvariza-5272',
    summary: 'Unidad de salud mental con 24 camas (2024), en Maldonado. Desde los 15 años.',
    about: [
      'Doce camas son para varones y doce para mujeres, separadas con paneles.',
      ALONE_IN_THE_ROOM,
      'Tiene patio. En la planta baja se previó un hospital de día.',
      'Su directora dijo en setiembre de 2026 que hay más demanda que camas.',
      HOW_LONG,
    ],
    unknowns: ['Si empezó la reforma que anunció ASSE, y si cambia la cantidad de camas'],
    caveat:
      'En agosto de 2026 ASSE anunció obras en esta sala. Ese mes el hospital dejó sin efecto el llamado para arreglar la humedad de la planta alta, con la recomendación de hacer otro, que no encontramos.',
    checkedOn: '2026-12-27',
    sources: [
      WARDS_REPORT,
      PLACES_IN_2024,
      WARDS_IN_2025,
      NOTES.sanCarlos,
      {
        name: 'la diaria, setiembre de 2026',
        url: 'https://ladiaria.com.uy/maldonado/articulo/2026/9/evangeliza-baeza-nueva-directora-del-hospital-de-san-carlos-siempre-quise-tener-la-oportunidad-de-hacer-algo-para-mi-pueblo/',
      },
      WORKS_OF_2026,
      {
        name: 'Compras Estatales, Licitación Abreviada 2/2026 del Hospital de San Carlos',
        url: 'https://www.comprasestatales.gub.uy/consultas/detalle/id/1332612',
      },
    ],
  }),
  ward({
    slug: 'hospital-de-san-jose',
    name: 'Hospital de San José',
    place: {
      address: 'Dámaso A. Larrañaga entre Vidal y Di Martino',
      city: 'San José de Mayo',
      department: 'San José',
      note: 'Llamá antes: no está claro si la sala funciona hoy.',
    },
    phone: '4342 3621',
    page: 'Hospital-de-San-Jose-de-Mayo-San-Jose-5266',
    summary: 'Sala de salud mental con 7 camas (2024), casi sólo para personas adultas. Llamá antes: no está claro si hoy funciona.',
    about: [
      'La sala abrió en setiembre de 2022, con dormitorios de dos personas, baño privado y patio.',
      'Los adolescentes se internan en las salas generales del hospital. En la de salud mental sólo entran los que manda INAU.',
      HOW_LONG,
    ],
    offers: ['Internación breve en salud mental, si la sala está abierta', EMERGENCY],
    unknowns: ['Si la sala está abierta hoy'],
    caveat:
      'En diciembre de 2026 el presidente de ASSE la nombró entre las que van a abrir. Días antes, de visita en ese hospital, había hablado de mejorar las condiciones de la sala, así que puede estar funcionando.',
    checkedOn: '2026-12-27',
    sources: [
      WARDS_REPORT,
      PLACES_IN_2024,
      NOTES.sanJose,
      CHANGES_OF_DECEMBER,
      {
        name: 'San José Ahora, 14 de diciembre de 2026',
        url: 'https://sanjoseahora.com.uy/2026/12/14/asse-invirtio-mas-de-41-millones-en-las-obras-del-hospital-de-san-jose/',
      },
      {
        name: 'San José Ya, 17 de diciembre de 2026',
        url: 'https://www.sanjoseya.com/articulo/2026/12/alvaro-danza-anuncio-que-se-preve-mejorar-las-condiciones-de-la-sala-de-salud-mental-del-hospital-de-san-jose.php',
      },
    ],
  }),
  ward({
    slug: 'hospital-de-treinta-y-tres',
    name: 'Hospital de Treinta y Tres',
    place: { address: 'José Enrique Rodó y Manuel Cacheiro', department: 'Treinta y Tres' },
    phone: '4452 2002',
    page: 'Hospital-de-Treinta-y-Tres-5262',
    summary: 'Sala de salud mental en el hospital departamental. Tenía 10 camas en 2024.',
    about: ['La Institución Nacional de Derechos Humanos visitó la sala en setiembre de 2025.', 'Se llama Hospital José O. Percovich.'],
    offers: ['Internación en salud mental', EMERGENCY],
    adultsOnly: true,
    unknowns: ['Cuántas camas tiene hoy: el dato que encontramos es de 2024', 'Si hay psiquiatra en la emergencia'],
    checkedOn: '2026-12-27',
    sources: [PLACES_IN_2024, VISITS_IN_2025],
  }),
];

/** What the wards have in common, with the address and the phone of each one. */
export const WARDS_TOGETHER: Service = {
  slug: 'salas-salud-mental-hospitales',
  name: 'Salas de salud mental en hospitales generales de ASSE',
  kind: 'publico',
  runBy: 'publico',
  people: ['adolescentes', 'adultos', 'mayores'],
  summary: 'Internación en salud mental dentro de hospitales públicos generales, para usuarios de ASSE.',
  about: [
    'Se entra por la emergencia del hospital, donde deciden si hace falta internar.',
    'La ley pide que la internación se haga en un hospital general y sea lo más breve posible.',
    'La mayoría recibe adolescentes desde los 15 años, en los mismos sectores que las personas adultas, y pide que siempre haya un acompañante.',
    'Las del interior solían estar llenas y con lista de espera en 2025. Entonces internan en otras salas del hospital.',
    'Cada hospital tiene su ficha, con sus camas y lo que se sabe de su sala. Están en la página de internación.',
  ],
  offers: ['Internación en salud mental', 'Emergencia psiquiátrica en el hospital'],
  access: ['Ser usuario de ASSE.', 'Ir a la emergencia del hospital: el ingreso se decide ahí.'],
  professionals: ['El informe 143 del Mecanismo Nacional de Prevención describe nueve salas: plazas, equipo y condiciones.'],
  places: WARDS.flatMap(({ places, phones }) => places.map((place) => ({ ...place, phones: phones.map(({ number }) => ({ number })) }))),
  phones: [],
  site: 'https://www.asse.com.uy/',
  unknowns: ['Horarios de visita de cada sala', 'Si hay lugar hoy', 'Si todos los hospitales reciben menores de 18 años hoy'],
  caveat:
    'Los teléfonos son las centrales de los hospitales. En las visitas de 2021 a 2023, algunas salas derivaban los casos más complejos al Hospital Vilardebó, que desde diciembre de 2026 no recibe nuevas internaciones.',
  checkedOn: '2026-12-26',
  sources: [
    WARDS_IN_2025,
    WARDS_REPORT,
    { name: 'IMPO: Ley 19.529 de Salud Mental', url: 'https://www.impo.com.uy/bases/leyes/19529-2017' },
    ...WARDS.map(({ sources }) => sources[0]!),
  ],
};
