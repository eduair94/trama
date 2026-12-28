import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { load } from 'cheerio';
import { CEILINGS, INSTITUTIONS, institution as entryOf, type InstitutionKey } from '@/content/institutions';
import { PRIVATE_PRACTICE } from '@/content/private-practice';
import { REMOVED } from '@/content/removed-psychiatrists';
import { TEACHERS } from '@/content/teaching';
import { today } from '@/lib/dates';
import { fingerprint, type Care, type Listed, type OnlyRegistered, type Place, type Practice } from '@/lib/psychiatrists';
import { plain, slugify } from '@/lib/text';
import { fetchText, mapLimit } from './http';

/*
 * The directory of psychiatrists: writes `content/psychiatrists.json`. `.github/workflows/directory.yml` runs it every
 * week and publishes the result; a person can run it too (`npm run jobs -- psychiatrists`). What it cannot settle on its
 * own it leaves as it was and reports in a line that starts with REVISAR, which turns that run red. A page that fails is
 * read again a little later in the same run, and one that is only down waits: it is reported when three weeks go by.
 *
 * Everybody with a title in psychiatry in the register of the Ministry is listed. `people` are those an institution, or
 * their own page, says where they work; `others` are only in the register, which also keeps people who no longer
 * practise, so the site says that it does not know. Its identity numbers are used here to count people and are never
 * written down.
 */
const FILE = 'content/psychiatrists.json';
/** MP asks programs to prove they are a browser, so a person saves its pages from time to time. */
const MP_COPIES = 'data/mp';

export interface Name {
  given: string;
  family: string;
  /** The surname comes first and nothing says where it ends: "DEL PRIORE SANTIAGO". */
  unsplit?: string;
}
export interface Row extends Name {
  care?: Care;
  place?: Place;
  role?: string;
}
export interface Registered {
  id: string;
  name: string;
  titles: Care[];
}

/** Could not read it today; next week may be fine. Any other failure means that something changed. */
class NotNow extends Error {}
/** Reads a page for `readAgain`, which remembers what arrived. */
type Get = typeof fetchText;

const tidy = (text: string) => text.replace(/\s+/g, ' ').trim();
const TITLE = /^(?:(?:prof|adj|agd[ao]|dr|dra)\s*\.?\s+)+/i;
const untitled = (text: string) => tidy(text.replace(/\(.*?\)|\*/g, ' ')).replace(TITLE, '');
/** "Lyford-Pike" and "de los Santos" as the words the register has. */
const words = (text: string) =>
  plain(text)
    .replace(/\bma\./g, 'maria')
    .split(/[^a-z]+/)
    .filter((word) => word.length > 1 && !/^(de|del|la|las|los|di|da|do|dos|y)$/.test(word));

/** "Dra. Inés Aramendi": the last word is the surname. */
export const givenFirst = (text: string): Name => {
  const parts = untitled(text).split(' ');
  return { given: parts.slice(0, -1).join(' '), family: parts.at(-1)! };
};
/** "Dra. AGUERRE MARIA MAGDALENA" */
export const familyFirst = (text: string): Name => {
  const [family = '', ...given] = untitled(text).split(' ');
  return { given: given.join(' '), family, unsplit: untitled(text) };
};
/** "BRANDO, MARIA VICTORIA" */
export const withComma = (text: string): Name => {
  const [family = '', given = ''] = untitled(text).split(',').map(tidy);
  return { given, family };
};

const careOf = (specialty: string): Care =>
  /infantil|pedi[aá]tric|niñ/i.test(specialty) ? 'ninos' : /adolesc/i.test(specialty) ? 'adolescentes' : 'adultos';
const NOTES: [RegExp, string][] = [
  [/repetici[oó]n/i, 'Sólo para repetir medicación'],
  [/orientativa/i, 'Consulta médica orientativa'],
  [/adiccion/i, 'Consulta de adicciones'],
  [/inmediata/i, 'Atención inmediata'],
];
/** What the name of the specialty limits the visit to. */
const noteOf = (specialty: string) => NOTES.find(([pattern]) => pattern.test(specialty))?.[1];

/**
 * Where each clinic is, read on the page of its institution or from its address there. Names mislead: "Policlínico
 * Colonia" is on a street of Montevideo and "Golf" is not in Punta del Este. So nothing is guessed: a clinic that is
 * not here stops the job until somebody looks it up.
 */
const CLINICS: Record<string, string[]> = {
  Montevideo: [
    ...['Sede Central', 'Carrasco', 'Golf', 'Setiembre', 'Policlínico Colonia', 'Centro "Carlos Comba"', 'Maroñas "Delma Oreiro"'],
    ...[
      'La Teja "Aldo José Tosi"',
      'Prado / Sayago "Prudencia Castro"',
      'Agraciada',
      'Bulevar',
      'Bulevar II',
      'Cerro',
      'Colón',
      'Cordón',
      'La Blanqueada',
      'Malvín',
    ],
    ...['Malvín Norte', 'Parque Batlle', 'Parque Posadas', 'Piedras Blancas', 'Portones', 'Punta Carretas', 'Sur y Palermo', 'Vilamajo'],
  ],
  Canelones: [
    'Horneros',
    'Ciudad de la Costa',
    'Lagomar',
    'Solymar',
    'Atlántida',
    'Barros Blancos',
    'Ciudad de Canelones',
    'La Floresta',
    'Las Piedras',
    'Paso Carrasco',
    'Salinas',
  ],
  Maldonado: ['Punta del Este', 'Ciudad de Maldonado', 'Piriápolis'],
};
export function departmentOf(clinic: string) {
  const found = Object.keys(CLINICS).find((department) => CLINICS[department]!.includes(clinic));
  if (!found) throw new Error(`falta decir en CLINICS en qué departamento queda "${clinic}"`);
  return found;
}
/** Every way they write hours, as "Lunes 08:00 a 09:00 y 09:40 a 11:40 (2do)"; some glue two ranges together. */
const hoursOf = (text: string) =>
  tidy(
    text
      .replace(/\s*-\s*/g, ' a ')
      .replace(/\s*\|\s*/g, ' y ')
      .replace(/(\d\d:\d\d|\))(?=\d\d:\d\d)/g, '$1 y ')
      .replace(/(\d)\(/g, '$1 (')
      .replace('Sábados', 'Sábado'),
  ).replace(/,$/, '');
const dayOf = (hours: string) => DAYS.findIndex((day) => hours.startsWith(day));
/** An institution may give each day in a row of its own. */
const byDay = (hours: string[]) => hours.toSorted((a, b) => dayOf(a) - dayOf(b));
const placeOf = (name: string, more: Partial<Place> = {}): Place => ({ name, department: departmentOf(name), ...more });

export function parseBritanico(json: string, care: Care): Row[] {
  const $ = load((JSON.parse(json) as { resultados_html: string }).resultados_html);
  return $('.horarios-medico')
    .toArray()
    .flatMap((block) => {
      const name = withComma($(block).find('.text-primary').first().text());
      return $(block)
        .find('.horarios-grid')
        .toArray()
        .map((line) => {
          const clinic = tidy($(line).children().eq(1).text()).replace(/^(Clínica:?\s*)+/, '');
          const site = clinic === 'CENTRAL' ? 'Sede Central' : clinic.charAt(0) + clinic.slice(1).toLowerCase();
          const hours = $(line)
            .find('.horarios-mobile > div')
            .toArray()
            .map((day) => hoursOf($(day).text().replace(':', '')));
          return { ...name, care, place: placeOf(site === 'Punta del este' ? 'Punta del Este' : site, { hours }) };
        });
    });
}

