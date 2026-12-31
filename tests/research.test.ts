import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { EXCEPTIONS, NOT_LINKED, NOT_TOLD, WRONG_SUMS } from '@/content/research-exceptions';
import { DROPPED, MOVED } from '@/content/research-links';
import { departments, themeKeys } from '@/content/research-vocabulary';
import { languageOf } from '@/lib/text';
import {
  areOfAuthor,
  findWorks,
  markOf,
  placesOf,
  relatedTo,
  RESEARCH,
  signedBy,
  workBySlug,
  workFilters,
  workPath,
  worksAddress,
  workSlug,
  WORKS,
  type Work,
} from '@/lib/research';
import { HttpError } from '@/pipeline/http';
import {
  candidatesOf,
  catalogOf,
  changesOf,
  cutShort,
  fromJournal,
  fromMedical,
  fromNetwork,
  fromOpenAlex,
  fromPubmed,
  everyPage,
  fromResearchGate,
  GaveUp,
  isAboutUruguay,
  isHarmful,
  mayBelong,
  merge,
  pageThere,
  placesIn,
  politely,
  readingsOf,
  refresh,
  rightPartOf,
  orAsBefore,
  safeAbout,
  standIn,
  toWork,
  toWrite,
  writtenFrom,
  type Found,
} from '@/pipeline/research';

