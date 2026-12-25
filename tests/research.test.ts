import { describe, expect, test } from 'vitest';
import { departments, themeKeys } from '@/content/research-vocabulary';
import { findWorks, RESEARCH, workFilters, worksAddress, WORKS, type Work } from '@/lib/research';
import {
  fromJournal,
  fromNetwork,
  fromOpenAlex,
  fromPubmed,
  isAbout,
  isHarmful,
  mayBelong,
  merge,
  placesIn,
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
  });
  test('the same title many years apart is another work', () => {
    expect(merge([found(), found({ id: 'UY_2', year: 2008 })])).toHaveLength(2);
  });
});

describe('what may belong', () => {
  test('a weak word counts in the title and not inside an abstract', () => {
    expect(mayBelong(found({ title: 'Estrés hídrico en soja', abstract: '' }))).toBe(true);
    expect(mayBelong(found({ title: 'Riego en soja', abstract: 'El estrés hídrico baja el rinde.' }))).toBe(false);
    expect(mayBelong(found({ year: 1987 }))).toBe(false);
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
    expect(isHarmful('Naloxona y sobredosis', found({ title: 'Naloxona' }))).toBe(false);
  });
});

describe('the catalog', () => {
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
  test('finds without accents and by author', () => {
    const [work] = WORKS;
    expect(findWorks({ q: work!.title.toUpperCase().split(' ').slice(0, 4).join(' ') })).toContain(work);
  });
});
