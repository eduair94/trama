import { describe, expect, test } from 'vitest';
import { EXCEPTIONS } from '@/content/research-exceptions';
import { DROPPED, MOVED } from '@/content/research-links';
import { departments, themeKeys } from '@/content/research-vocabulary';
import { findWorks, RESEARCH, signedBy, workFilters, worksAddress, WORKS, type Work } from '@/lib/research';
import {
  candidatesOf,
  catalogOf,
  changesOf,
  cutShort,
  fromJournal,
  fromNetwork,
  fromOpenAlex,
  fromPubmed,
  isAbout,
  isHarmful,
  markOf,
  mayBelong,
  merge,
  placesIn,
  readingsOf,
  refresh,
  safeAbout,
  toWork,
  type Found,
} from '@/pipeline/research';

const found = (rest: Partial<Found> = {}): Found => ({
  id: 'UY_1',
  title: 'Salud mental de adolescentes en Rocha',
  authors: ['Ana Prueba'],
  year: 2020,
  format: 'articulo',
  where: 'Universidad de la República',
  url: 'https://hdl.handle.net/20.500.12008/1',
  lang: 'es',
  abstract: 'Se entrevistó a 40 liceales del departamento de Rocha.',
  keywords: [],
  ...rest,
});

describe('reading the catalogs', () => {
  test('a thesis of a national repository', () => {
    const [work] = fromNetwork({
      id: 'UY_abc',
      title: 'Internación compulsiva en salud mental',
      formats: ['masterThesis'],
      languages: ['spa'],
      urls: [{ url: 'http://hdl.handle.net/20.500.12008/9' }, { url: 'https://doi.org/10.1234/ABC.5' }],
      rawData: {
        description: 'Un resumen.',
        author_facet: ['Prueba, Ana'],
        topic: ['LEYES'],
        publishDate: ['2019'],
        instname_str: 'Udelar',
      },
    });
    expect(work).toMatchObject({
      format: 'maestria',
      authors: ['Ana Prueba'],
      year: 2019,
      url: 'https://hdl.handle.net/20.500.12008/9',
      doi: '10.1234/abc.5',
    });
    expect(fromNetwork({ id: 'UY_x', title: 'Sin enlace', formats: ['article'], rawData: {} })).toEqual([]);
  });
  test('an article of PubMed, and never a correction', () => {
    const article = (type: string) =>
      `<PubmedArticleSet><PubmedArticle><MedlineCitation><PMID>77</PMID><Article><Journal><JournalIssue><PubDate><Year>2021</Year></PubDate></JournalIssue><Title>A journal</Title></Journal><ArticleTitle>[Depression in <i>older</i> people.]</ArticleTitle><Abstract><AbstractText>One.</AbstractText><AbstractText>Two.</AbstractText></Abstract><AuthorList><Author><LastName>Prueba</LastName><ForeName>Ana</ForeName></Author></AuthorList><PublicationTypeList><PublicationType>${type}</PublicationType></PublicationTypeList></Article></MedlineCitation><PubmedData><ArticleIdList><ArticleId IdType="doi">10.1/x.1234</ArticleId></ArticleIdList></PubmedData></PubmedArticle></PubmedArticleSet>`;
    expect(fromPubmed(article('Journal Article'))[0]).toMatchObject({
      id: 'pubmed:77',
      title: 'Depression in older people',
      year: 2021,
      authors: ['Ana Prueba'],
      url: 'https://pubmed.ncbi.nlm.nih.gov/77/',
    });
    expect(fromPubmed(article('Published Erratum'))).toEqual([]);
  });
  test('an abstract that OpenAlex gives as a list of places', () => {
    const [work] = fromOpenAlex({
      id: 'https://openalex.org/W1',
      doi: 'https://doi.org/10.1/abcdef',
      title: 'Un título',
      publication_year: 2022,
      type: 'dissertation',
      language: 'es',
      primary_location: null,
      authorships: [],
      abstract_inverted_index: { salud: [1], La: [0], mental: [2] },
    });
    expect(work).toMatchObject({ id: 'openalex:W1', format: 'tesis', abstract: 'La salud mental' });
  });
  test('the archive of the psychiatry journal: studies with their issue, and not its editorials', () => {
    const works = fromJournal(
      `<p>Diciembre 2020</p><p>Editorial</p><a href="/_files/ugd/a.pdf">Palabras de cierre de la comisión directiva</a>
       <p>Trabajos originales</p><a href="/_files/ugd/b.pdf"><b>Internación prolongada</b><i> en un hospital</i></a><p>Prueba, A., Ejemplo, B.</p>
       <a href="/_files/ugd/c.pdf">Consumo de benzodiacepinas en policlínica</a><p>Tel. 2222 3333</p>`,
      'https://www.spu.org.uy/2016-2020',
    );
    expect(works).toHaveLength(2);
    expect(works[0]).toMatchObject({
      title: 'Internación prolongada en un hospital',
      authors: ['A. Prueba', 'B. Ejemplo'],
      year: 2020,
      url: 'https://www.spu.org.uy/_files/ugd/b.pdf',
    });
    expect(works[1]!.authors).toEqual([]);
  });
  test('an issue of the journal that prints who signs above each title', () => {
    const works = fromJournal(
      `<p>Diciembre 2005</p><p>Editorial</p><p>Dra. Uno Primera</p><a href="/_files/ugd/0.pdf">Palabras de la dirección de la revista</a>
       <p>Pautas de tratamiento</p><a href="/_files/ugd/a.pdf">Una guía para la psicoterapia en el país</a><p>Dr. Dos Segundo, Lic. Tres Tercera</p>
       <p>Trabajos originales</p><p>Dres. Ana Prueba, Beto Ejemplo</p><a href="/_files/ugd/b.pdf">Internación prolongada en un hospital</a>
       <p>Aspectos de salud mental</p><p>Dra. Carla Modelo</p><a href="/_files/ugd/c.pdf">Consumo de benzodiacepinas en policlínica</a>
       <a href="/_files/ugd/d.pdf">Un caso presentado en el ateneo de la revista</a>
       <p>Agosto 2008</p><p>Trabajo original</p><a href="/_files/ugd/e.pdf">Salud mental de los niños montevideanos</a><p>Dana Muestra</p>
       <p>correo@example.org</p><p>Montevideo, Uruguay</p>`,
      'https://www.spu.org.uy/2004-2010',
    );
    expect(works.map(({ year, authors }) => [year, authors])).toEqual([
      [2005, ['Dos Segundo', 'Tres Tercera']],
      [2005, ['Ana Prueba', 'Beto Ejemplo']],
      [2005, ['Carla Modelo']],
      [2005, []],
      [2008, ['Dana Muestra']],
    ]);
  });
  test('a file belongs to a title when it says most of its words', () => {
    expect(isAbout('INTERNACIÓN prolongada en el hospital, por Ana Prueba', 'Internación prolongada en un hospital')).toBe(true);
    expect(isAbout('Cartas al editor sobre otra cosa', 'Internación prolongada en un hospital')).toBe(false);
  });
});

