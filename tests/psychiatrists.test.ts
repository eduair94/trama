import { describe, expect, test } from 'vitest';
import { INSTITUTIONS } from '@/content/institutions';
import { PRIVATE_PRACTICE } from '@/content/private-practice';
import { REMOVED } from '@/content/removed-psychiatrists';
import {
  addressOf,
  caresOf,
  departmentsOf,
  DIRECTORY,
  filtersFrom,
  findPsychiatrists,
  fingerprint,
  onlyTeaches,
  PSYCHIATRISTS,
  type Care,
  type Psychiatrist,
  withoutRemoved,
} from '@/lib/psychiatrists';
import { harmfulWords } from '@/pipeline/check';
import {
  accentsFrom,
  assemble,
  departmentOf,
  displayName,
  familyFirst,
  givenFirst,
  lossOf,
  matchName,
  missingFrom,
  nextPrices,
  parseBritanico,
  parseCamoc,
  parseCasmu,
  parseCosem,
  parseEvangelico,
  parseFolded,
  parseMp,
  parseRegister,
  parseSummum,
  shrank,
  withComma,
  type Registered,
} from '@/pipeline/psychiatrists';

// Everybody in these samples is made up.
const person = (id: string, name: string): Registered => ({ id, name, titles: ['adultos'] });
const REGISTERED = [
  person('1', 'ANA LAURA PRUEBA MODELO'),
  person('2', 'BRUNO EJEMPLO MUESTRA'),
  person('3', 'BRUNO EJEMPLO FICTICIO'),
  person('4', 'CARLA DEL PRADO INVENTADA'),
  person('5', 'DARDO TIPO MUESTRA'),
  person('6', 'ELENA CARLA EJEMPLO'),
  person('7', 'FABIO DE ANA INVENTADO'),
];
const idOf = (match: ReturnType<typeof matchName>) => ('person' in match ? match.person.id : match.problem);

describe('matching a published name with the register', () => {
  test.each([
    ['one surname', givenFirst('Dra. Ana Prueba'), '1'],
    ['a surname a letter apart', givenFirst('Dra. Ana Pruevba'), 'no está en el registro'],
    ['surname first, with a particle', familyFirst('DEL PRADO CARLA'), '4'],
    ['two surnames', withComma('EJEMPLO FICTICIO, BRUNO'), '3'],
    ['two people fit', givenFirst('Dr. Bruno Ejemplo'), 'más de una persona'],
    ['only the second surname', givenFirst('Dra. Ana Modelo'), 'no está en el registro'],
    ['another given name', givenFirst('Dra. Rosa Prueba'), 'no está en el registro'],
    ['a given name a letter apart', givenFirst('Dr. Carlo Inventada'), 'no está en el registro'],
    ['an initial that fits', givenFirst('Dra. Ana L. Prueba'), '1'],
    ['an initial that does not', givenFirst('Dra. Ana C. Prueba'), 'no está en el registro'],
    ['only the second surname, with three words', givenFirst('Dr. Dardo Muestra'), 'no está en el registro'],
    ['a second given name, with three words', givenFirst('Dra. Elena Ejemplo'), '6'],
    ['a second surname after a particle', givenFirst('Dr. Fabio Inventado'), 'no está en el registro'],
    ['a surname alone', givenFirst('Dra. Prueba'), 'sin apellido o nombre'],
  ])('%s', (_, name, expected) => expect(idOf(matchName(name, REGISTERED))).toBe(expected));
});

test('the register gives psychiatrists with a valid title, not nurses nor suspended ones', () => {
  const csv = [
    'x;id;name;x;title;status',
    '1;"111";"ANA LAURA - PRUEBA MODELO";x;ESPECIALISTA EN PSIQUIATRIA;Habilitado',
    '2;"111";"ANA LAURA - PRUEBA MODELO";x;PSIQUIATRIA PEDIATRICA;Habilitado',
    '3;"222";"BRUNO - EJEMPLO";x;ESPECIALISTA EN PSIQUIATRIA;Suspendido',
    '4;"333";"CARLA - INVENTADA";x;ENFERMERIA EN PSIQUIATRIA;Habilitado',
  ].join('\n');
  expect(parseRegister(csv)).toEqual([{ id: '111', name: 'ANA LAURA PRUEBA MODELO', titles: ['adultos', 'ninos'] }]);
});