export function parseCosem(html: string, care: Care): Row[] {
  const $ = load(html);
  // Each clinic has a heading and a row of titles. A heading we miss would put its doctors in the clinic above.
  if ($('.equipo_separador').length !== $('.equipo_titulo').length) throw new Error('cambió la forma de nombrar las clínicas');
  let place: Place | undefined;
  const rows: Row[] = [];
  for (const node of $('.contendor_horarios_medicos .equipo_separador, .contendor_horarios_medicos .equipo_entrada').toArray()) {
    if ($(node).hasClass('equipo_separador')) {
      const [name = '', address] = tidy($(node).text()).split(/ - (.*)/);
      place = placeOf(
        name
          .replace(/^Policlínico /, '')
          .replace('Malvin', 'Malvín')
          .replace('Pque.', 'Parque'),
        { address },
      );
      continue;
    }
    const cells = $(node)
      .find('.equipo_valor')
      .toArray()
      .map((cell) => tidy($(cell).text()));
    const hours = [...(cells[2] ?? '').matchAll(/([A-Za-zÁÉÍÓÚáéíóú]+):\s*([^A-Za-z]+)/g)].map((day) => hoursOf(`${day[1]} ${day[2]}`));
    if (!place || !cells[0]) throw new Error('hay una fila sin clínica o sin nombre');
    rows.push({ ...familyFirst(cells[0]), care, place: { ...place, hours } });
  }
  return rows;
}

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
export function parseEvangelico(html: string): Row[] {
  const $ = load(html);
  return $('table tbody tr')
    .toArray()
    .map((line) => {
      const [site, ...days] = $(line)
        .find('td')
        .toArray()
        .slice(1)
        .map((cell) => tidy($(cell).text()));
      return { name: $(line).find('p').eq(0).text(), specialty: $(line).find('p').eq(1).text(), site: site ?? '', days };
    })
    .filter(({ specialty }) => /psiquiatr/i.test(specialty))
    .map(({ name, specialty, site, days }) => ({
      ...givenFirst(name),
      care: careOf(specialty),
      place: placeOf(site, {
        note: noteOf(specialty),
        hours: days.flatMap((hours, day) => (/\d/.test(hours) ? hoursOf(`${DAYS[day]} ${hours}`) : [])),
      }),
    }));
}

export function parseCasmu(html: string): Row[] {
  const $ = load(html);
  return $('tr')
    .toArray()
    .map((line) => [1, 2, 3, 4].map((column) => tidy($(line).find(`.column-${column}`).text())))
    .filter(([specialty]) => /^siquiatr/i.test(specialty!))
    .map(([specialty, name, site, address]) => ({
      ...givenFirst(name!),
      care: careOf(specialty!),
      place: placeOf(site!, { note: noteOf(specialty!), address }),
    }));
}

interface MpDoctor {
  title: string;
  especialidad: { name: string }[];
  clinica: { name: string }[];
}
export function parseMp(html: string): Row[] {
  const context = JSON.parse(load(html)('.mp-medicos').attr('data-wp-context') ?? '{}') as Record<string, unknown>;
  const lists = Object.values(context).filter((value): value is MpDoctor[] => Array.isArray(value) && !!value[0]?.especialidad);
  // No list means the page changed; an empty answer would pass for "nobody works here".
  if (!lists.length) throw new Error('la página ya no trae la lista de médicos');
  return lists
    .flat()
    .flatMap((doctor) =>
      doctor.especialidad
        .filter((specialty) => /^psiquiatr/i.test(specialty.name))
        .flatMap((specialty) =>
          doctor.clinica.map((clinic) => ({ ...givenFirst(doctor.title), care: careOf(specialty.name), place: placeOf(clinic.name) })),
        ),
    );
}

/** Clinics of an agenda: as it writes them, then name, department and address, read on the site of the institution. */
type Clinics = Record<string, [name: string, department: string, address?: string]>;
/** "Sede Central" is several buildings and the agenda does not say which. */
const ASESP_CLINICS: Clinics = {
  'Sede Central': ['Sede Central', 'Montevideo'],
  'CLINICA DEL PRADO': ['Clínica del Prado', 'Montevideo', '19 de Abril 3322'],
  'POLICLINICA AGUADA': ['Policlínica Aguada', 'Montevideo', 'Yí 1775'],
  'POLICLINICA DEL CENTRO': ['Policlínica del Centro', 'Montevideo', 'Colonia 1329'],
  'POLICLINICA COLON': ['Policlínica Colón', 'Montevideo', 'Av. Eugenio Garzón 2003 bis'],
  'CLINICA ROMULO ARDAO': ['Clínica Rómulo Ardao', 'Montevideo', 'Paysandú 1094'],
  'CLINICA NUEVOCENTRO': ['Clínica Nuevocentro', 'Montevideo', 'Nuevocentro Shopping, tercer nivel'],
  'CLINICA PUNTA CARRETAS': ['Clínica Punta Carretas', 'Montevideo', 'José Ellauri 350'],
  'POLICLINICA UNION': ['Policlínica Unión', 'Montevideo', 'Enrique Clay 2646'],
  'CLINICA LAS TORRES': ['Clínica Las Torres', 'Montevideo', 'Av. Luis Alberto de Herrera 1223'],
  'CLINICA PUNTA GORDA': ['Clínica Punta Gorda', 'Montevideo', 'Av. Gral. Paz 1429'],
  'POLICLINICA BELVEDERE': ['Policlínica Belvedere', 'Montevideo', 'Pedro Visca 4223'],
  'PIEDRAS BLANCAS': ['Piedras Blancas', 'Montevideo', 'José Belloni 4390'],
  'SEDE LAS PIEDRAS': ['Sede Las Piedras', 'Canelones', 'Lavalleja 655'],
  'SEDE PANDO': ['Sede Pando', 'Canelones', 'Iturria y Lavalleja'],
  'SEDE PINAMAR': ['Sede Pinamar', 'Canelones', 'Ruta Interbalnearia km 37'],
  'SEDE CIUDAD DE LA COSTA': ['Sede Ciudad de la Costa', 'Canelones', 'Av. Giannattasio km 22.500'],
  'POLICLINICA ATLANTIDA': ['Policlínica Atlántida', 'Canelones', 'Rambla Costanera y Gral. Artigas'],
  'SEDE CANELONES': ['Sede Canelones', 'Canelones', 'Batlle y Ordóñez 669'],
  'POLICLINICA PUNTA DEL ESTE': ['Policlínica Punta del Este', 'Maldonado', 'Av. Roosevelt y Thomas Jefferson'],
  'POLICLINICA PIRIAPOLIS': ['Policlínica Piriápolis', 'Maldonado', 'Av. Gral. Artigas y Niza'],
  'VILLA RIVES AE': ['Villa Rives', 'San José', 'Ruta 1 km 24,500'],
  'SEDE SECUNDARIA PLAYA PASCUAL': ['Sede Playa Pascual', 'San José', 'Ruta 1 km 32'],
};
/** Its page of centres gives no address for Nicolich, only that it belongs to its Canelones area, nor names Pocitos. */
const MUCAM_CLINICS: Clinics = {
  CENTRAL: ['Central', 'Montevideo', 'Av. 8 de Octubre 2492'],
  MALVIN: ['Malvín Alto', 'Montevideo', 'Veracierto 2563'],
  CERRITO: ['Cerrito', 'Montevideo', 'Av. Gral. Flores 4173'],
  'PASO CERRO': ['Paso Cerro', 'Montevideo', 'Carlos María Ramírez 1032'],
  COLON: ['Colón', 'Montevideo', 'Av. Garzón 1907'],
  'PIEDRAS BLANCAS': ['Piedras Blancas', 'Montevideo', 'José Belloni 4918'],
  PRADO: ['Prado', 'Montevideo', 'Av. Juan Carlos Blanco 3310'],
  POCITOS: ['Pocitos', 'Montevideo'],
  'LAS PIEDRAS': ['Las Piedras', 'Canelones', 'Gral. Flores 591'],
  SOLYMAR: ['Solymar', 'Canelones', 'Av. Giannattasio km 22.800'],
  'EL PINAR': ['El Pinar', 'Canelones', 'Av. Giannattasio km 29'],
  'PASO CARRASCO': ['Paso Carrasco', 'Canelones', 'Camino Carrasco 6'],
  PANDO: ['Pando', 'Canelones', 'Av. Artigas y Montevideo'],
  'CANELON CHICO': ['Canelón Chico', 'Canelones', 'Ruta 67 km 30'],
  SAUCE: ['Sauce', 'Canelones', 'San Miguel 1374'],
  NICOLICH: ['Colonia Nicolich', 'Canelones'],
  ROCHA: ['Rocha', 'Rocha', 'Florencio Sánchez 200'],
  'LA PALOMA': ['La Paloma', 'Rocha', 'Av. La Paloma s/n'],
};
const SMI_CLINICS: Clinics = {
  SANATORIO: ['Sanatorio', 'Montevideo', 'Luis Alberto de Herrera 2275'],
  CENTRO: ['Centro', 'Montevideo', 'Mercedes 1290'],
  'CENTRO DE SALUD LA TEJA': ['Centro de Salud La Teja', 'Montevideo', 'Carlos María Ramírez 732'],
  'CENTRO DE SALUD MALVÍN ALTO': ['Centro de Salud Malvín Alto', 'Montevideo', 'Veracierto 2489'],
  'CLINICA DEL NIÑO Y ADOLESCENTE': ['Clínica del Niño y Adolescente', 'Montevideo', 'Luis Alberto de Herrera 2431'],
  'CLINICA RICALDONI': ['Clínica Ricaldoni', 'Montevideo', 'Av. Cataluña 3103'],
  'SEDE CIUDAD DE LA COSTA': ['Sede Ciudad de la Costa', 'Canelones', 'Av. Giannattasio M.42 S.3'],
};
/** The three biggest mutualistas show the same program inside a frame: a table whose first row names the columns. */
const AGENDAS = {
  asesp: {
    url: 'https://www.asesp.com.uy/mvdcaad35/acasasadheridas.aspx',
    lists: { adultos: 35, infantil: 36, adolescentes: 152, 'atención inmediata': 330 },
    clinics: ASESP_CLINICS,
    read: withComma,
  },
  mucam: {
    url: 'https://www.medicauruguaya.com.uy/mvdcaad/acasasadheridas.aspx',
    lists: { adultos: 371, infantil: 394 },
    clinics: MUCAM_CLINICS,
    read: familyFirst,
  },
  smi: {
    url: 'https://www.smi.com.uy/mvdcaad/acasasadheridas.aspx',
    lists: { adultos: 9920, infantil: 9930, adolescentes: 9935 },
    clinics: SMI_CLINICS,
    read: withComma,
  },
} satisfies Partial<Record<InstitutionKey, object>>;
type AgendaKey = keyof typeof AGENDAS;

