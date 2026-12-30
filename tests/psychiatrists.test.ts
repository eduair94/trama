import { afterEach, describe, expect, test, vi } from 'vitest';
import { GET } from '@/app/api/psiquiatras/route';
import { INSTITUTIONS } from '@/content/institutions';
import { LINKEDIN } from '@/content/linkedin';
import { PRIVATE_PRACTICE } from '@/content/private-practice';
import { REMOVED } from '@/content/removed-psychiatrists';
import {
  addressOf,
  caresOf,
  DEPARTMENTS,
  departmentsOf,
  DIRECTORY,
  filtersFrom,
  findPsychiatrists,
  fingerprint,
  hasWork,
  KINDS,
  type Listing,
  listingOf,
  onlyTeaches,
  PAGE_SIZE,
  PSYCHIATRISTS,
  placeOf,
  TOWN_PAGES,
  TOWNS,
  resultOf,
  type Care,
  type Psychiatrist,
  withoutRemoved,
} from '@/lib/psychiatrists';
import { plain } from '@/lib/text';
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
  misspelled,
  nextPrices,
  parseAgenda,
  parseAmedrin,
  parseBritanico,
  parseCamedur,
  parseCamoc,
  parseCasmu,
  parseCosem,
  parseEvangelico,
  parseFolded,
  parseGremeda,
  parseIac,
  parseMedicare,
  parseMp,
  parseRegister,
  parseSummum,
  readAgain,
  restOf,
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
  describe('the agenda three mutualistas share', () => {
    const HEAD = ['Médico', 'Especialidad', 'Policlínica', 'Dependencia', 'Lun.', 'Mar.', 'Mié.', 'Jue.', 'Vie.', 'Sáb.', 'Frecuencia'];
    const agenda = (lines: string[][], last = '') =>
      `<table id="listado">${[HEAD, ...lines].map((cells) => `<tr>${cells.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</table>
      <div class="paginado"><a href="acasasadheridas.aspx?0,0,35,2">2</a>${last}</div>`;
    const line = (name: string, clinic: string, branch = '', specialty = 'PSIQUIATRIA', when = '') => [
      name,
      specialty,
      clinic,
      branch,
      '08:00 a 10:00, 15:00 a 16:00',
      '',
      '',
      '09:00 a 11:00',
      '',
      '',
      when,
    ];
    test('gives name, place, hours and how many pages there are', () => {
      const { rows, pages } = parseAgenda(
        agenda(
          [
            line('PRUEBA MU?OZ, ANA', 'CLINICA DEL PRADO'),
            line('EJEMPLO, BRUNO', 'Sede Central', 'Anexo 3', 'PSIQUIATRIA INFANTIL', 'Quincenal'),
          ],
          '<a href="acasasadheridas.aspx?0,0,35,4">Última</a>',
        ),
        'asesp',
      );
      expect(pages).toBe(4);
      expect(rows[0]).toMatchObject({ family: 'PRUEBA MUÑOZ', given: 'ANA', care: 'adultos' });
      expect(rows[0]!.place).toMatchObject({ name: 'Clínica del Prado', department: 'Montevideo', address: '19 de Abril 3322' });
      expect(rows[0]!.place!.hours).toEqual(['Lunes 08:00 a 10:00 y 15:00 a 16:00', 'Jueves 09:00 a 11:00']);
      expect(rows[1]).toMatchObject({ care: 'ninos', place: { name: 'Sede Central, anexo 3' } });
      expect(rows[1]!.place!.address).toBeUndefined();
      expect(rows[1]!.place!.hours![1]).toContain('(Quincenal)');
    });
    test('a clinic nobody has placed, or other columns, stop it', () => {
      expect(() => parseAgenda(agenda([line('PRUEBA, ANA', 'SEDE NUEVA')]), 'asesp')).toThrow('SEDE NUEVA');
      expect(() => parseAgenda(agenda([]).replace('Policlínica', 'Lugar'), 'asesp')).toThrow('columnas');
    });
  });
  test('small institutions: only what is under psychiatry', () => {
    const two = [
      { family: 'Prueba', given: 'Ana', care: 'adultos' },
      { family: 'Ejemplo', given: 'Bruno', care: 'ninos' },
    ];
    expect(
      parseMedicare(
        '<p><b>PSIQUIATRÍA</b><br>Dra. Ana Prueba</p><p><b>PEDIATRÍA</b><br>Dra. Carla Inventada</p><p><b>PSIQUIATRÍA INFANTIL</b><br>Dr. Bruno Ejemplo.</p>',
      ),
    ).toMatchObject(two);
    const box = (title: string, name: string) =>
      `<div class="qodef-e-title-holder"><span class="qodef-e-title">${title}</span></div><div class="qodef-e-content"><p>${name}</p></div>`;
    expect(
      parseCamedur(
        box('Psiquiatría', 'Dra. Ana Prueba') + box('Cirugía', 'Dra. Carla Inventada') + box('Psiquiatría infantil', 'Dr. Bruno Ejemplo'),
      ),
    ).toMatchObject(two.map((one) => ({ ...one, place: { department: 'Durazno' } })));
    const toggle = (title: string, name: string) =>
      `<div class="toggle"><h3 class="toggle-title">${title}</h3><div class="inner-toggle-wrap"><p>${name}</p></div></div>`;
    expect(
      parseAmedrin(
        toggle('Psiquiatría', 'Dra. Ana Prueba') +
          toggle('Cirugía', 'Dra. Carla Inventada') +
          toggle('Psiquiatría infantil', 'Dr. Bruno Ejemplo'),
      ),
    ).toMatchObject(two.map((one) => ({ ...one, place: { department: 'Río Negro' } })));
    expect(
      parseIac(
        '<ul><li>Psiquiatría: Dra. Ana Prueba</li><li>Cirugía: Dra. Carla Inventada</li><li>Psiquiatría infantil: Dr. Bruno Ejemplo</li></ul>',
      ),
    ).toMatchObject(two.map((one) => ({ ...one, place: { department: 'Treinta y Tres' } })));
    const card = (name: string) => `<div class="especialista-card"><h3>${name}</h3></div>`;
    expect(parseGremeda(card('Jefa Médica Dra. Ana Prueba') + card('Dr. Bruno Ejemplo – Bella Unión'), 'ninos')).toMatchObject([
      { family: 'Prueba', given: 'Ana', care: 'ninos', place: { name: 'Artigas' } },
      { family: 'Ejemplo', given: 'Bruno', place: { name: 'Bella Unión', department: 'Artigas' } },
    ]);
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
  test('the rest of the register is listed too, without the identity number, and an address never changes', () => {
    const { people } = assemble([found('cosem')], REGISTERED, []);
    const others = restOf(REGISTERED, people, { people: [], others: [] });
    expect(others).toHaveLength(REGISTERED.length - 1);
    expect(others.map((one) => one.register)).not.toContain('ANA LAURA PRUEBA MODELO');
    for (const one of others) expect(Object.keys(one).toSorted()).toEqual(['name', 'register', 'slug', 'titles']);
    const slugOf = (list: { register: string; slug: string }[], name: string) => list.find((one) => one.register === name)?.slug;
    // An institution begins to name somebody, and stops later.
    const waiting = slugOf(others, 'DARDO TIPO MUESTRA')!;
    const now = assemble([found('mp', 'Dr. Dardo Tipo')], REGISTERED, people, { others }).people;
    expect(slugOf(now, 'DARDO TIPO MUESTRA')).toBe(waiting);
    expect(slugOf(restOf(REGISTERED, [], { people: now, others: [] }), 'DARDO TIPO MUESTRA')).toBe(waiting);
    // The Ministry adds a surname to somebody nobody names, and the same week an institution begins to.
    const renamed = REGISTERED.map((one) => (one.id === '5' ? person('5', 'DARDO TIPO MUESTRA NUEVO') : one));
    expect(slugOf(restOf(renamed, people, { people, others }), 'DARDO TIPO MUESTRA NUEVO')).toBe(waiting);
    const both5 = assemble([found('mp', 'Dr. Dardo Tipo')], renamed, people, { others }).people;
    expect(slugOf(both5, 'DARDO TIPO MUESTRA NUEVO')).toBe(waiting);
    // And to somebody whose institution stops naming them.
    expect(slugOf(restOf(renamed, [], { people: now, others: [] }), 'DARDO TIPO MUESTRA NUEVO')).toBe(waiting);
    // A new person with one name more than somebody still there is another person.
    const newcomer = [...REGISTERED, person('9', 'DARDO TIPO MUESTRA NUEVO')];
    expect(slugOf(restOf(newcomer, people, { people, others }), 'DARDO TIPO MUESTRA')).toBe(waiting);
    expect(slugOf(restOf(newcomer, people, { people, others }), 'DARDO TIPO MUESTRA NUEVO')).not.toBe(waiting);
    // Two different people never share an address.
    const both = restOf([...REGISTERED, person('9', 'DARDO TIPO MUESTRA OTRO')], [], { people: [], others }).map((one) => one.slug);
    expect(new Set(both).size).toBe(both.length);
  });
  test('the address of whoever left is not given to a new person with the same name', () => {
    const before = assemble([found('cosem')], REGISTERED, []).people;
    expect(before[0]!.slug).toBe('ana-prueba');
    const now = [...REGISTERED.slice(1), person('9', 'ANA SOFIA PRUEBA OTRA')];
    expect(assemble([found('mp')], now, before).people[0]!.slug).not.toBe('ana-prueba');
    const others = restOf(REGISTERED, [], { people: [], others: before.map(({ practices: _, ...one }) => one) });
    expect(assemble([found('mp')], now, [], { others }).people[0]!.slug).not.toBe('ana-prueba');
  });
  test('a letter corrected in the register is told, and a surname added or a newcomer is not', () => {
    const others = restOf(REGISTERED, [], { people: [], others: [] });
    const withName = (name: string) => REGISTERED.map((one) => (one.id === '5' ? person('5', name) : one));
    expect(misspelled(others, withName('DARDO TIPO MUESTRO'))).toBe(1);
    expect(misspelled(others, withName('DARDO TIPO MUESTRA NUEVO'))).toBe(0);
    expect(misspelled(others, [...REGISTERED, person('9', 'DARDO TIPO MUESTRO')])).toBe(0);
    expect(misspelled(others, REGISTERED.slice(1))).toBe(0);
  });
  test('whoever asked to leave does not come back through the register', () => {
    REMOVED.push(fingerprint('ANA LAURA PRUEBA MODELO'));
    try {
      expect(restOf(REGISTERED, [], { people: [], others: [] }).map((one) => one.register)).not.toContain('ANA LAURA PRUEBA MODELO');
    } finally {
      REMOVED.pop();
    }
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
  afterEach(() => vi.unstubAllGlobals());
  const card = '<title>Psiquiatría</title><div class="especialista-card"><h3>Dra. Ana Prueba</h3></div>';
  /** Each page is what the site answers once; the last one stays. */
  const answers = (...pages: string[]) => {
    const site = vi.fn(async () => new Response(pages.length > 1 ? pages.shift() : pages[0]));
    vi.stubGlobal('fetch', site);
    return site;
  };
  const adults = async (get: (url: string) => Promise<string>) => {
    const rows = parseGremeda(await get('https://example.org/'), 'adultos');
    if (!rows.length) throw new Error('la lista "adultos" vino vacía');
    return rows;
  };
  test('a list that comes empty once is read again, and the log says what had arrived', async () => {
    const site = answers('<title>Error 500</title>', card);
    const { found, error, stumbles } = await readAgain(adults, [0, 0]);
    expect(found).toMatchObject([{ family: 'Prueba' }]);
    expect(error).toBeUndefined();
    expect(stumbles).toEqual(['la lista "adultos" vino vacía (llegó "Error 500", 24 caracteres)']);
    expect(site).toHaveBeenCalledTimes(2);
  });
  test('a list that stays empty is still a failure', async () => {
    const site = answers('<title>Otra página</title>');
    const { found, error, stumbles } = await readAgain(adults, [0, 0]);
    expect(found).toBeUndefined();
    expect(error?.message).toContain('vino vacía');
    expect(stumbles).toHaveLength(3);
    expect(site).toHaveBeenCalledTimes(3);
  });
  test('a site that ends up not answering does not hide a list that was empty', async () => {
    answers('<title>Otra página</title>', '<title>One moment, please...</title>');
    const { error, stumbles } = await readAgain(adults, [0, 0]);
    expect(error?.message).toContain('vino vacía');
    expect(stumbles[2]).toContain('One moment');
  });
  test('a broken answer is not quoted in the log, which is public', async () => {
    answers('Ana Prueba');
    const { stumbles } = await readAgain(async (get) => JSON.parse(await get('https://example.org/')) as unknown, []);
    expect(stumbles).toEqual(['no se entiende la respuesta (llegó "", 10 caracteres)']);
  });
  test('the waiting page of an institution is not an empty list', async () => {
    answers('<title>One moment, please...</title>');
    expect((await readAgain(adults, [])).stumbles).toEqual(['devolvió otra cosa: "One moment, please..."']);
  });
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
  test('by the town where they work, after whoever has that name', () => {
    expect(TOWNS).toEqual(expect.arrayContaining(['Las Piedras', 'Pando', 'Ciudad de la Costa', 'Punta del Este', 'Bella Unión']));
    expect(TOWNS.filter((town) => /^(Sede|Policlínica|Consultorio)/.test(town) || DEPARTMENTS.includes(town))).toEqual([]);
    const inTown = findPsychiatrists({ q: 'psiquiatra en las piedras' });
    expect(inTown.length).toBeGreaterThan(0);
    for (const one of inTown) expect(JSON.stringify(one.practices)).toContain('Las Piedras');
    for (const town of TOWNS) expect(findPsychiatrists({ q: town }).length, town).toBeGreaterThan(0);

    const person = (name: string, town: string): Psychiatrist => ({
      ...{ slug: name, name, register: name.toUpperCase(), titles: ['adultos'], own: [] },
      practices: [{ institution: 'mp', care: ['adultos'], places: [{ name: town, department: 'Canelones' }] }],
    });
    const [works, isCalled] = [person('Ana Prueba', 'Sede Pando'), person('Eva Pando', 'Ciudad de la Costa')];
    expect(findPsychiatrists({ q: 'pando' }, [works, isCalled])).toEqual([isCalled, works]);
    expect(findPsychiatrists({ q: 'costa' }, [works, isCalled])).toEqual([]);
    expect(findPsychiatrists({ q: 'pan' }, [works])).toEqual([]);

    // A department brings its people, and not those of a town of another one that starts the same.
    const nicolich = person('Luz Prueba', 'Colonia Nicolich');
    expect(findPsychiatrists({ q: 'colonia' }, [nicolich])).toEqual([]);
    expect(findPsychiatrists({ q: 'colonia nicolich' }, [nicolich])).toEqual([nicolich]);
    expect(findPsychiatrists({ q: 'minas' }).flatMap(departmentsOf)).toContain('Lavalleja');
    expect(findPsychiatrists({ q: 'en' }).length).toBeLessThan(PSYCHIATRISTS.length);
  });
  test('a town with three or more has its own page in a search engine, and a surname does not count as a town', () => {
    expect(TOWN_PAGES).toEqual(expect.arrayContaining(['Las Piedras', 'Ciudad de la Costa']));
    for (const name of TOWN_PAGES) {
      const place = placeOf({ q: name.toUpperCase() })!;
      expect(place, name).toMatchObject({ name, href: addressOf({ q: name }), index: true });
      expect(place.people, name).toBeGreaterThanOrEqual(3);
      expect(place.people, name).toBeLessThanOrEqual(findPsychiatrists({ q: name }).length);
    }
    expect(placeOf({ depto: 'Montevideo' })).toMatchObject({ name: 'Montevideo', index: true });
    // Another filter, a name or a town with fewer is a search, not a page.
    const few = TOWNS.find((town) => !TOWN_PAGES.includes(town))!;
    for (const filters of [{}, { q: few }, { q: 'ana' }, { q: 'Las Piedras', donde: 'mp' as const }])
      expect(placeOf(filters)).toBeUndefined();
  });
  test('the job of that town is the one that meets the other filters', () => {
    const one: Psychiatrist = {
      ...{ slug: 'ana-prueba', name: 'Ana Prueba', register: 'ANA PRUEBA', titles: ['adultos'], own: [] },
      practices: [
        { institution: 'smi', care: ['adultos'], places: [{ name: 'Montevideo', department: 'Montevideo' }] },
        { institution: 'mp', care: ['adultos'], places: [{ name: 'Punta del Este', department: 'Maldonado' }] },
      ],
    };
    expect(findPsychiatrists({ q: 'punta del este', donde: 'mp' }, [one])).toEqual([one]);
    expect(findPsychiatrists({ q: 'punta del este', donde: 'smi' }, [one])).toEqual([]);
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

describe('the list that comes in parts', () => {
  test('page by page it is the same list, and whoever is only in the register goes last', () => {
    const { pages, total } = listingOf({});
    expect([pages, total]).toEqual([Math.ceil(PSYCHIATRISTS.length / PAGE_SIZE), PSYCHIATRISTS.length]);
    const byPart = Array.from({ length: pages }, (_, n) => listingOf({ pagina: String(n + 1) }, n + 1).people).flat();
    expect(byPart).toEqual(listingOf({ pagina: String(pages) }).people);
    expect(byPart.map((one) => one.slug)).toEqual(PSYCHIATRISTS.map((one) => one.slug));
    const known = PSYCHIATRISTS.map(hasWork);
    expect(known.lastIndexOf(true)).toBeLessThan(known.indexOf(false));
  });
  test('every option says how many people it leaves', () => {
    for (const search of [{}, { depto: 'Montevideo' }, { donde: 'mutualista', edad: 'ninos' }, { q: 'garcia' }, { q: 'punta del este' }]) {
      const { filters, choices } = listingOf(search);
      const options = { donde: choices.donde.flatMap((group) => group.options), edad: choices.edad, depto: choices.depto };
      for (const [name, list] of Object.entries(options))
        for (const { value, count } of list)
          expect(findPsychiatrists({ ...filters, [name]: value }), `${JSON.stringify(search)} ${value}`).toHaveLength(count!);
    }
  });
  test('the choice of the reader stays on the menu when it leaves nobody', () => {
    const { total, choices } = listingOf({ depto: 'Colonia', q: 'nadaquever' });
    expect([total, choices.depto]).toEqual([0, [{ value: 'Colonia', label: 'Colonia', count: 0 }]]);
  });
  test('whoever is only in the register is not found by age or place, which nobody published', () => {
    const only = findPsychiatrists({ donde: 'registro' });
    expect(only.length).toBe(PSYCHIATRISTS.filter((one) => !hasWork(one)).length);
    expect(findPsychiatrists({ donde: 'registro', edad: 'adultos' })).toEqual([]);
  });
  test('the endpoint answers the same as the page, brings only what is missing and leaves no shared copy', async () => {
    const response = GET(new Request('https://trama.invalid/api/psiquiatras?depto=Montevideo&pagina=3&desde=3'));
    expect(response.headers.get('cache-control')).toContain('private');
    const listing = (await response.json()) as Listing;
    expect(listing).toEqual(JSON.parse(JSON.stringify(listingOf({ depto: 'Montevideo', pagina: '3' }, 3))));
    expect(listing.people.length).toBeLessThanOrEqual(PAGE_SIZE);
    const odd = GET(new Request('https://trama.invalid/api/psiquiatras?pagina=-4&desde=hola&donde=constructor'));
    expect((await odd.json()) as Listing).toMatchObject({ page: 1, filters: {} });
  });
  test('the code of an institution is not also the name of a kind', () => {
    const codes = Object.keys(INSTITUTIONS);
    expect(codes.filter((code) => code === 'registro' || Object.hasOwn(KINDS, code))).toEqual([]);
  });
});

describe('what is published', () => {
  test('addresses are unique, everybody has a title, whoever is known has a place of work, and every private practice has its page', () => {
    const slugs = PSYCHIATRISTS.map((one) => one.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z]+(-[a-z]+)+(-\d)?$/);
    for (const one of PSYCHIATRISTS) expect(one.titles.length).toBeGreaterThan(0);
    // The two lists of the file say different things on the page: a person in the wrong one would be told as unknown.
    for (const one of DIRECTORY.people)
      expect(one.practices.length + PRIVATE_PRACTICE.filter((own) => own.slug === one.slug).length).toBeGreaterThan(0);
    expect(DIRECTORY.people.length + DIRECTORY.others.length).toBeLessThanOrEqual(DIRECTORY.registered);
    const registers = new Set(DIRECTORY.people.map((one) => one.register));
    expect(DIRECTORY.others.filter((one) => registers.has(one.register))).toEqual([]);
    const listed = DIRECTORY.people.map((one) => one.slug);
    for (const place of PSYCHIATRISTS.flatMap((one) => [...one.practices, ...one.own].flatMap((job) => job.places)))
      expect([place.name, place.department].every(Boolean)).toBe(true);
    for (const practice of PRIVATE_PRACTICE) expect(listed).toContain(practice.slug);
  });
  test('a search result says where the person works, fits, and promises only what the page has', () => {
    const texts = PSYCHIATRISTS.filter(hasWork).map((person) => ({ person, text: resultOf(person) }));
    expect(new Set(texts.map(({ text }) => text)).size).toBe(texts.length);
    expect(texts.filter(({ text }) => text.length > 170 || /[—–!¡]|undefined|false/.test(text))).toEqual([]);
    for (const { person, text } of texts.filter(({ person }) => !onlyTeaches(person))) {
      expect(text, person.slug).toMatch(/psiquiatra\. Atiende (a .+ )?en /);
      const published = [...person.practices.flatMap(({ places }) => places), ...person.own.flatMap(({ places }) => places)];
      if (/horarios/i.test(text))
        expect(
          published.some(({ hours }) => hours?.length),
          person.slug,
        ).toBe(true);
      if (/teléfono/i.test(text))
        expect(
          person.own.some(({ phone }) => phone),
          person.slug,
        ).toBe(true);
      if (/dirección/i.test(text))
        expect(
          published.some(({ address }) => address),
          person.slug,
        ).toBe(true);
      if (/precio máximo/i.test(text))
        expect(
          person.practices.some(({ institution }) => 'ceiling' in INSTITUTIONS[institution]),
          person.slug,
        ).toBe(true);
      // Beside the name of a place, the ages are the ones of every place.
      const jobs = [...person.practices.filter(({ role }) => !role), ...person.own];
      if (/Atiende a /.test(text)) expect(new Set(jobs.map(({ care }) => care.toSorted().join())).size, person.slug).toBe(1);
    }
    expect(texts.filter(({ person, text }) => onlyTeaches(person) && !text.includes('No sabemos dónde atiende'))).toEqual([]);
  });
  test('no identity numbers, phones or mail addresses come from the institutions', () => {
    const text = JSON.stringify([DIRECTORY.people, DIRECTORY.others]);
    expect(text).not.toMatch(/\d{6,}|\d\.\d{3}\.\d{3}/);
    expect(text).not.toContain('@');
    for (const one of DIRECTORY.people) expect(Object.keys(one).toSorted()).toEqual(['name', 'practices', 'register', 'slug', 'titles']);
    for (const one of DIRECTORY.others) expect(Object.keys(one).toSorted()).toEqual(['name', 'register', 'slug', 'titles']);
  });
  test('a LinkedIn profile is a personal one and shares a surname with the person it is linked from', () => {
    expect(new Set(Object.values(LINKEDIN)).size).toBe(Object.keys(LINKEDIN).length);
    for (const [slug, url] of Object.entries(LINKEDIN)) {
      expect(url).toMatch(/^https:\/\/www\.linkedin\.com\/in\/[^/?#]+$/);
      const listed = PSYCHIATRISTS.find((one) => one.slug === slug);
      if (!listed) continue; // Left the register: the link goes nowhere.
      const profile = plain(decodeURIComponent(url));
      expect(
        plain(listed.register)
          .split(' ')
          .slice(1)
          .some((word) => word.length > 2 && profile.includes(word)),
        slug,
      ).toBe(true);
    }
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