describe('pages of the institutions', () => {
  const row = (cells: string[]) => `<tr>${cells.map((cell, n) => `<td class="column-${n + 1}">${cell}</td>`).join('')}</tr>`;
  test('Británico', () => {
    const html = `<div class="horarios-medico"><p class="text-primary">PRUEBA, ANA</p><div class="horarios-grid"><div>x</div>
      <div>Clínica: CENTRAL</div><div class="horarios-mobile"><div>Lunes: 09:00 a 11:40,</div><div>Jueves: 08:00 a 12:00(2do)16:30 a 18:0019:00 a 20:00</div></div></div></div>`;
    expect(parseBritanico(JSON.stringify({ resultados_html: html }), 'adultos')).toEqual([
      expect.objectContaining({
        family: 'PRUEBA',
        given: 'ANA',
        place: {
          name: 'Sede Central',
          department: 'Montevideo',
          hours: ['Lunes 09:00 a 11:40', 'Jueves 08:00 a 12:00 (2do) y 16:30 a 18:00 y 19:00 a 20:00'],
        },
      }),
    ]);
  });
  test('COSEM: a heading gives the place of the rows under it', () => {
    const html = `<div class="contendor_horarios_medicos"><div class="equipo_separador">Policlínico Solymar - Calle 1</div><div class="equipo_titulo"></div>
      <div class="equipo_entrada"><p class="equipo_valor">PRUEBA ANA</p><p class="equipo_valor">x</p>
      <p class="equipo_valor">Lunes: 08:00-09:00 | 09:40-11:40</p></div></div>`;
    expect(parseCosem(html, 'ninos')[0]).toMatchObject({
      care: 'ninos',
      place: { name: 'Solymar', address: 'Calle 1', department: 'Canelones', hours: ['Lunes 08:00 a 09:00 y 09:40 a 11:40'] },
    });
  });
  test('COSEM: a heading that cannot be read stops it, or its doctors would go to the clinic above', () => {
    const entry = '<div class="equipo_titulo"></div><div class="equipo_entrada"><p class="equipo_valor">PRUEBA ANA</p></div>';
    const page = (second: string) =>
      `<div class="contendor_horarios_medicos"><div class="equipo_separador">Policlínico Solymar - Calle 1</div>${entry}
      <div class="${second}">Policlínico Malvin - Calle 2</div>${entry}</div>`;
    expect(parseCosem(page('equipo_separador'), 'adultos').map((one) => one.place!.name)).toEqual(['Solymar', 'Malvín']);
    expect(() => parseCosem(page('otro'), 'adultos')).toThrow();
  });
  test('Evangélico: other specialties are left out', () => {
    const line = (name: string, specialty: string) =>
      `<tr><td><p>${name}</p><p>${specialty}</p></td><td>Sede Central</td><td>-</td><td>09:00 - 10:30</td></tr>`;
    const rows = parseEvangelico(
      `<table><tbody>${line('Dra. Ana Prueba', 'Psiquiatría Infantil')}${line('Dr. Bruno Ejemplo', 'Pediatría')}</tbody></table>`,
    );
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ family: 'Prueba', care: 'ninos', place: { hours: ['Martes 09:00 a 10:30'] } });
  });
  test('CASMU, CAMOC and COMEPA', () => {
    expect(parseCasmu(`<table>${row(['Siquiatría', 'Dra. Ana Prueba', 'Punta del Este', 'Calle 1'])}</table>`)[0]).toMatchObject({
      family: 'Prueba',
      place: { address: 'Calle 1', department: 'Maldonado' },
    });
    const limited = ['Siquiatría<br>(Repetición medicación )', 'Siquiatría Adolescentes', 'Siquiatría pediátrica'];
    const rows = parseCasmu(
      `<table>${limited.map((specialty) => row([specialty, 'Dra. Ana Prueba', 'Cerro', 'Calle 1'])).join('')}</table>`,
    );
    expect(rows.map((one) => [one.care, one.place!.note])).toEqual([
      ['adultos', 'Sólo para repetir medicación'],
      ['adolescentes', undefined],
      ['ninos', undefined],
    ]);
    expect(
      parseCamoc(`<table>${row(['PRUEBA, ANA', 'Psiquiatría'])}${row(['EJEMPLO, BRUNO', 'Psiquiatría (posgrado)'])}</table>`),
    ).toHaveLength(1);
    const folded =
      '<div><h4>Psiquiatría</h4><ul><li>PRUEBA , ANA</li></ul></div><div><h4>Cirugía</h4><ul><li>EJEMPLO, BRUNO</li></ul></div>';
    expect(parseFolded(folded, 'h4', withComma, 'Paysandú')).toEqual([
      { family: 'PRUEBA', given: 'ANA', care: 'adultos', place: { name: 'Paysandú', department: 'Paysandú' } },
    ]);
  });
  test('MP and SUMMUM; a page of MP with no list is an error, not an empty answer', () => {
    const doctor = { title: 'Dra. Ana Prueba', especialidad: [{ name: 'Psiquiatría' }], clinica: [{ name: 'Golf' }] };
    const page = (data: object) => `<div class="mp-medicos" data-wp-context='${JSON.stringify(data)}'></div>`;
    expect(parseMp(page({ medicos: [doctor] }))[0]).toMatchObject({ family: 'Prueba', place: { name: 'Golf', department: 'Montevideo' } });
    expect(() => parseMp(page({}))).toThrow();
    const results = [
      { especialidad: 'PSIQUIATRIA', prestador: 'PRUEBA ANA' },
      { especialidad: 'PSICOLOGIA', prestador: 'EJEMPLO BRUNO' },
    ];
    expect(parseSummum(JSON.stringify({ data: { results } })).map((found) => found.family)).toEqual(['PRUEBA']);
  });
  test('a clinic is where its institution says, and an unknown one stops the job', () => {
    expect(['Policlínico Colonia', 'Golf', 'Horneros'].map(departmentOf)).toEqual(['Montevideo', 'Montevideo', 'Canelones']);
    expect(() => departmentOf('Nueva')).toThrow('Nueva');
  });
});