export function parseAgenda(html: string, key: AgendaKey): { rows: Row[]; pages: number } {
  const $ = load(html);
  const { read, clinics } = AGENDAS[key] as { read: (text: string) => Name; clinics: Clinics };
  const [titles = [], ...lines] = $('#listado tr')
    .toArray()
    .map((line) =>
      $(line)
        .children('th, td')
        .toArray()
        .map((cell) => tidy($(cell).text())),
    );
  const column = (pattern: RegExp) => titles.findIndex((title) => pattern.test(title));
  const [name, specialty, clinic] = [column(/^m[eé]dico/i), column(/^especialidad/i), column(/^(polic|sede)/i)];
  const [branch, frequency] = [column(/^dependencia/i), column(/^frecuencia/i)];
  const days = DAYS.map((day) => ({ day, at: titles.findIndex((title) => plain(day).startsWith(plain(title).replace(/\.$/, '') || '-')) }));
  if (Math.min(name, specialty, clinic, ...days.slice(0, 5).map(({ at }) => at)) < 0)
    throw new Error('cambiaron las columnas de la agenda');
  const rows = lines.map((cells): Row => {
    const written = tidy(cells[clinic]!.replace(/\(sucursal\)/i, ''));
    const known = clinics[written];
    if (!known) throw new Error(`falta decir en qué departamento queda "${written}"`);
    const [site, department, address] = known;
    const annex = /^anexo \d+$/i.test(cells[branch] ?? '') ? `, ${cells[branch]!.toLowerCase()}` : '';
    const when = cells[frequency] ? ` (${cells[frequency]})` : '';
    return {
      // Its pages lose the "Ñ" of the names.
      ...read(cells[name]!.replace(/\?/g, 'Ñ')),
      care: careOf(cells[specialty]!),
      place: {
        name: `${site}${annex}`,
        department,
        // The annex is another building.
        ...(!annex && { address }),
        note: noteOf(cells[specialty]!),
        hours: days.flatMap(({ day, at }) =>
          /\d/.test(cells[at] ?? '') ? hoursOf(`${day} ${cells[at]!.replace(/,\s*(?=\d)/g, ' y ')}${when}`) : [],
        ),
      },
    };
  });
  const last = $('.paginado a').last().attr('href');
  return { rows, pages: Number(last?.match(/,(\d+)$/)?.[1] ?? 1) };
}
/** More pages than any list has: a wrong number of pages must not become hundreds of requests. */
const MAX_PAGES = 15;
async function readAgenda(key: AgendaKey, get: Get) {
  const { url, lists } = AGENDAS[key];
  const rows: Row[] = [];
  for (const [list, id] of Object.entries(lists)) {
    const first = parseAgenda(await get(`${url}?0,0,${id},1`), key);
    if (first.pages > MAX_PAGES) throw new Error(`la lista "${list}" dice tener ${first.pages} páginas`);
    rows.push(...filled(key, first.rows, list));
    for (let page = 2; page <= first.pages; page++)
      rows.push(...filled(key, parseAgenda(await get(`${url}?0,0,${id},${page}`), key).rows, `${list}, página ${page}`));
  }
  return rows;
}

/** What a block says, line by line. */
const linesOf = (html: string) =>
  load(html.replace(/<\/?(br|p|li)\b[^>]*>/gi, '\n'))
    .text()
    .split('\n')
    .map(tidy)
    .filter((line) => /\p{L}/u.test(line));
/** Small institutions give a list of names under each specialty and no more. */
const named = (names: string[], specialty: string, place?: string): Row[] =>
  names.map((name) => ({
    ...givenFirst(name.replace(/\.$/, '')),
    care: careOf(specialty),
    ...(place && { place: { name: place, department: place } }),
  }));
const ofPsychiatry = (specialty: string) => /^psiquiatr/i.test(specialty);