describe('one list out of four', () => {
  test('the same work under its DOI or its title is one', () => {
    const works = merge([
      found({ id: 'pubmed:5', doi: '10.1/abcdef', title: 'Mental health in Rocha', where: 'Revista', abstract: 'x'.repeat(200) }),
      found({ id: 'UY_1', doi: '10.1/abcdef' }),
      found({ id: 'openalex:W9', title: 'SALUD MENTAL de adolescentes en Rocha.', keywords: ['liceo'] }),
    ]);
    expect(works).toHaveLength(1);
    expect(works[0]).toMatchObject({ id: 'UY_1', keywords: ['liceo'] });
    expect(works[0]!.abstract).toHaveLength(200);
  });
  test('a letter or a city of difference is the same work, and another part is not', () => {
    const title = 'Prescripción de psicofármacos al egreso hospitalario durante el período de abril a setiembre de 2022';
    expect(merge([found({ title }), found({ id: 'openalex:W2', title: `${title}, Montevideo.` })])).toHaveLength(1);
    expect(merge([found({ title: `${title} I` }), found({ id: 'UY_2', title: `${title} II` })])).toHaveLength(2);
    const later = found({ id: 'UY_2', title: `${title}, al final` });
    expect(merge([found({ title }), later])).toHaveLength(1);
    expect(merge([found({ title }), { ...later, format: 'maestria' }])).toHaveLength(2);
  });
  test('the same title many years apart is one work with its first year when it shares an author, and two when it does not', () => {
    const [work, ...rest] = merge([found(), found({ id: 'openalex:W2', year: 2008, authors: ['A. Prueba'] })]);
    expect(rest).toEqual([]);
    expect(work).toMatchObject({ id: 'UY_1', year: 2008 });
    expect(merge([found(), found({ id: 'UY_2', year: 2008, authors: ['Ana Otra'] })])).toHaveLength(2);
  });
  test('a record left out by hand never comes back', () => {
    const [id] = Object.keys(EXCEPTIONS);
    expect(candidatesOf([found({ id }), found({ id: 'UY_2', title: 'Depresión en Salto' })]).map((work) => work.id)).toEqual(['UY_2']);
    expect(WORKS.filter((work) => Object.hasOwn(EXCEPTIONS, work.id))).toEqual([]);
    const patient = Object.keys(EXCEPTIONS).find((key) => EXCEPTIONS[key] === 'names-a-patient')!;
    expect(candidatesOf([found({ id: patient }), found({ id: 'UY_3' })])).toEqual([]);
  });
});