describe('the list', () => {
  const found = (institution: 'cosem' | 'mp', name = 'Dra. ANA PRUEBA') => ({
    institution,
    row: {
      ...givenFirst(name),
      care: 'adultos' as const,
      place: { name: 'Centro', department: 'Montevideo', hours: ['Lunes 09:00 a 10:00'] },
    },
  });
  test('joins one person from two institutions and never writes the identity number', () => {
    const { people, problems } = assemble([found('cosem'), found('mp'), found('mp', 'Dr. Bruno Ejemplo')], REGISTERED, []);
    expect(people).toHaveLength(1);
    expect(people[0]).toMatchObject({ slug: 'ana-prueba', name: 'Ana Prueba', register: 'ANA LAURA PRUEBA MODELO' });
    expect(people[0]!.practices.map((practice) => practice.institution)).toEqual(['mp', 'cosem']);
    expect(people[0]).not.toHaveProperty('id');
    expect(problems).toHaveLength(1);
  });
  test('an address does not change when the published name does', () => {
    const [before] = assemble([found('cosem')], REGISTERED, []).people;
    expect(assemble([found('cosem', 'Dra. Ana Laura Prueba Modelo')], REGISTERED, [before!]).people[0]!.slug).toBe('ana-prueba');
  });
  test('whoever asked to leave is not listed again', () => {
    const listed = assemble([found('cosem')], REGISTERED, []).people;
    expect(withoutRemoved(listed, [])).toEqual(listed);
    expect(withoutRemoved(listed, [fingerprint('ANA LAURA PRUEBA MODELO')])).toEqual([]);
    REMOVED.push(fingerprint('ANA LAURA PRUEBA MODELO'));
    try {
      expect(assemble([found('cosem')], REGISTERED, []).people).toEqual([]);
    } finally {
      REMOVED.pop();
    }
  });
  test('an institution that could not be read keeps its people, and only it', () => {
    const before = assemble([found('cosem'), found('mp'), found('mp', 'Dra. Carla Del Prado')], REGISTERED, []).people;
    const now = assemble([], REGISTERED, before, { kept: ['cosem'] }).people;
    expect(now).toEqual([{ ...before[0], practices: before[0]!.practices.filter((practice) => practice.institution === 'cosem') }]);
    expect(assemble([found('cosem'), found('mp')], REGISTERED, before).people).toEqual([before[0]]);
    // Whoever lost the title is not kept.
    expect(assemble([], REGISTERED.slice(1), before, { kept: ['cosem'] }).people).toEqual([]);
    // The Ministry added a surname: same person, same address.
    const renamed = [person('1', 'ANA LAURA PRUEBA MODELO NUEVO')];
    expect(assemble([], renamed, before, { kept: ['cosem'] }).people[0]).toMatchObject({ slug: 'ana-prueba', register: renamed[0]!.name });
  });
  test('a name that could be two people stays out when one of them leaves the register', () => {
    const row = [found('mp', 'Dr. Bruno Ejemplo')];
    const { doubtful } = assemble(row, REGISTERED, []);
    expect(doubtful).toHaveLength(1);
    const later = REGISTERED.filter((one) => one.id !== '3');
    expect(assemble(row, later, []).people).toHaveLength(1);
    const { people, cleared } = assemble(row, later, [], { doubtful });
    expect([people.length, cleared]).toEqual([0, 1]);
  });
  test('somebody who goes away without their institution removing them is counted', () => {
    const before = assemble([found('cosem')], REGISTERED, []).people;
    expect(assemble([found('cosem')], REGISTERED, before)).toMatchObject({ unexplained: 0, renamed: 0 });
    // The institution took them off its page.
    expect(assemble([], REGISTERED, before).unexplained).toBe(0);
    // A homonym got the title, or the Ministry corrected a letter of the name.
    expect(assemble([found('cosem')], [...REGISTERED, person('9', 'ANA PRUEBA OTRA')], before)).toMatchObject({
      people: [],
      unexplained: 1,
    });
    expect(assemble([], [person('1', 'ANA LAURA PRUEVA MODELO')], before, { kept: ['cosem'] })).toMatchObject({
      people: [],
      unexplained: 1,
    });
    // The institution misspelled the surname.
    expect(assemble([found('cosem', 'Dra. Ana Pruevba')], REGISTERED, before)).toMatchObject({ people: [], unexplained: 1 });
    // Same words and one more: probably the same person, and worth a look.
    expect(assemble([], [person('1', 'ANA LAURA PRUEBA MODELO NUEVO')], before, { kept: ['cosem'] }).renamed).toBe(1);
  });
  test('names in capitals get their accents and particles', () => {
    expect(displayName({ given: 'MA. INES', family: 'DE LOS SANTOS' }, accentsFrom([]))).toBe('María Inés de los Santos');
  });
});