afterEach(() => vi.unstubAllGlobals());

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
        description: 'Un resumen. Fil: Prueba, Ana. Universidad de la República; Uruguay',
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
      abstract: 'Un resumen.',
    });
    const abroad = { title: 'Uno', formats: ['article'], urls: [{ url: 'https://ejemplo.es/1' }], rawData: {} };
    expect(['ES_abc', 'AR_abc'].map((id) => fromNetwork({ ...abroad, id })[0]!.id)).toEqual(['es-abc', 'AR_abc']);
    expect(fromNetwork({ id: 'UY_x', title: 'Sin enlace', formats: ['article'], rawData: {} })).toEqual([]);
    const urlOf = (...urls: string[]) => fromNetwork({ ...abroad, id: 'AR_1', urls: urls.map((url) => ({ url })) })[0]!.url;
    expect(urlOf('http://revista.ar/index.php/ICS/issue/archive', 'http://repositorio.ar/handle/1')).toBe(
      'https://repositorio.ar/handle/1',
    );
    expect(urlOf('http://tede.br:8080/jspui/handle/914')).toBe('http://tede.br:8080/jspui/handle/914');
    expect(fromNetwork({ ...abroad, id: 'CL_1', rawData: { author_facet: ['Prueba,Ana,'] } })[0]!.authors).toEqual(['Ana Prueba']);
  });
  test('a work of a repository abroad counts when it names the country, and a city of Brazil is not it', () => {
    const said = (abstract: string) => isAboutUruguay({ title: 'Suicidio y territorio', abstract, keywords: [] });
    expect(said('Registros de Montevideo.')).toBe(true);
    expect(said('Comparação entre Brasil e Uruguai.')).toBe(true);
    expect(said('Estudo com moradores de Uruguaiana.')).toBe(false);
    expect(isAboutUruguay({ title: 'Suicidio', abstract: '', keywords: ['URUGUAY'] })).toBe(true);
  });
  const inMedical = (kind: string, identifiers = '') =>
    `<OAI-PMH><ListRecords><record><metadata><oai_dc:dc xmlns:oai_dc="o" xmlns:dc="d"><dc:title xml:lang="en-US">Bullying in a school</dc:title><dc:title xml:lang="es-ES">Agresión entre pares (Bullying) en un centro educativo de Montevideo: Estudio de las frecuencias</dc:title><dc:creator>Prueba, Ana</dc:creator><dc:subject xml:lang="es-ES">AGRESIÓN</dc:subject><dc:description xml:lang="en-US">Summary.</dc:description><dc:description xml:lang="es-ES">Un resumen.</dc:description><dc:date>2019-05-07</dc:date><dc:type xml:lang="es-ES">${kind}</dc:type><dc:format>application/xml</dc:format><dc:format>application/pdf</dc:format><dc:identifier>https://revista.rmu.org.uy/index.php/rmu/article/view/774</dc:identifier>${identifiers}<dc:source xml:lang="en-US">Revista Médica del Uruguay; Vol. 22 No. 2 (2006)</dc:source><dc:relation>https://revista.rmu.org.uy/index.php/rmu/article/view/774/1</dc:relation><dc:relation>https://revista.rmu.org.uy/index.php/rmu/article/view/774/2</dc:relation></oai_dc:dc></metadata></record></ListRecords></OAI-PMH>`;
  test('an article of the Revista Médica in Spanish, with the year of its issue and its file, and never an editorial', () => {
    const kind = 'Artículos Originales evaluados por pares';
    expect(fromMedical(inMedical(kind))).toEqual([
      {
        id: 'rmu:774',
        doi: undefined,
        title: 'Agresión entre pares (Bullying) en un centro educativo de Montevideo: Estudio de las frecuencias',
        authors: ['Ana Prueba'],
        year: 2006,
        format: 'articulo',
        where: 'Revista Médica del Uruguay',
        url: 'https://revista.rmu.org.uy/index.php/rmu/article/view/774',
        lang: 'es',
        abstract: 'Un resumen.',
        keywords: ['AGRESIÓN'],
        copies: ['https://revista.rmu.org.uy/index.php/rmu/article/download/774/2'],
      },
    ]);
    expect(fromMedical(inMedical(kind, '<dc:identifier>10.29193/RMU.38.2.1</dc:identifier>'))[0]).toMatchObject({
      doi: '10.29193/rmu.38.2.1',
      url: 'https://revista.rmu.org.uy/index.php/rmu/article/view/774',
    });
    expect(fromMedical(inMedical('Editorial'))).toEqual([]);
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
  const inOpenAlex = {
    id: 'https://openalex.org/W1',
    doi: 'https://doi.org/10.1/abcdef',
    title: 'Un título',
    publication_year: 2022,
    type: 'dissertation',
    language: 'es',
    primary_location: null,
    authorships: [],
    abstract_inverted_index: { salud: [1], La: [0], mental: [2] },
  };
  test('a title that OpenAlex gives twice is written once', () => {
    const titled = (title: string) => fromOpenAlex({ ...inOpenAlex, title })[0]!.title;
    const title = 'Drug policy: Trajectories in Portugal and Uruguay';
    expect(titled(`${title}Trajectories in Portugal and Uruguay`)).toBe(title);
    expect(titled(title)).toBe(title);
  });
  test('an abstract that OpenAlex gives as a list of places', () => {
    const [work] = fromOpenAlex(inOpenAlex);
    expect(work).toMatchObject({ id: 'openalex:W1', format: 'tesis', abstract: 'La salud mental' });
  });
  test('a work of ResearchGate: with its DOI when it has one, and only when its own text names the country', () => {
    const record = {
      id: '42',
      title: 'Anxiety of nurses in the hospitals of Montevideo',
      url: 'https://www.researchgate.net/publication/42_Anxiety',
      type: 'ARTICLE',
      date: '2021-03-01',
      abstract: null,
      doi: null,
      journal: null,
      authors: [{ name: 'Ana Prueba' }, { name: null }],
    };
    expect(fromResearchGate(record)).toEqual([
      found({
        id: 'researchgate:42',
        title: record.title,
        year: 2021,
        where: '',
        url: record.url,
        lang: 'en',
        abstract: '',
        doi: undefined,
        researchgate: { id: '42' },
      }),
    ]);
    expect(fromResearchGate({ ...record, hasFullText: true })[0]!.researchgate).toEqual({ id: '42', file: true });
    expect(fromResearchGate({ ...record, doi: '10.1234/ABC.5' })[0]).toMatchObject({
      doi: '10.1234/abc.5',
      url: 'https://doi.org/10.1234/abc.5',
    });
    expect(fromResearchGate({ ...record, title: 'Anxiety of nurses in the hospitals of Lima' })).toEqual([]);
    expect(fromResearchGate({ ...record, type: 'POSTER' })[0]!.format).toBe('poster');
    const [english, spanish] = ['Profile of the people discharged from Vilardebó', 'Perfil de egreso de usuarios del Hospital Vilardebó'];
    expect(fromResearchGate({ ...record, title: `${english} / ${spanish}` })[0]!.title).toBe(spanish);
    expect(fromResearchGate({ ...record, title: `${english} (${spanish})` })[0]).toMatchObject({
      title: 'Perfil de egreso de usuarios del Hospital Vilardebó',
      lang: 'es',
    });
    const thesis = { ...record, type: 'THESIS', abstract: 'Trabajo presentado para la Licenciatura en Psicología.' };
    expect(fromResearchGate(thesis)).toEqual([]);
    expect(fromResearchGate({ ...thesis, abstract: 'Tesis de doctorado.' })).toHaveLength(1);
    for (const rest of [{ type: 'DATASET' }, { date: null }, { title: null }]) expect(fromResearchGate({ ...record, ...rest })).toEqual([]);
  });
  test('a title with something pasted after it is the same work, and another part of a series is not', () => {
    const title = 'Cocaína adulterada con levamisol en Montevideo: reporte de tres casos';
    const pasted = found({ id: 'researchgate:5', title: `${title} Key words: cocaine, neutropenia, vasculitis, hospital` });
    expect(merge([found({ title }), pasted])).toMatchObject([{ id: 'UY_1', also: ['researchgate:5'] }]);
    expect(
      merge([
        found({ title: 'Salud mental en Rocha' }),
        found({ id: 'researchgate:6', title: 'Salud mental en Rocha y en otros departamentos del interior del país' }),
      ]),
    ).toHaveLength(2);
  });
  test('what an author wrote as the journal fills a gap and does not replace the name another catalog gave', () => {
    const pasted = found({ id: 'researchgate:5', where: 'Una facultad' });
    expect(merge([found(), found({ id: 'openalex:W1', where: 'Fronteras' }), pasted])).toMatchObject([{ where: 'Fronteras' }]);
    expect(merge([found(), pasted])).toMatchObject([{ where: 'Una facultad' }]);
  });
  test('a day without ResearchGate its works stay as they were', () => {
    const listed: Work = {
      ...WORKS[0]!,
      id: 'researchgate:7',
      title: 'Perfil de egreso de usuarios en sala',
      lang: undefined,
      about: 'Estudia cuánto duran las internaciones.',
      url: 'https://doi.org/10.13140/rg.2.2.1',
      themes: ['servicios'],
    };
    const state = refresh({ works: [listed], discarded: [] }, candidatesOf([standIn(listed)]));
    expect(state.pending).toEqual([]);
    expect([...state.works.values()]).toEqual([listed]);
    // The same work, that another catalog has by now.
    const here = found({ id: 'openalex:W7', title: 'Otro nombre', doi: '10.13140/rg.2.2.1', year: listed.year });
    expect(candidatesOf([standIn(listed), here])).toHaveLength(1);
  });
  test('the page a work has in ResearchGate: the one with its DOI, or its title and an author; with its document if it can be', () => {
    const work: Work = { ...WORKS[0]!, title: 'Salud mental en liceos de Rocha', authors: ['Ana Prueba'], url: 'https://hdl.handle.net/1' };
    const record = {
      id: '5',
      url: '',
      type: 'ARTICLE',
      date: '2020',
      title: 'Salud Mental en liceos de Rocha.',
      authors: [{ name: 'A. Prueba' }],
    };
    expect(pageThere(work, [record])).toEqual({ id: '5' });
    expect(pageThere(work, [record, { ...record, id: '6', hasFullText: true }])).toEqual({ id: '6', file: true });
    expect(pageThere(work, [{ ...record, authors: [{ name: 'Beto Ejemplo' }] }])).toBeUndefined();
    expect(pageThere(work, [{ ...record, title: 'Salud mental en liceos' }])).toBeUndefined();
    const other = { ...record, title: 'Mental health in schools', doi: '10.1234/abc.5' };
    expect(pageThere({ ...work, url: 'https://doi.org/10.1234/ABC.5' }, [other])).toEqual({ id: '5' });
  });
  test('the page of a work waits when its text did not arrive, and is given up only when there is none', async () => {
    const abstract = 'Se entrevistó a personas de tres departamentos. '.repeat(8);
    const old = found({ id: 'spu:2005-uno', abstract: '', url: 'https://www.spu.org.uy/uno.pdf' });
    const answering = (answer: () => Promise<Response>) => vi.stubGlobal('fetch', vi.fn(answer));
    expect(await writtenFrom({ methods: [] }, found({ abstract, url: 'https://doi.org/10.1/a' }))).toEqual({ text: abstract });
    // Colibrí has its file, and here nobody has the key to ask for it.
    expect(await writtenFrom({ methods: [] }, found({ abstract }))).toEqual({ text: abstract, isLate: true });
    // Its document is open and did not answer: the page does not wait, and the next reading asks again.
    answering(() => Promise.reject(new Error('timeout')));
    const late = found({ abstract, copies: ['https://tarde.example/a.pdf'] });
    expect(await writtenFrom({ methods: [] }, late)).toEqual({ text: abstract, isLate: true });
    // Our own words are not the ones of its authors, however long.
    const theirs = standIn({ ...WORKS[0]!, id: 'researchgate:7', about: abstract });
    expect(await writtenFrom({ methods: [] }, theirs)).toBeUndefined();
    // Its document is theirs, and a case is not told from it.
    const folder = mkdtempSync(join(tmpdir(), 'trama-'));
    writeFileSync(join(folder, `${markOf('researchgate:7')}.json`), JSON.stringify({ text: 'El documento.' }));
    vi.stubEnv('TRAMA_TEXTS', folder);
    expect(await writtenFrom({ methods: [] }, theirs)).toEqual({ text: 'El documento.', isWhole: true });
    expect(await writtenFrom({ methods: ['caso'] }, theirs)).toBeUndefined();
    vi.unstubAllEnvs();
    rmSync(folder, { recursive: true });
    answering(() => Promise.reject(new Error('timeout')));
    expect(await writtenFrom({ methods: [] }, old)).toBeUndefined();
    answering(() => Promise.resolve(new Response('', { status: 503 })));
    expect(await writtenFrom({ methods: [] }, old)).toBeUndefined();
    answering(() => Promise.resolve(new Response('', { status: 404 })));
    expect(await writtenFrom({ methods: [] }, old)).toEqual({ text: '' });
    // Sorted by how its file begins: a case is not told from there, and the rest is read from the file again.
    const fromFile = { ...old, abstract, isFromFile: true as const };
    expect(await writtenFrom({ methods: ['caso'] }, fromFile)).toEqual({ text: '' });
    answering(() => Promise.reject(new Error('timeout')));
    expect(await writtenFrom({ methods: [] }, fromFile)).toBeUndefined();
    // The abstract that another catalog gives takes the place of ours, and never the other way round.
    const here = found({ id: 'openalex:W7', title: theirs.title, year: theirs.year, authors: theirs.authors, abstract: 'Breve.' });
    const [joined] = merge([theirs, here]);
    expect(joined).toMatchObject({ abstract: 'Breve.' });
    expect(joined!.isStandIn).toBeUndefined();
  });
  test('ResearchGate cut short is as if it had not answered: its works stay as they were', () => {
    const listed = [{ ...WORKS[0]!, id: 'researchgate:7' }];
    const reading = (count: number) => ({
      works: Array.from({ length: count }, (_, id) => found({ id: `researchgate:${id}` })),
      unanswered: 1,
    });
    expect(orAsBefore(reading(80), listed, 100)).toMatchObject({
      works: [{ id: 'researchgate:7', isStandIn: true }],
      silent: expect.stringMatching(/80 .* 100/),
    });
    expect(orAsBefore(reading(95), listed, 100)).toMatchObject({ silent: '', unanswered: 1 });
    expect(orAsBefore(reading(1), listed).silent).toBe('');
  });
  test('a search is read to its end, and not for ever when the same page comes again', async () => {
    const read = (...cursors: (number | null)[]) => {
      const asked: (string | undefined)[] = [];
      return everyPage(async (after) => {
        asked.push(after);
        const at = Math.min(asked.length, cursors.length) - 1;
        return { items: [`${asked.length}`], endCursor: cursors[at], hasNextPage: at < cursors.length - 1 || cursors.length === 1 };
      }).then((items) => ({ items, asked }));
    };
    expect(await read(100, 200, 300)).toEqual({ items: ['1', '2', '3'], asked: [undefined, '100', '200'] });
    // On 2026-12-29 its API stopped understanding `offset`, and gave the first page every time.
    expect((await read(100)).asked).toEqual([undefined, '100']);
    expect((await read(null)).asked).toEqual([undefined]);
  });
  test('waits what a 429 says, tries once more after another failure, and stops when it is the service', async () => {
    const answers = (...list: (HttpError | string)[]) => {
      const waits: number[] = [];
      let asked = 0;
      const get = async () => {
        const answer = list[Math.min(asked++, list.length - 1)]!;
        if (answer instanceof HttpError) throw answer;
        return answer;
      };
      const ask = politely(get, async (ms) => waits.push(ms));
      return { ask, waits, asked: () => asked };
    };
    const limited = answers(new HttpError(429, 17), new HttpError(429), 'sí');
    expect(await limited.ask('/')).toBe('sí');
    expect(limited.waits).toEqual([17_000, 60_000]);
    const down = answers(new HttpError(502));
    await expect(down.ask('/')).rejects.toThrow('HTTP 502');
    expect(down.waits).toEqual([3000]);
    // One request that fails is not the service; five in a row are, and nothing else is asked.
    await expect(down.ask('/')).rejects.toBeInstanceOf(HttpError);
    for (let index = 0; index < 2; index++) await expect(down.ask('/')).rejects.toBeInstanceOf(HttpError);
    await expect(down.ask('/')).rejects.toBeInstanceOf(GaveUp);
    expect(down.asked()).toBe(10);
    await expect(down.ask('/otra')).rejects.toBeInstanceOf(GaveUp);
    expect(down.asked()).toBe(10);
    const refused = answers(new HttpError(403));
    await expect(refused.ask('/')).rejects.toBeInstanceOf(GaveUp);
    expect(refused.waits).toEqual([]);
    const wall = () => new HttpError(403, undefined, 'edge_challenge');
    const stopped = answers(wall(), 'sí');
    expect(await stopped.ask('/')).toBe('sí');
    expect(stopped.waits).toEqual([60_000]);
    await expect(answers(wall(), wall(), wall(), wall()).ask('/')).rejects.toBeInstanceOf(GaveUp);
    const both = answers(new HttpError(429, 5), new HttpError(502), 'sí');
    expect(await both.ask('/')).toBe('sí');
    expect(both.waits).toEqual([5000, 3000]);
    const spent = answers(new HttpError(429, 40_000));
    await expect(spent.ask('/')).rejects.toThrow('HTTP 429');
    expect(spent.waits).toEqual([]);
    const missing = answers(new HttpError(404), 'sí');
    await expect(missing.ask('/')).rejects.toThrow('HTTP 404');
    expect(await missing.ask('/otra')).toBe('sí');
  });
  test('while one waits for a limit nobody else asks', async () => {
    let release = () => {};
    const asked: string[] = [];
    const ask = politely(
      async (path) => {
        asked.push(path);
        if (asked.length === 1) throw new HttpError(429, 5);
        return path;
      },
      () => new Promise<void>((resolve) => (release = resolve)),
    );
    const first = ask('/a');
    await Promise.resolve();
    await new Promise((resolve) => setImmediate(resolve));
    const second = ask('/b');
    await new Promise((resolve) => setImmediate(resolve));
    expect(asked).toEqual(['/a']);
    release();
    expect(await Promise.all([first, second])).toEqual(['/a', '/b']);
  });
  test('the language of a title', () => {
    expect(languageOf('Perfil de egreso de usuarios en sala')).toBe('es');
    expect(languageOf('The use of clozapine in Uruguay')).toBe('en');
    expect(languageOf('O sofrimento psíquico dos trabalhadores da saúde')).toBe('pt');
    expect(languageOf('Manual de aplicación, corrección e interpretación')).toBe('es');
    expect(languageOf('Cannabis policy', 'en')).toBe('en');
    expect(languageOf('Primero, no nos aportó un solo centésimo')).toBe('es');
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
  test('an article of the Revista Médica is the one that another catalog has under its page or without its subtitle', () => {
    const article = found({
      id: 'rmu:886',
      title: 'Normas para el uso de las benzodiacepinas en América Latina',
      copies: ['https://rmu/1'],
    });
    const samePage = found({
      id: 'openalex:W1',
      title: 'Uso de benzodiazepinas',
      url: 'https://revista.rmu.org.uy/index.php/rmu/article/view/886',
    });
    expect(merge([article, samePage])).toMatchObject([{ id: 'openalex:W1', copies: ['https://rmu/1'] }]);
    const lost = found({
      id: 'openalex:W1',
      doi: '10.29193/rmu.38.2.1',
      title: 'Uso de benzodiazepinas',
      url: 'https://doi.org/10.29193/rmu.38.2.1',
    });
    expect(merge([{ ...article, doi: lost.doi, url: samePage.url }, lost])).toMatchObject([{ id: 'openalex:W1', url: samePage.url }]);
    const longer = { ...samePage, url: `${samePage.url}1` };
    expect(merge([article, longer])).toHaveLength(2);
    const short = found({ id: 'pubmed:1', title: 'Agresión entre pares (Bullying) en un centro educativo de Montevideo' });
    expect(
      merge([{ ...article, title: `${short.title}: Estudio de las frecuencias de los estudiantes de mayor riesgo` }, short]),
    ).toMatchObject([{ id: 'pubmed:1' }]);
  });
  test('the record of a repository abroad joins what the catalogs had, under the id they gave', () => {
    const abroad = found({ id: 'AR_1', where: 'CONICET' });
    expect(merge([abroad, found({ id: 'openalex:W2', where: 'Una revista' })])).toMatchObject([
      { id: 'openalex:W2', where: 'Una revista' },
    ]);
    expect(merge([abroad, found({ id: 'researchgate:3' })])).toMatchObject([{ id: 'AR_1', also: ['researchgate:3'] }]);
    const journal = found({ id: 'openalex:W2', where: 'Una revista' });
    expect(merge([found({}), journal, abroad])).toMatchObject([{ id: 'UY_1', where: 'Una revista' }]);
    // The repository of an author gave 2020 to an article of 2023.
    expect(merge([found({ id: 'pubmed:1', year: 2023 }), { ...abroad, year: 2020 }])).toMatchObject([{ id: 'pubmed:1', year: 2023 }]);
    expect(merge([found({ year: 2023 }), { ...abroad, year: 2020 }])).toMatchObject([{ id: 'UY_1', year: 2020 }]);
    const dated = [found({ year: 2023 }), found({ id: 'pubmed:1', year: 2023 }), { ...abroad, year: 2020 }];
    expect(merge(dated)).toMatchObject([{ id: 'UY_1', year: 2023 }]);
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
    const before = {
      ...{ repositories: 800, abroad: 300, pubmed: 900, openalex: 2000 },
      ...{ journal: 200, medical: 700, researchgate: 500, candidates: 2700 },
    };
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
    expect(isHarmful('Suicide epidemic: ways of meaning', suicide)).toBe(true);
    expect(isHarmful('Epidemiología del suicidio', suicide)).toBe(false);
    expect(isHarmful('Quemaduras en un centro nacional', found({ title: 'x' }), true)).toBe(true);
    for (const title of [
      'Suicide by gun',
      'Drowning suicide',
      'Suicidio por ahogamiento',
      'Suicidio con armas',
      'Suicidio con agroquímicos',
      'Estudio de suicidios consumados',
      'Intentos fallidos',
      'El desencadenante más frecuente fueron las discusiones',
      'The main triggers were arguments',
      'The triggering factors were arguments',
      'La crisis habría desencadenado más casos',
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
  test('a word that only the page of a work says finds it, when no list shows it', () => {
    const work = WORKS.find(({ digest }) => digest)!;
    const digest = { ...work.digest!, answer: 'Usaron zubralina.' };
    const [told, shown] = [
      { ...work, digest },
      { ...work, title: 'La zubralina' },
    ];
    expect(findWorks({ q: 'zubralina' }, [told])).toEqual([told]);
    expect(findWorks({ q: 'zubralina' }, [told, shown])).toEqual([shown]);
  });
  test('a word is a name when most of the works it finds are signed with it', () => {
    const [signed, other] = [
      { ...WORKS[0]!, authors: ['Mara Quintrel'] },
      { ...WORKS[0]!, authors: ['Eva Zubrán'] },
    ];
    expect(areOfAuthor([signed], 'quintrel')).toBe(true);
    expect(areOfAuthor([signed, other], 'quintrel')).toBe(false);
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

describe('the page of a work', () => {
  const [work] = WORKS;
  test('its address leads to it whatever its words say, and to no other', () => {
    expect(workBySlug(workSlug(work!))).toBe(work);
    expect(workBySlug(`otro-titulo-${markOf(work!.id)}`)).toBe(work);
    expect(workBySlug(markOf('nada'))).toBeUndefined();
    expect(new Set(WORKS.map(workPath)).size).toBe(WORKS.length);
  });
  test('a record that joined another one keeps its old address', () => {
    const listed = { ...work!, id: 'pubmed:1' };
    const source = found({ id: 'UY_9', also: ['pubmed:1'], title: listed.title });
    const [now] = refresh({ works: [listed], discarded: [] }, [source]).works.values();
    expect(now).toMatchObject({ id: 'UY_9', was: ['pubmed:1'] });
    const [later] = refresh({ works: [now!], discarded: [] }, [source]).works.values();
    expect(later!.was).toEqual(['pubmed:1']);
  });
  test('the works beside it share a theme, and are neither itself nor its twin', () => {
    for (const one of WORKS.slice(0, 200)) {
      const beside = relatedTo(one);
      expect(beside.length).toBeLessThanOrEqual(4);
      expect(beside).not.toContain(one);
      for (const other of beside) {
        expect(
          other.themes.some((theme) => one.themes.includes(theme)),
          one.id,
        ).toBe(true);
        expect(other.title).not.toBe(one.title);
      }
    }
  });
});

describe('the pages that a run writes', () => {
  type Page = Pick<Work, 'id' | 'digest' | 'isLate'>;
  const page = (isWhole?: true) => ({ isWhole }) as NonNullable<Work['digest']>;
  const catalog = (): Page[] => [
    ...Array.from({ length: 50 }, (_, index) => ({ id: `late:${index}`, digest: index % 2 ? page() : null, isLate: true as const })),
    { id: 'z:new', digest: undefined },
    { id: 'whole', digest: page(true) },
    { id: 'abstract', digest: page() },
  ];
  const idsOf = (day: string, isReread?: boolean) => toWrite(catalog(), day, isReread).map(({ id }) => id);

  test('first the works without one, and then some that wait for their document, not always the same', () => {
    const today = idsOf('2027-01-05');
    expect(today).toHaveLength(21);
    expect(today[0]).toBe('z:new');
    expect(idsOf('2027-01-05')).toEqual(today);
    expect(idsOf('2027-02-05')).not.toEqual(today);
    expect(today).not.toContain('abstract');
  });
  test('a run that reads again takes every page made from an abstract', () => {
    const all = idsOf('2027-01-05', true);
    expect(all).toHaveLength(52);
    expect(all).not.toContain('whole');
  });
});

test('the document that Colibrí has is offered by its name, also when the work is only known by ResearchGate', () => {
  const file = 'https://www.colibri.udelar.edu.uy/items/1';
  const labelsOf = (rest: Partial<Work>) => placesOf({ ...WORKS[0]!, researchgate: { id: '5' }, ...rest }).map(({ label }) => label);
  expect(labelsOf({ url: 'https://doi.org/10.1/a', file })).toEqual([
    'Leer el trabajo original',
    'Bajarlo de Colibrí',
    'Su ficha en ResearchGate',
  ]);
  expect(labelsOf({ url: 'https://doi.org/10.13140/rg.1', file })).toEqual(['Bajarlo de Colibrí', 'Su ficha en ResearchGate']);
  expect(labelsOf({ url: 'https://doi.org/10.13140/rg.1', file: undefined })).toEqual(['Su ficha en ResearchGate']);
});
test('a work about a method shows its record alone', () => {
  for (const id of NOT_TOLD) expect(WORKS.find((work) => work.id === id)?.digest, id).toBeNull();
});
test('what somebody found wrong at the end of a page is not there', () => {
  for (const [id, parts] of Object.entries(WRONG_SUMS)) {
    const work = WORKS.find((one) => one.id === id);
    expect(work?.digest, id).toBeTruthy();
    for (const part of parts) expect(work!.digest!.sums?.[part], id).toBeUndefined();
    const chart = { title: 'a', measure: 'b', rows: [] };
    expect(Object.keys(rightPartOf(id, { conclusion: 'a', chart })), id).toHaveLength(2 - parts.length);
  }
});
test('a document that tells methods of suicide is not linked, only the page of its journal', () => {
  const works = WORKS.filter(({ id }) => NOT_LINKED.has(id));
  expect(works).toHaveLength(NOT_LINKED.size);
  for (const work of works) {
    expect(work.file, work.id).toBeUndefined();
    expect(work.url, work.id).not.toMatch(/\.pdf\b|\/download\/|\/bitstream/i);
    expect(placesOf(work), work.id).toEqual([{ href: work.url, label: 'Leer el trabajo original' }]);
  }
});
test('no page tells how serious an overdose was, or that it was on purpose', () => {
  const told = WORKS.flatMap(({ id, digest }) =>
    digest
      ? [
          digest.answer,
          digest.did,
          ...digest.found.map(({ text }) => text),
          ...digest.adds.map(({ text }) => text),
          ...digest.limits,
          digest.sums?.conclusion ?? '',
        ]
          .filter(
            (text) =>
              /\b(?:intoxicaci|sobredosis)/i.test(text) && /\b(?:grave|sever|letal|fatal|mortal|intencional|voluntari|suicid)/i.test(text),
          )
          .map((text) => `${id}: ${text}`)
      : [],
  );
  expect(told).toEqual([]);
});