describe('a second run', () => {
  const work = found();
  const reading = {
    n: 1,
    mental: true,
    country: 'uruguay' as const,
    themes: ['bienestar' as const],
    ages: [],
    groups: [],
    methods: [],
    departments: [],
    about: 'Estudia algo.',
  };
  test('asks nothing about what it knows, and takes the facts of the catalogs again', () => {
    const known = { works: [toWork({ ...work, authors: ['Nombre Equivocado'] }, reading)], discarded: [] };
    const state = refresh(known, [work]);
    expect(state.pending).toEqual([]);
    expect(state.works.get('UY_1')).toMatchObject({ authors: ['Ana Prueba'], about: 'Estudia algo.' });
    expect(refresh(known, []).works.size).toBe(0);
  });
  test('keeps what was read of a work that now joins a record left out before', () => {
    const listed = toWork(found({ id: 'openalex:W2' }), reading);
    const candidates = merge([work, found({ id: 'openalex:W2' })]);
    const state = refresh({ works: [listed], discarded: [markOf('UY_1')] }, candidates);
    expect(state.pending).toEqual([]);
    expect([...state.works.values()]).toMatchObject([{ id: 'UY_1', about: 'Estudia algo.', url: work.url }]);
  });
  test('a work whose page moved links to where it is today, read before or now', () => {
    const [id, address] = Object.entries(MOVED)[0]!;
    const moved = found({ id });
    expect(toWork(moved, reading).url).toBe(address);
    const state = refresh({ works: [{ ...toWork(moved, reading), url: moved.url }], discarded: [] }, [moved]);
    expect(state.works.get(id)?.url).toBe(address);
  });
  test('does not ask again about a work left out after it was read', () => {
    const quiet = found({ title: 'Quemaduras en un centro nacional', abstract: 'Registros de ingresos.' });
    const state = refresh({ works: [], discarded: [] }, [quiet]);
    expect(state.pending).toEqual([quiet]);
    state.works.set(quiet.id, toWork(quiet, { ...reading, themes: ['suicidio'] }));
    const catalog = catalogOf(state);
    expect(catalog).toMatchObject({ works: [], withheld: 1 });
    expect(refresh(catalog, [quiet]).pending).toEqual([]);
  });
});