export function parseMedicare(html: string): Row[] {
  const $ = load(html);
  return $('p')
    .toArray()
    .flatMap((node) => {
      const specialty = tidy($(node).children('b').text());
      return ofPsychiatry(specialty)
        ? named(
            linesOf(
              $(node)
                .html()!
                .replace(/<b>.*?<\/b>/, ''),
            ),
            specialty,
          )
        : [];
    });
}
/** One page per specialty. A name may carry its town: "Dra. Ana Prueba – Bella Unión". */
export function parseGremeda(html: string, care: Care): Row[] {
  const $ = load(html);
  return $('.especialista-card h3')
    .toArray()
    .map((node) => tidy($(node).text()).split(/ [–-] /))
    .filter(([name]) => !/dyas cardinal/i.test(name!))
    .map(([name, town]) => ({
      ...givenFirst(name!.replace(/^jef[ea] m[eé]dic[oa] /i, '')),
      care,
      place: { name: town ?? 'Artigas', department: 'Artigas' },
    }));
}
export function parseCamedur(html: string): Row[] {
  const $ = load(html);
  return $('.qodef-e-title-holder')
    .toArray()
    .flatMap((node) => {
      const specialty = tidy($(node).find('.qodef-e-title').text());
      const paragraphs = $(node).next('.qodef-e-content').find('p').toArray();
      return ofPsychiatry(specialty)
        ? named(
            paragraphs.flatMap((line) => linesOf($(line).html()!)),
            specialty,
            'Durazno',
          )
        : [];
    });
}
export function parseAmedrin(html: string): Row[] {
  const $ = load(html);
  return $('.toggle')
    .toArray()
    .flatMap((node) => {
      const specialty = tidy($(node).find('.toggle-title').text());
      const paragraphs = $(node).find('.inner-toggle-wrap p').toArray();
      return ofPsychiatry(specialty)
        ? named(
            paragraphs.flatMap((line) => linesOf($(line).html()!)),
            specialty,
            'Río Negro',
          )
        : [];
    });
}
export function parseIac(html: string): Row[] {
  const $ = load(html);
  return $('li')
    .toArray()
    .map((node) => tidy($(node).text()).split(/:\s*/))
    .filter(([specialty, name]) => ofPsychiatry(specialty!) && name)
    .flatMap(([specialty, name]) => named([name!], specialty!, 'Treinta y Tres'));
}

export const parseSummum = (json: string): Row[] =>
  (JSON.parse(json) as { data: { results: { especialidad: string; prestador: string }[] } }).data.results
    .filter((row) => /^psiquiatr/i.test(row.especialidad))
    .map((row) => ({ ...familyFirst(row.prestador), care: careOf(row.especialidad) }));

/** COMEPA and CAMEC: a folded list per specialty. */
export function parseFolded(html: string, title: string, read: (text: string) => Name, department: string): Row[] {
  const $ = load(html);
  return $(title)
    .toArray()
    .filter((node) => /^psiquiatr/i.test(tidy($(node).text())))
    .flatMap((node) =>
      $(node)
        .parent()
        .find('li')
        .toArray()
        .map((item) => ({
          ...read($(item).text().replace(' ,', ',')),
          care: careOf($(node).text()),
          place: { name: department, department },
        })),
    );
}

/** Whoever is still studying the specialty is left out. */
export function parseCamoc(html: string): Row[] {
  const $ = load(html);
  return $('tr')
    .toArray()
    .map((line) =>
      $(line)
        .find('td')
        .toArray()
        .map((cell) => tidy($(cell).text())),
    )
    .filter(([, specialty]) => /^psiquiatr/i.test(specialty ?? '') && !/posgrado/i.test(specialty!))
    .map(([name, specialty]) => ({ ...withComma(name!), care: careOf(specialty!), place: { name: 'Colonia', department: 'Colonia' } }));
}

/** Titles of the register that make a psychiatrist; nursing and therapy ones also carry the word. */
const SPECIALIST = /^(ESPECIALISTA EN )?PSIQUIATRIA( (INFANTIL|PEDIATRICA|DE NIÑOS Y ADOLESCENTES))?$/;
export function parseRegister(csv: string): Registered[] {
  const found = new Map<string, Registered>();
  for (const line of csv.split(/\r?\n/)) {
    const cells = line.split(';').map((cell) => cell.replace(/^"|"$/g, ''));
    const [, id = '', name = '', , title = '', status] = cells;
    if (status !== 'Habilitado' || !SPECIALIST.test(title)) continue;
    const person = found.get(id) ?? { id, name: tidy(name.replace(' - ', ' ')), titles: [] };
    const care = careOf(title);
    if (!person.titles.includes(care)) person.titles.push(care);
    found.set(id, person);
  }
  return [...found.values()];
}

export type Match =
  | { person: Registered; name: Name }
  | { problem: 'sin apellido o nombre' | 'no está en el registro' | 'más de una persona' | 'antes podía ser más de una persona' };
/** People whose page and register spell the name differently, checked one by one: words of the page, name in the register. */
const SAME_PERSON: Record<string, string> = {
  'carolina cafarelli': 'CAROLINA SARA CAFFARELLI CREMONA',
  'concepcion ballocco maria': 'MARIA CONCEPCION BALLOCO NEIRA',
  'elbio riglos': 'ELVIO ANTONIO RIGLOS SOTO',
  'florencia pamparato rubino': 'FLORENCIA PAMPARATO RUBIDO',
  'geovana andrade': 'GEOVANNA GABRIELA ANDRADE MONTALVO',
  'jorge panizo marquez': 'JORGE LUIS PANIZO MARQUES',
  'luis maria kempner lorenzo losad': 'LUIS MARIA KEMPNER LORENZO Y LOSADA',
  // CASMU writes the service after the name.
  'maria lia redes salud mental perinatal': 'MARIA LIA REDES LOPERENA',
  'maria piedra oyenard': 'MARIA LOURDES PIEDRA OYERNAD',
  'mariana acheriteguy': 'MARIANA ARCHERITEGUY CABRERA',
  'mirelle oyarzun': 'MIREILLE HAYDEE OYARZUN SECONDO',
  // The congress of child psychiatry of 2024 lists the same teacher, in Paysandú, as "Oneto".
  'sergio onetto': 'SERGIO GUSTAVO ONETO MEDINA',
  'vanesa chappe': 'VANESSA STEPHANIE CHAPPE TEMPERAN',
};
/**
 * Finds one person, or none: a page about the wrong doctor is worse than no page. Every word has to be in the
 * register, initials included, and spelled the same: Fernández and Hernández are a letter apart, Mario and María too.
 * A surname on its own has to be the first one.
 */
const reviewed = (name: Name) => SAME_PERSON[words(name.unsplit ?? `${name.given} ${name.family}`).join(' ')];
const isReviewed = (name: Name) => reviewed(name) !== undefined;
/** Somebody we already list, also after the Ministry adds or drops one of their names. */
export function inRegister(name: string, register: Registered[]) {
  const exact = register.filter((person) => person.name === name);
  if (exact.length) return exact.length === 1 ? exact[0] : undefined;
  const known = words(name);
  const alike = register.filter((person) => {
    const official = words(person.name);
    const [short, long] = official.length < known.length ? [official, known] : [known, official];
    return short.length > 2 && short.every((word) => long.includes(word));
  });
  return alike.length === 1 ? alike[0] : undefined;
}
/** How the register writes today each name we already list. A name that has its own entry is never the new name of another. */
export function tracer(listed: { register: string }[], register: Registered[]) {
  const named = new Set(listed.map((earlier) => earlier.register));
  const official = new Set(register.map((person) => person.name));
  return (name: string) => {
    if (official.has(name)) return name;
    const today = inRegister(name, register)?.name;
    return today && !named.has(today) ? today : undefined;
  };
}
/** Names that left the register while a new one, all but one word the same, came in: probably a corrected letter. */
export function misspelled(listed: { register: string }[], register: Registered[]) {
  const nameNow = tracer(listed, register);
  const named = new Set(listed.map((earlier) => earlier.register));
  const arrived = register.filter((person) => !named.has(person.name)).map((person) => words(person.name));
  return listed.filter((earlier) => {
    if (nameNow(earlier.register) || REMOVED.includes(fingerprint(earlier.register))) return false;
    const old = words(earlier.register);
    return arrived.some((now) => now.length === old.length && now.filter((word) => !old.includes(word)).length === 1);
  }).length;
}
export function matchName(name: Name, register: Registered[]): Match {
  const known = reviewed(name);
  const same = register.filter((person) => person.name === known);
  if (same.length === 1) return { person: same[0]!, name };
  if (!name.unsplit) return matchSplit(name, register);
  const parts = name.unsplit.split(' ');
  const tries = parts
    .slice(1)
    .map((_, n) => matchSplit({ family: parts.slice(0, n + 1).join(' '), given: parts.slice(n + 1).join(' ') }, register));
  const found = tries.filter((match) => 'person' in match);
  const people = new Set(found.map((match) => match.person.id));
  if (people.size > 1) return { problem: 'más de una persona' };
  return (
    found[0] ??
    tries.find((match) => 'problem' in match && match.problem === 'más de una persona') ??
    tries[0] ?? { problem: 'sin apellido o nombre' }
  );
}
const initials = (text: string) =>
  plain(text)
    .match(/(?<![a-z])[a-z](?![a-z])/g)
    ?.filter((letter) => letter !== 'y') ?? [];