describe('what the weekly run watches', () => {
  test('a page that loses many people at once is not believed', () => {
    expect([shrank(40, 30), shrank(40, 20), shrank(1, 0), shrank(10, 5), shrank(0, 0)]).toEqual([false, true, true, true, false]);
    const seen = (care: Care) => ({ ...DIRECTORY.people[0]!, practices: [{ institution: 'cosem' as const, care: [care], places: [] }] });
    const adults = Array.from({ length: 9 }, () => seen('adultos'));
    expect(lossOf([...adults, seen('ninos')], adults, 'cosem')).toContain('ninos');
    expect(lossOf(adults, adults.slice(1), 'cosem')).toBeUndefined();
  });
  test('the next price list', () => {
    expect(nextPrices('https://example.org/iamc-julio-2026')).toBe('https://example.org/iamc-enero-2027');
    expect(nextPrices('https://example.org/iamc-enero-2027')).toBe('https://example.org/iamc-julio-2027');
  });
  test('a private practice page that no longer names the person or the phone', () => {
    const practice = { name: { given: 'Ana', family: 'Prueba' }, phone: '099 123 456' };
    expect(missingFrom('<p>Dra. Ana PRUEBA, psiquiatra</p><a href="https://wa.me/59899123456">Escribinos</a>', practice)).toEqual([]);
    expect(missingFrom('<p>Equipo de psiquiatría</p>', practice)).toEqual(['el apellido', 'el teléfono']);
    expect(() => missingFrom('<title>One moment, please...</title>', practice)).toThrow('One moment');
  });
});