describe('what somebody reads before a new reading is published', () => {
  const listed = (rest: Partial<Work>) => ({ ...WORKS[0]!, ...rest });
  test('a catalog cut short is told, and one that grew or lost a few is not', () => {
    const before = { repositories: 800, pubmed: 900, openalex: 2000, journal: 200, candidates: 2700 };
    expect(cutShort(before, { ...before, pubmed: 950, journal: 190 })).toEqual([]);
    expect(cutShort(before, { ...before, openalex: 200, journal: 0 })).toEqual(['openalex', 'journal']);
  });
  test('what came in and what left, and not a work that only changed its id', () => {
    const [stays, moves, leaves, comes] = ['Uno', 'Dos', 'Tres', 'Cuatro'].map((title) => listed({ id: title, title }));
    const changes = changesOf([stays!, moves!, leaves!], [stays!, { ...moves!, id: 'UY_9' }, comes!]);
    expect(changes.map((line) => line.split(']')[0])).toEqual(['NUEVO [Cuatro', 'SALE [Tres']);
  });
  test('two works of one title are two, and a new title, author or link is told', () => {
    const old = listed({ id: 'a', title: 'Prevención', year: 2009, authors: ['Ana Prueba'], url: 'https://ejemplo.uy/1' });
    const other = { ...old, id: 'b', year: 2026 };
    expect(changesOf([old], [old, other])).toMatchObject([expect.stringContaining('NUEVO')]);
    expect(changesOf([old, other], [other])).toMatchObject([expect.stringContaining('SALE')]);
    for (const change of [{ title: 'Otro' }, { authors: ['Eva Prueba'] }, { url: 'https://ejemplo.uy/2' }])
      expect(changesOf([old], [{ ...old, ...change }])).toMatchObject([expect.stringContaining('CAMBIA')]);
    expect(changesOf([old], [{ ...old, where: 'Otra revista' }])).toEqual([]);
    const many = Array.from({ length: 500 }, (_, index) => `Persona ${index}`);
    const [line] = changesOf([{ ...old, authors: many }], [{ ...old, authors: [...many, 'Ana Última'] }]);
    expect(line).toContain('firman ahora: Ana Última');
    expect(line!.length).toBeLessThan(300);
  });
  test('a work the model skips is asked again, once', async () => {
    const [one, two] = [found({ id: 'UY_1' }), found({ id: 'UY_2', title: 'Otro trabajo' })];
    const reading = { mental: true, country: 'uruguay' as const, themes: [], ages: [], groups: [], methods: [], departments: [] };
    const asked: string[] = [];
    const turns: (string | undefined)[] = [];
    const first = async (prompt: string, turn?: string) => (
      asked.push(prompt),
      turns.push(turn),
      { works: [{ n: 1, about: `Respuesta ${asked.length}.`, ...reading }] }
    );
    const readings = await readingsOf([one, two], first);
    expect([readings.get(one)?.about, readings.get(two)?.about]).toEqual(['Respuesta 1.', 'Respuesta 2.']);
    expect(asked[1]).not.toContain(one.title);
    // The stored answer is the one that skipped it.
    expect(turns).toEqual([undefined, expect.any(String)]);
    const silent = await readingsOf([one], async () => ({ works: [] }));
    expect(silent.size).toBe(0);
  });
  test('a title cannot write a link or call somebody', () => {
    const [line] = changesOf([], [listed({ title: 'Ver [acá](https://ejemplo.uy) @alguien' })]);
    expect(line).toContain('Ver \\[acá\\](https://ejemplo.uy) @\u200balguien');
  });
});

describe('what may belong', () => {
  test('a weak word counts in the title and not inside an abstract', () => {
    expect(mayBelong(found({ title: 'Estrés hídrico en soja', abstract: '' }))).toBe(true);
    expect(mayBelong(found({ title: 'Riego en soja', abstract: 'El estrés hídrico baja el rinde.' }))).toBe(false);
    expect(mayBelong(found({ year: 1987 }))).toBe(false);
    for (const abstract of [
      'Se midió clozapina en plasma.',
      'Uso de psicotrópicos.',
      'Retiro de benzodiacepinas.',
      'Personas adultas con discapacidad intelectual.',
      'Situaciones de acoso escolar en un liceo.',
      'Estrés postraumático en sobrevivientes.',
      'El consumo problemático de cannabis en jóvenes.',
      'Personas con ludopatía.',
    ])
      expect(mayBelong(found({ title: 'Un estudio local', abstract })), abstract).toBe(true);
  });
  test('a department counts only when the text names it', () => {
    const work = found();
    expect(placesIn(work)).toEqual(['Rocha']);
    expect(placesIn(found({ title: 'Un salto en la clínica', abstract: 'Hugo Artigas y las flores.' }))).toEqual([]);
    const reading = {
      n: 1,
      mental: true,
      country: 'uruguay' as const,
      themes: ['bienestar' as const],
      ages: [],
      groups: [],
      methods: [],
      about: '',
    };
    expect(toWork(work, { ...reading, departments: ['Rocha', 'Montevideo'] }).departments).toEqual(['Rocha']);
  });
});

describe('our sentence about a work', () => {
  const work = found();
  test('goes out when it only says what was studied', () =>
    expect(safeAbout('Estudia la salud mental de 40 liceales de Rocha.', work)).toBe('Estudia la salud mental de 40 liceales de Rocha.'));
  test('is dropped with a figure the work does not have', () => expect(safeAbout('Estudia a 45 liceales.', work)).toBe(''));
  test('is dropped when it is about suicide and names a method', () => {
    const suicide = found({ title: 'Muertes por suicidio' });
    expect(isHarmful('Estudia muertes por ahorcamiento.', suicide)).toBe(true);
    expect(isHarmful('Death by firearm', suicide)).toBe(true);
    expect(safeAbout('Estudia muertes por sobredosis.', suicide)).toBe('');
    expect(isHarmful('Análisis de notas suicidas', suicide)).toBe(true);
    expect(isHarmful('Quemaduras en un centro nacional', found({ title: 'x' }), true)).toBe(true);
    for (const title of [
      'Suicide by gun',
      'Drowning suicide',
      'Suicidio por ahogamiento',
      'Suicidio con armas',
      'Estudio de suicidios consumados',
      'Intentos fallidos',
    ])
      expect(isHarmful(title, suicide), title).toBe(true);
    expect(isHarmful('La persona con arma: porte de armas', suicide)).toBe(false);
    expect(isHarmful('Naloxona y sobredosis', found({ title: 'Naloxona' }))).toBe(false);
  });
});