function matchSplit(name: Name, register: Registered[]): Match {
  const [given, family] = [words(name.given), words(name.family)];
  if (!given.length || !family.length) return { problem: 'sin apellido o nombre' };
  const firstNames = new Set(register.map((person) => words(person.name)[0]));
  const people = register.filter((person) => {
    const official = words(person.name);
    const places = [...given, ...family].map((word) => official.indexOf(word));
    if (places.includes(-1) || new Set(places).size < places.length) return false;
    const surname = places[given.length]!;
    if (places.slice(0, given.length).some((place) => place > surname)) return false;
    const free = official.map((word, place) => ({ word, place })).filter(({ place }) => !places.includes(place));
    const fits = (letter: string, before: boolean) => free.some(({ word, place }) => word.startsWith(letter) && place < surname === before);
    if (!initials(name.given).every((letter) => fits(letter, true)) || !initials(name.family).every((letter) => fits(letter, false)))
      return false;
    const last = official.length - 1;
    if (surname < last || places.includes(last - 1)) return true;
    // The last word alone is a second surname, so probably somebody else, unless what comes before is a second name
    // ("DE MARIA" is a surname).
    return official.length === 3 && firstNames.has(official[1]) && !/ (DE|DI|DA|DOS) (?!L[AO]S? )/.test(person.name);
  });
  if (people.length > 1) return { problem: 'más de una persona' };
  return people[0] ? { person: people[0], name } : { problem: 'no está en el registro' };
}

const COMMON =
  'Agustín Álvarez Álvaro Andrés Ángeles Fernández García Germán Gómez González Hernández Ibáñez Inés José López Lucía María Martín Martínez Muñiz Muñoz Núñez Pérez Rodríguez Sebastián Sofía Suárez Vázquez Verónica';