describe('filters', () => {
  test('values that do not exist are ignored and the rest survive a round trip', () => {
    const filters = filtersFrom({ donde: 'particular', depto: 'Atlántida', edad: 'constructor', q: ' ana ' });
    expect(filters).toEqual({ donde: 'particular', q: 'ana' });
    expect(addressOf(filters)).toBe('/psiquiatras?donde=particular&q=ana');
    expect(addressOf({})).toBe('/psiquiatras');
  });
  test('they add up, and the search does not mind accents', () => {
    expect(findPsychiatrists({})).toHaveLength(PSYCHIATRISTS.length);
    const own = findPsychiatrists({ donde: 'particular' });
    expect(own.length).toBeGreaterThan(0);
    for (const one of own) expect(PRIVATE_PRACTICE.map((practice) => practice.slug)).toContain(one.slug);
    const [first] = own;
    expect(findPsychiatrists({ donde: 'particular', q: `Dra. ${first!.name.toUpperCase()}` })).toEqual([first]);
  });
  test('one job has to meet every filter', () => {
    const place = (department: string) => [{ name: department, department }];
    const one: Psychiatrist = {
      ...{ slug: 'ana-prueba', name: 'Ana Prueba', register: 'ANA PRUEBA', titles: ['adultos'], own: [] },
      practices: [
        { institution: 'mp', care: ['adultos'], places: place('Montevideo') },
        { institution: 'camec', care: ['ninos'], places: place('Colonia') },
      ],
    };
    expect(findPsychiatrists({ donde: 'mutualista', depto: 'Colonia', edad: 'adolescentes' }, [one])).toEqual([one]);
    expect(findPsychiatrists({ donde: 'seguro', depto: 'Colonia' }, [one])).toEqual([]);
    expect(findPsychiatrists({ depto: 'Montevideo', edad: 'ninos' }, [one])).toEqual([]);
  });
  test('a teaching post says nothing about patients', () => {
    const teachers = PSYCHIATRISTS.filter(onlyTeaches);
    expect(findPsychiatrists({ edad: 'adultos' }).filter((one) => teachers.includes(one))).toEqual([]);
    expect(teachers.flatMap((one) => [...caresOf(one), ...departmentsOf(one)])).toEqual([]);
  });
});

describe('what is published', () => {
  test('addresses are unique, everybody has a title and a place of work, and every private practice has its page', () => {
    const slugs = PSYCHIATRISTS.map((one) => one.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z]+(-[a-z]+)+$/);
    for (const one of PSYCHIATRISTS) {
      expect(one.titles.length).toBeGreaterThan(0);
      expect(one.practices.length + one.own.length).toBeGreaterThan(0);
    }
    const listed = DIRECTORY.people.map((one) => one.slug);
    for (const place of PSYCHIATRISTS.flatMap((one) => [...one.practices, ...one.own].flatMap((job) => job.places)))
      expect([place.name, place.department].every(Boolean)).toBe(true);
    for (const practice of PRIVATE_PRACTICE) expect(listed).toContain(practice.slug);
  });
  test('no identity numbers, phones or mail addresses come from the institutions', () => {
    const text = JSON.stringify(DIRECTORY.people);
    expect(text).not.toMatch(/\d{6,}|\d\.\d{3}\.\d{3}/);
    expect(text).not.toContain('@');
    for (const one of DIRECTORY.people) expect(Object.keys(one).toSorted()).toEqual(['name', 'practices', 'register', 'slug', 'titles']);
  });
  test('sources are links and hand-written texts follow the rules', () => {
    const sources = [...Object.values(INSTITUTIONS), ...PRIVATE_PRACTICE].map((entry) => entry.source.url);
    expect(sources.filter((url) => !/^https?:\/\/[^\s]+$/.test(url))).toEqual([]);
    const text = [
      ...Object.values(INSTITUTIONS).flatMap((entry) => ('caveat' in entry ? entry.caveat : [])),
      ...PRIVATE_PRACTICE.flatMap((entry) => entry.about),
    ];
    expect(harmfulWords({ title: '', summary: '', plain: text, pro: [], unknowns: [], disagreement: '', claims: [] })).toEqual([]);
    expect(text.filter((line) => /[—–!¡]/.test(line))).toEqual([]);
  });
});