describe('the catalog', () => {
  test('no work links to an address that its journal dropped: its new one goes in research-links', () => {
    expect(WORKS.filter(({ url }) => DROPPED.test(url)).map(({ id, url }) => `${id} ${url}`)).toEqual([]);
    for (const { id, url } of WORKS) if (MOVED[id]) expect(url).toBe(MOVED[id]);
  });
  test('every work can be listed', () => {
    expect(WORKS.length).toBeGreaterThan(300);
    expect(new Set(WORKS.map((work) => work.id)).size).toBe(WORKS.length);
    for (const work of WORKS) {
      expect(work.url, work.id).toMatch(/^https:\/\/\S+$/);
      expect(work.title, work.id).toBeTruthy();
      expect(work.year, work.id).toBeGreaterThanOrEqual(2000);
      expect(work.themes.length, work.id).toBeGreaterThan(0);
      expect(
        work.themes.every((theme) => themeKeys.includes(theme)),
        work.id,
      ).toBe(true);
      expect(
        work.departments.every((name) => departments.includes(name)),
        work.id,
      ).toBe(true);
      expect(work.about, work.id).not.toMatch(/[—–!¡]/);
    }
  });
  test('no title or sentence about suicide names a method', () => {
    const isShown = (work: Work) =>
      isHarmful(`${work.title} ${work.about}`, found({ title: work.title }), work.themes.includes('suicidio'));
    expect(WORKS.filter(isShown).map((work) => work.title)).toEqual([]);
  });
  test('the figures of the reading add up', () => {
    expect(RESEARCH.checkedOn).toMatch(/^\d{4}-\d\d-\d\d$/);
    expect(RESEARCH.read.candidates).toBeGreaterThanOrEqual(WORKS.length);
  });
});

describe('searching', () => {
  test('an address with a made-up value is no filter', () => {
    expect(workFilters({ tema: 'toString', edad: 'mayores', q: ' litio ', depto: 'Narnia' })).toEqual({ edad: 'mayores', q: 'litio' });
    expect(worksAddress({ tema: 'bipolar', q: 'litio' }, 2)).toBe('/investigacion/trabajos?tema=bipolar&q=litio&pagina=2');
  });
  test('signs alone find nothing', () => expect(findWorks({ q: '???' })).toEqual([]));
  test('finds without accents and by author', () => {
    const [work] = WORKS;
    expect(findWorks({ q: work!.title.toUpperCase().split(' ').slice(0, 4).join(' ') })).toContain(work);
  });
  test('a name and a surname are of one person, and two surnames may be of two', () => {
    const [one, two] = [WORKS[0]!, WORKS[1]!].map((work) => ({ ...work, title: '', about: '', where: '' }));
    const both = [
      { ...one!, authors: ['Mara Quintrel', 'Eva Zubrán'] },
      { ...two!, authors: ['Eva Quintrel', 'Mara Zubrán'] },
    ];
    expect(findWorks({ q: 'mara quintrel' }, both)).toEqual([both[0]]);
    expect(findWorks({ q: 'quintrel zubran' }, both)).toEqual(both);
    const inside = both.map((work) => ({ ...work, about: 'Evalúa los usos de adolescentes.' }));
    expect(findWorks({ q: 'eva quintrel' }, inside)).toEqual([inside[1]]);
    expect(findWorks({ q: 'uso adolescente' }, inside)).toEqual(inside);
  });
  test('finds whoever signs last among many, and the line of the page stays short', () => {
    const authors = ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Ana Última'];
    const reading = { n: 1, mental: true, country: 'uruguay' as const, themes: [], ages: [], groups: [], methods: [], departments: [] };
    const work = toWork(found({ authors }), { ...reading, about: '' });
    expect(work.authors).toEqual(authors);
    expect(findWorks({ q: 'ultima' }, [work])).toEqual([work]);
    expect(signedBy(work)).toBe('Uno, Dos, Tres, Cuatro, Cinco, Seis y otros');
    expect(signedBy({ ...work, authors: authors.slice(0, 2) })).toBe('Uno, Dos');
    expect(WORKS.filter((work) => work.authors.includes('y otros'))).toEqual([]);
  });
});