/** Accents that institutions leave out when they write in capitals, taken from the ones that write them. */
export function accentsFrom(names: Name[]) {
  const seen = new Map(COMMON.split(' ').map((word) => [plain(word), word]));
  for (const { given, family } of names)
    for (const word of `${given} ${family}`.split(/[\s-]+/)) if (/[a-z]/.test(word) && /[áéíóúñü]/i.test(word)) seen.set(plain(word), word);
  return seen;
}
export const displayName = ({ given, family }: Name, accents: Map<string, string>) =>
  tidy(`${given} ${family}`.replace(/\bMa\./gi, 'María').replace(/(^|\s)\p{L}\.(?=\s)/gu, ' '))
    .replace(/[^\s'-]+/g, (word) => {
      const shown = accents.get(plain(word));
      if (shown) return shown;
      return /[a-záéíóúñü]/.test(word.slice(1)) ? word : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .replace(/(?<= )(De( L(a|as|os))?|Del|Di|Y)(?= )/g, (particle) => particle.toLowerCase());

/** The same order whether an institution was read now or kept from before. */
const ORDER = Object.keys(INSTITUTIONS);
const inOrder = (practices: Practice[]) => practices.sort((a, b) => ORDER.indexOf(a.institution) - ORDER.indexOf(b.institution));

interface Finding {
  institution?: InstitutionKey;
  row: Row;
}

interface Entry {
  person: Registered;
  names: Name[];
  practices: Map<InstitutionKey, Practice>;
}
/** `kept` are the institutions that could not be read this time: their people stay as they were. */
export function assemble(
  findings: Finding[],
  register: Registered[],
  before: Listed[],
  { kept = [], doubtful = [], others = [] }: { kept?: InstitutionKey[]; doubtful?: string[]; others?: OnlyRegistered[] } = {},
) {
  const accents = accentsFrom(findings.map(({ row }) => row));
  const named = new Set([...before, ...others].map((earlier) => earlier.register));
  const earlierOnes = before.map((earlier) => {
    const person = inRegister(earlier.register, register);
    const isTaken = person && person.name !== earlier.register && named.has(person.name);
    return { earlier, person: isTaken ? undefined : person };
  });
  // Whoever was only in the register keeps that address once an institution names them.
  const nameNow = tracer([...before, ...others], register);
  const waiting = new Map(others.map((other) => [nameNow(other.register), other.slug]));
  const slugs = new Map([
    ...register.flatMap(({ id, name }) => (waiting.has(name) ? [[id, waiting.get(name)!] as const] : [])),
    ...earlierOnes.flatMap(({ earlier, person }) => (person ? [[person.id, earlier.slug] as const] : [])),
  ]);
  const unclear = new Set(doubtful);
  let cleared = 0;
  const people = new Map<string, Entry>();
  const problems = new Set<string>();
  const unmatched: string[][] = [];
  for (const { institution, row } of findings) {
    let match = matchName(row, register);
    const mark = fingerprint(`${row.unsplit ?? `${row.given} ${row.family}`}`);
    if ('problem' in match && match.problem === 'más de una persona') unclear.add(mark);
    // One of two people with that name left the register: it does not say which of them works there.
    else if ('person' in match && unclear.has(mark) && !isReviewed(row)) {
      match = { problem: 'antes podía ser más de una persona' };
      cleared++;
    }
    if ('problem' in match) {
      unmatched.push(words(`${row.given} ${row.family}`));
      problems.add(`${institution ?? 'particular'}: ${row.given} ${row.family}: ${match.problem}`);
      continue;
    }
    const { person } = match;
    if (REMOVED.includes(fingerprint(person.name))) continue;
    const entry: Entry = people.get(person.id) ?? { person, names: [], practices: new Map() };
    people.set(person.id, entry);
    entry.names.push(match.name);
    if (!institution) continue;
    const practice: Practice = entry.practices.get(institution) ?? {
      institution,
      care: [],
      places: [],
      ...(row.role && { role: row.role }),
    };
    entry.practices.set(institution, practice);
    if (row.care && !practice.care.includes(row.care)) practice.care.push(row.care);
    if (!row.place) continue;
    const { hours = [], ...rest } = row.place;
    const known = practice.places.find((place) => place.name === rest.name && place.note === rest.note);
    if (known) known.hours = byDay([...new Set([...(known.hours ?? []), ...hours])]);
    else practice.places.push({ ...rest, hours });
  }
  for (const { earlier, person } of earlierOnes) {
    const practices = earlier.practices.filter((practice) => kept.includes(practice.institution));
    if (!practices.length || !person || REMOVED.includes(fingerprint(person.name))) continue;
    const entry: Entry = people.get(person.id) ?? { person, names: [], practices: new Map() };
    people.set(person.id, entry);
    entry.names.push({ given: earlier.name, family: '' });
    for (const practice of practices) entry.practices.set(practice.institution, structuredClone(practice));
  }
  const own = new Map(
    PRIVATE_PRACTICE.flatMap((practice) => {
      const match = matchName(practice.name, register);
      return 'person' in match ? [[match.person.id, practice.slug] as const] : [];
    }),
  );
  // One word may differ: a surname misspelled on the page. It only decides whether a person should look.
  const isNamed = (official: string) =>
    unmatched.some((row) => row.length > 1 && row.filter((word) => !words(official).includes(word)).length < 2);
  /** Gone although a page still names them, or because the register does: it may be a new homonym or a corrected name. */
  const unexplained = earlierOnes.filter(({ earlier, person }) => {
    if (REMOVED.includes(fingerprint(earlier.register))) return false;
    return !person || (!people.has(person.id) && isNamed(earlier.register));
  }).length;
  const renamed = earlierOnes.filter(({ earlier, person }) => person && person.name !== earlier.register).length;
  // Also the address of whoever left: a new person must not inherit a page that others may still link to.
  const taken = new Set([...slugs.values(), ...own.values(), ...[...before, ...others].map((earlier) => earlier.slug)]);
  const listed = [...people.values()].map(({ person, names, practices }): Listed => {
    const official = new Set(words(person.name));
    const wordsOf = (name: Name) => words(`${name.given} ${name.family}`);
    const exact = names.filter((name) => wordsOf(name).every((word) => official.has(word)));
    const longest = (exact.length ? exact : names).toSorted((a, b) => wordsOf(b).length - wordsOf(a).length)[0]!;
    const name = displayName(longest, accents);
    let slug = own.get(person.id) ?? slugs.get(person.id);
    if (!slug) {
      slug = slugify(name);
      if (taken.has(slug)) slug = slugify(person.name);
      taken.add(slug);
    }
    for (const practice of practices.values())
      for (const place of practice.places) {
        if (!place.hours?.length) delete place.hours;
        if (!place.address) delete place.address;
        if (!place.note) delete place.note;
      }
    return { slug, name, register: person.name, titles: person.titles.toSorted(), practices: inOrder([...practices.values()]) };
  });
  return {
    people: listed.sort((a, b) => a.name.localeCompare(b.name, 'es')),
    problems: [...problems].sort(),
    doubtful: [...unclear].sort(),
    cleared,
    unexplained,
    renamed,
  };
}

/** Accents for names that only the register has. It writes neither accents nor "Ñ", and Pena is not Peña. */
const safeAccents = (names: Name[]) => {
  const common = accentsFrom([]);
  return new Map([...accentsFrom(names)].filter(([word, shown]) => common.has(word) || (word.length > 3 && !/ñ/i.test(shown))));
};
/** Everybody else in the register: they keep their address, also when they stop being in an institution. */
export function restOf(register: Registered[], people: Listed[], before: { people: Listed[]; others: OnlyRegistered[] }) {
  const known = [...before.people, ...before.others];
  const nameNow = tracer(known, register);
  const slugs = new Map(known.map((person) => [nameNow(person.register), person.slug]));
  const taken = new Set([...known.map((person) => person.slug), ...people.map((person) => person.slug)]);
  const listed = new Set(people.map((person) => person.register));
  const accents = safeAccents([...people, ...known].map(({ name }) => ({ given: name, family: '' })));
  // Two people with exactly the same name cannot be told apart, so they are one entry.
  const others = [...new Map(register.map((person) => [person.name, person])).values()]
    .filter((person) => !listed.has(person.name) && !REMOVED.includes(fingerprint(person.name)))
    .map((person): OnlyRegistered => {
      const name = displayName({ given: person.name.replace(/ ?[,'] ?/g, "'"), family: '' }, accents);
      let slug = slugs.get(person.name);
      if (!slug) {
        slug = slugify(name);
        for (let n = 2; taken.has(slug); n++) slug = `${slugify(name)}-${n}`;
        taken.add(slug);
      }
      return { slug, name, register: person.name, titles: person.titles.toSorted((a, b) => a.localeCompare(b)) };
    });
  return others.sort((a, b) => a.name.localeCompare(b.name, 'es'));
}

/** The page of the register names its file by month, so the link is read from it. */
async function readRegister(get: Get) {
  const page = await get('https://www.gub.uy/ministerio-salud-publica/datos-y-estadisticas/microdatos/infotitulos-base-datos');
  const file = page.match(/href=["']([^"']+\.csv)["']/)?.[1];
  const day = page.match(/informaci[oó]n al (\d{1,2}) de ([a-z]+) de (\d{4})/i);
  if (!file || !day) throw new Error('la página del registro cambió');
  const months = 'enero febrero marzo abril mayo junio julio agosto setiembre octubre noviembre diciembre'.split(' ');
  const month = months.indexOf(day[2]!.toLowerCase().replace('septiembre', 'setiembre')) + 1;
  const register = parseRegister(await get(new URL(file, 'https://www.gub.uy').href, {}, 90_000));
  return { register, on: `${day[3]}-${String(month).padStart(2, '0')}-${day[1]!.padStart(2, '0')}` };
}

/** After looking at the page, a person accepts that it lost people: ACCEPT=casmu npm run jobs -- psychiatrists */
const isAccepted = (institution: InstitutionKey) => (process.env.ACCEPT ?? '').split(/[\s,]+/).includes(institution);
/** One list among several of an institution: empty means that it changed, not that everybody left. */
const filled = (institution: InstitutionKey, rows: Row[], list: string) => {
  if (!rows.length && !isAccepted(institution)) throw new Error(`la lista "${list}" vino vacía`);
  return rows;
};
const read = (key: InstitutionKey, get: Get) => get(INSTITUTIONS[key].source.url);
const isPassing = (error: Error) =>
  error instanceof NotNow || error.name === 'TimeoutError' || /^(HTTP (403|408|429|5\d\d)|fetch failed|terminated)/.test(error.message);
/** Only the title is parsed: the register is a file of several megabytes. */
const titleOf = (html: string) => tidy(load(/<title[^>]*>[^<]*/i.exec(html)?.[0] ?? '')('title').text()).slice(0, 60);
/** Some sites answer programs with a waiting page now and then, as if all were well: that is not reading them. */
const WAITING = /one moment|just a moment|un momento|attention required|checking your browser|verificando/i;
const notWaiting = (html: string) => {
  if (WAITING.test(titleOf(html))) throw new NotNow(`devolvió otra cosa: "${titleOf(html)}"`);
  return html;
};
/** Before reading a failed institution again. Most are back in a minute or two, and the next run is a week away. */
const WAITS = [30_000, 120_000];
/** Tries `work` until it works or `waits` runs out. `stumbles` says why each try failed and what had arrived: an empty
 * list alone does not tell a changed page from an error page. A site that is down at the last try does not hide that an
 * earlier one found something changed: `error` is that one. */
export async function readAgain<T>(work: (get: Get) => Promise<T>, waits = WAITS) {
  const errors: Error[] = [];
  const stumbles: string[] = [];
  for (;;) {
    let arrived = '';
    const get: Get = async (...request) => {
      arrived = '';
      const html = notWaiting(await fetchText(...request));
      arrived = ` (llegó "${titleOf(html)}", ${html.length} caracteres)`;
      return html;
    };
    try {
      return { found: await work(get), stumbles };
    } catch (thrown) {
      const error = thrown as Error;
      const wait = waits[errors.length];
      errors.push(error);
      // The message of a broken JSON quotes it, and the log is public.
      stumbles.push(`${error instanceof SyntaxError ? 'no se entiende la respuesta' : error.message}${arrived}`);
      if (wait === undefined) return { error: errors.find((one) => !isPassing(one)) ?? error, stumbles };
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }
}
const reasonOf = (stumbles: string[]) => [...new Set(stumbles)].join('; ');
/** For what was read, but not at the first try. */
const lateness = (stumbles: string[]) => (stumbles.length ? ` en el intento ${stumbles.length + 1}; antes: ${reasonOf(stumbles)}` : '');
/** Day the copies of MP were saved. */
const savedOn = () => {
  const oldest = Math.min(...readdirSync(MP_COPIES).map((file) => statSync(`${MP_COPIES}/${file}`).mtimeMs));
  return new Date(oldest).toLocaleDateString('en-CA', { timeZone: 'America/Montevideo' });
};
const READERS: Record<InstitutionKey, (get: Get) => Promise<Row[]>> = {
  britanico: async (get) => {
    const rows = async (id: number, care: Care) =>
      parseBritanico(
        await get(
          `https://www.hospitalbritanico.org.uy/ajax/horarios_medicos_resultados.php?especialidad=${id}&medico=0&clinica=ALL&dia=0&desde=08:00&hasta=20:30`,
        ),
        care,
      );
    return [...filled('britanico', await rows(27, 'adultos'), 'adultos'), ...filled('britanico', await rows(38, 'ninos'), 'pediátrica')];
  },
  cosem: async (get) => {
    const rows = async (id: number, care: Care) =>
      parseCosem(
        await get(INSTITUTIONS.cosem.source.url, {
          method: 'POST',
          body: new URLSearchParams({ a: '1', clinica: '0', nombre: '', apellido: '', especialidad: String(id), dias_de_semana: '' }),
        }),
        care,
      );
    return [...filled('cosem', await rows(15, 'adultos'), 'adultos'), ...filled('cosem', await rows(47, 'ninos'), 'pediátrica')];
  },
  evangelico: async (get) => {
    const rows: Row[] = [];
    for (const specialty of ['Psiquiatría', 'Psiquiatría Infantil', 'Adolescentes Psiquiatría', 'Adicciones - Psiquiatra'])
      for (let page = 1; page <= 5; page++) {
        const html = await get(`${INSTITUTIONS.evangelico.source.url}?${new URLSearchParams({ specialty, page: String(page) })}`);
        rows.push(...filled('evangelico', parseEvangelico(html), `${specialty}, página ${page}`));
        if (
          page >=
          Number(
            load(html)('body')
              .text()
              .match(/Página \d+ de (\d+)/)?.[1] ?? 1,
          )
        )
          break;
      }
    return rows;
  },
  mp: async () => {
    if (!existsSync(MP_COPIES))
      throw new NotNow(`guardá en ${MP_COPIES} las páginas de Adultos, Pediatría y Punta del Este, desde el navegador`);
    return readdirSync(MP_COPIES).flatMap((file) => filled('mp', parseMp(readFileSync(`${MP_COPIES}/${file}`, 'utf8')), file));
  },
  summum: async (get) => {
    const api = 'https://api-gateway-externo.azurewebsites.net/api/administracion/cartilla?tipoCartilla=PROFESIONALES';
    const rows: Row[] = [];
    for (const list of ['clasica', 'access', 'pmc'])
      rows.push(
        ...filled(
          'summum',
          parseSummum(await get(`${api}&Cartilla=${list}&pagina=1&CantidadRegistrosPorPagina=60&query=psiquiatria`)),
          list,
        ),
      );
    return rows;
  },
  casmu: async (get) => parseCasmu(await read('casmu', get)),
  asesp: (get) => readAgenda('asesp', get),
  mucam: (get) => readAgenda('mucam', get),
  smi: (get) => readAgenda('smi', get),
  medicare: async (get) => parseMedicare(await read('medicare', get)),
  gremeda: async (get) => [
    ...filled('gremeda', parseGremeda(await read('gremeda', get), 'adultos'), 'adultos'),
    ...filled(
      'gremeda',
      parseGremeda(await get(new URL('../psiquiatria-infantil/', INSTITUTIONS.gremeda.source.url).href), 'ninos'),
      'infantil',
    ),
  ],
  camedur: async (get) => parseCamedur(await read('camedur', get)),
  amedrin: async (get) => parseAmedrin(await read('amedrin', get)),
  iac: async (get) => parseIac(await read('iac', get)),
  camec: async (get) => parseFolded(await read('camec', get), '.elementor-tab-title', withComma, 'Colonia'),
  camoc: async (get) => parseCamoc(await read('camoc', get)),
  comepa: async (get) => parseFolded(await read('comepa', get), '.toggle h3', givenFirst, 'Paysandú'),
  udelar: async () =>
    Object.entries(TEACHERS).flatMap(([role, names]) =>
      names.map((name) => ({
        ...givenFirst(name),
        role,
      })),
    ),
};

interface Earlier {
  registerOn: string;
  /** People with the title in the register that day. */
  registered: number;
  /** Fingerprints of published names that could be two people. They stay so even if one of the two leaves the register. */
  doubtful: string[];
  readOn: Partial<Record<InstitutionKey, string>>;
  people: Listed[];
  others: OnlyRegistered[];
}
const daysSince = (day: string) => Math.round((Date.parse(today()) - Date.parse(day)) / 86_400_000);
/** Days before a person should look: the job reads most pages every week, and a person reads the rest. */
const WEEKLY_LIMIT = 20;
const BY_HAND_LIMIT = 120;
const BY_HAND: InstitutionKey[] = ['mp', 'udelar'];

/** The Ministry publishes prices in January and July, each on a page of its own. */
export function nextPrices(url: string) {
  const [, month, year] = url.match(/(enero|julio)-(\d{4})$/) ?? [];
  if (!month) throw new Error('la dirección de los precios no termina en mes y año');
  return url.replace(/(enero|julio)-\d{4}$/, month === 'enero' ? `julio-${year}` : `enero-${Number(year) + 1}`);
}

/** What a private practice page must still say for its entry to stand: the surname and the phone. */
export function missingFrom(html: string, practice: { name: Name; phone?: string }) {
  const text = load(notWaiting(html)).text();
  const digits = (value: string) => value.replace(/\D/g, '').replace(/^0/, '');
  const surname = words(practice.name.family).every((word) => plain(text).includes(word));
  const phone = !practice.phone || digits(html).includes(digits(practice.phone));
  return [...(surname ? [] : ['el apellido']), ...(phone ? [] : ['el teléfono'])];
}

/** Things written by hand that changed at their source: only a person can update them. */
async function changedByHand() {
  const isGone = (error: Error) => /HTTP (404|410)/.test(error.message);
  const practices = await mapLimit(PRIVATE_PRACTICE, 4, async (practice) => {
    const old =
      daysSince(practice.checkedOn) > BY_HAND_LIMIT ? [`REVISAR ${practice.slug}: leída por última vez el ${practice.checkedOn}`] : [];
    const { error, stumbles } = await readAgain(async (get) => {
      const missing = missingFrom(await get(practice.source.url), practice);
      if (missing.length) throw new Error(`su página ya no dice ${missing.join(' ni ')}`);
    });
    if (error) return [...old, `${isPassing(error) ? '' : 'REVISAR '}${practice.slug}: ${reasonOf(stumbles)}`];
    return [...old, ...(stumbles.length ? [`${practice.slug}: leída${lateness(stumbles)}`] : [])];
  });
  const next = nextPrices(CEILINGS.url);
  const named = new RegExp(
    next
      .match(/(\w+)-(\d{4})$/)!
      .slice(1)
      .join('.{1,6}'),
    'i',
  );
  const prices = await fetchText(next).then(
    (html) => (named.test(load(html)('h1, title').text()) ? [`REVISAR precios: el MSP publicó los nuevos en ${next}`] : []),
    (error: Error) => (isGone(error) ? [] : [`precios: no se pudo ver si hay nuevos (${error.message})`]),
  );
  return [...practices.flat(), ...prices];
}

type Group = Care | 'todos';
const countOf = (people: Listed[], institution: InstitutionKey, group: Group = 'todos') =>
  people.filter((person) =>
    person.practices.some((practice) => practice.institution === institution && (group === 'todos' || practice.care.includes(group))),
  ).length;
/** A list that empties, or loses many people at once, probably changed its format. */
export const shrank = (before: number, now: number) => (before > 0 && now === 0) || before - now > Math.max(3, before * 0.3);
/** What is wrong with a reading compared to the one before, if anything. */
export function lossOf(before: Listed[], now: Listed[], institution: InstitutionKey) {
  for (const group of ['todos', 'adultos', 'ninos', 'adolescentes'] as const) {
    const [then, left] = [countOf(before, institution, group), countOf(now, institution, group)];
    if (shrank(then, left)) return `pasó de ${then} a ${left} personas (${group})`;
  }
  return undefined;
}

export async function psychiatrists() {
  const before = JSON.parse(readFileSync(FILE, 'utf8')) as Earlier;
  const keys = Object.keys(READERS) as InstitutionKey[];
  /** Institutions that stay as they were, and why. `look`: a person has to see it now. */
  const failed = new Map<InstitutionKey, { reason: string; look: boolean }>();
  /** Institutions that were read, but not at the first try. */
  const late = new Map<InstitutionKey, string>();
  const [registry, lists, byHand] = await Promise.all([
    readAgain(async (get) => {
      const read = await readRegister(get);
      if (read.register.length < before.registered * 0.97)
        throw new Error(`pasó de ${before.registered} a ${read.register.length} personas: puede haber venido cortado`);
      return read;
    }),
    mapLimit(keys, 4, async (institution) => {
      const { found, error, stumbles } = await readAgain(
        async (get) => {
          const rows = filled(institution, await READERS[institution](get), 'entera');
          // Accepting a loss is not accepting a page that was never read.
          if (!rows.length && countOf(before.people, institution) > 3) throw new Error('vino vacía y tenía más de tres personas');
          return rows;
        },
        BY_HAND.includes(institution) ? [] : undefined,
      );
      if (error) {
        failed.set(institution, { reason: reasonOf(stumbles), look: !isPassing(error) });
        return [];
      }
      late.set(institution, lateness(stumbles));
      return found.map((row): Finding => ({ institution, row }));
    }),
    changedByHand(),
  ]);
  if (registry.error) throw new Error(`no se pudo leer el registro: ${reasonOf(registry.stumbles)}`);
  const { register, on } = registry.found;
  // Without a match, whoever asked to leave would be listed again under the corrected name.
  const known = new Set(register.map((person) => fingerprint(person.name)));
  const lost = REMOVED.filter((mark) => !known.has(mark)).length;
  if (lost)
    throw new Error(`${lost} huellas de removed-psychiatrists.ts no están en el registro: rehacelas con el nombre actual, o borralas`);
  const own = PRIVATE_PRACTICE.map(({ name }): Finding => ({ row: name }));
  const build = () => {
    const findings = lists.flat().filter(({ institution }) => !failed.has(institution!));
    return assemble([...findings, ...own], register, before.people, {
      kept: [...failed.keys()],
      doubtful: before.doubtful,
      others: before.others,
    });
  };
  const first = build().people;
  for (const key of keys) {
    const loss = failed.has(key) || isAccepted(key) ? undefined : lossOf(before.people, first, key);
    if (loss) failed.set(key, { reason: loss, look: true });
  }
  const { people, problems, doubtful, cleared, unexplained, renamed } = build();
  const blank = people.flatMap((person) => person.practices.flatMap((practice) => practice.places)).filter((p) => !p.name || !p.department);
  if (blank.length) throw new Error(`${blank.length} lugares sin nombre o departamento`);
  const readOn = Object.fromEntries(
    keys.map((key) => [key, failed.has(key) ? before.readOn[key] : key === 'mp' ? savedOn() : (entryOf(key).readOn ?? today())]),
  );
  const others = restOf(register, people, before);
  const nameNow = tracer([...before.people, ...before.others], register);
  const namesNow = before.others.map((other) => [other.register, nameNow(other.register)]);
  const corrections = misspelled(before.others, register);
  const corrected = renamed + namesNow.filter(([then, now]) => now && now !== then).length;
  writeFileSync(FILE, `${JSON.stringify({ registerOn: on, registered: register.length, readOn, doubtful, people, others }, null, 2)}\n`);
  const slugs = (list: Listed[]) => new Set(list.map((person) => person.slug));
  const [then, now] = [slugs(before.people), slugs(people)];
  const [gone, added] = [[...then].filter((slug) => !now.has(slug)), [...now].filter((slug) => !then.has(slug))];
  const old = keys.filter((key) => daysSince(readOn[key] ?? '2000-01-01') >= (BY_HAND.includes(key) ? BY_HAND_LIMIT : WEEKLY_LIMIT));
  // The log of the weekly run is public: there it has counts, not names of people who left or could not be confirmed.
  const names = (list: string[]) => (process.env.CI || !list.length ? '' : `: ${list.join(', ')}`);
  return [
    `${people.length} personas con lugar de trabajo y ${others.length} que sólo están en el registro, de ${register.length} con título`,
    ...keys.map(
      (key) =>
        `${key}: ${countOf(people, key)} personas, ${failed.has(key) ? `sin leer: ${failed.get(key)!.reason}` : `leída${late.get(key)}`}`,
    ),
    ...(registry.stumbles.length ? [`registro del MSP: leído${lateness(registry.stumbles)}`] : []),
    `Nuevas: ${added.length}${names(added)}`,
    `Ya no figuran: ${gone.length}${names(gone)}`,
    ...[...failed].filter(([, { look }]) => look).map(([key, { reason }]) => `REVISAR ${key}: ${reason}`),
    ...old.map((key) => `REVISAR ${key}: leída por última vez el ${readOn[key]}`),
    ...(daysSince(on) > BY_HAND_LIMIT ? [`REVISAR registro del MSP: tiene datos al ${on}`] : []),
    ...(unexplained
      ? [`REVISAR salidas: ${unexplained} personas ya no figuran y no porque su institución las haya sacado; corré la tarea a mano`]
      : []),
    `Salieron del registro: ${namesNow.filter(([, now]) => !now).length}`,
    ...(corrected ? [`REVISAR registro: ${corrected} personas cambiaron de nombre; mirá el cambio en psychiatrists.json`] : []),
    ...(corrections
      ? [`REVISAR direcciones: ${corrections} personas pueden haber cambiado de dirección por una letra corregida; corré la tarea a mano`]
      : []),
    ...(cleared
      ? [`REVISAR nombres: ${cleared} filas que podían ser de dos personas ahora coinciden con una sola; corré la tarea a mano`]
      : []),
    ...byHand,
    `Sin publicar: ${problems.length}`,
    ...(process.env.CI ? [] : problems),
  ];
}
