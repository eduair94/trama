import { afterEach, describe, expect, test, vi } from 'vitest';
import { API, openPapers, type Paper } from '@/pipeline/papers';

afterEach(() => vi.unstubAllGlobals());

type Answers = Record<string, () => Response>;
/** Answers each path of the API by its first words, and keeps what was asked and how long each wait was. */
function open(answers: Answers) {
  const [asked, waits]: [string[], number[]] = [[], []];
  let now = 0;
  let most = 0;
  vi.stubGlobal('fetch', async (input: string) => {
    const path = input.replace(API, '');
    asked.push(path);
    most = Math.max(most, ++now);
    await Promise.resolve();
    now--;
    return Object.entries(answers).find(([start]) => path.startsWith(start))?.[1]() ?? new Response('', { status: 404 });
  });
  // The clock moves only with the waits.
  let time = 0;
  const papers = openPapers(
    'clave',
    async (ms) => {
      waits.push(ms);
      time += ms;
    },
    () => time,
  );
  return { ...papers, asked, waits, most: () => most };
}
const all = async (papers: AsyncGenerator<Paper>) => {
  const list = [];
  for await (const { bytes, file } of papers) list.push([new TextDecoder().decode(bytes), file]);
  return list;
};
const no = (status: number, code: string) => () => Response.json({ ok: false, error: { code } }, { status });
const ITEM = {
  uuid: 'u1',
  title: 'La clínica : una tesis',
  authors: ['Prueba, Ana'],
  date: '2017-05',
  handle: '20.500.12008/9902',
  landingUrl: 'https://colibri.example/u1',
};
const colibri = (rest: Answers = {}): Answers => ({
  '/colibri/search': () => Response.json({ data: { items: [{ ...ITEM, uuid: 'otra', handle: '20.500.12008/99' }, ITEM] } }),
  '/colibri/items/u1': () => Response.json({ data: { ...ITEM, files: [{ id: 'f1' }, { id: 'f2' }] } }),
  '/colibri/files/f1': no(403, 'restricted'),
  '/colibri/files/f2': () => new Response('%PDF-2'),
  ...rest,
});
const thesis = { title: 'La clínica: una tesis', url: 'https://hdl.handle.net/20.500.12008/9902', authors: ['Ana Prueba'], year: 2017 };

describe('the files that come through the API of the owner', () => {
  test('of Colibrí, the record of the address of the work, and its files that are public', async () => {
    const { ofColibri, asked } = open(colibri());
    expect(await all(ofColibri(thesis))).toEqual([['%PDF-2', undefined]]);
    expect(asked[0]).toBe('/colibri/search?q=9902&limit=50');
    expect(asked.slice(1)).toEqual(['/colibri/items/u1', '/colibri/files/f1', '/colibri/files/f2']);
  });
  test('without that address, only the record with its title, its year and an author of it, and readers get its page', async () => {
    const other = { ...thesis, url: 'https://doi.org/10.1/a' };
    const strangers = { ...ITEM, uuid: 'ajena', authors: ['Gómez, Luis'] };
    const both = colibri({ '/colibri/search': () => Response.json({ data: { items: [strangers, ITEM] } }) });
    expect(await all(open(both).ofColibri(other))).toEqual([['%PDF-2', ITEM.landingUrl]]);
    const { ofColibri, asked } = open(colibri());
    expect(await all(ofColibri({ ...other, year: 2009 }))).toEqual([]);
    expect(await all(ofColibri({ ...other, title: 'La clínica' }))).toEqual([]);
    await all(ofColibri({ ...other, title: `${'x'.repeat(195)} cortada` }));
    expect(await all(ofColibri({ ...other, authors: ['Luis Gómez'] }))).toEqual([]);
    expect(asked.every((path) => path.startsWith('/colibri/search'))).toBe(true);
    expect(asked).toContain(`/colibri/search?q=${'x'.repeat(195)}&limit=50`);
  });
  test('asks one thing at a time, sixty a minute at most, and waits what a 429 says', async () => {
    let busy = 1;
    const { ofColibri, most, waits } = open(
      colibri({
        '/colibri/files/f1': () =>
          busy-- > 0 ? new Response('', { status: 429, headers: { 'retry-after': '7' } }) : new Response('%PDF-1'),
      }),
    );
    await Promise.all([all(ofColibri(thesis)), all(ofColibri(thesis))]);
    expect(most()).toBe(1);
    expect(waits.filter((wait) => wait > 1000)).toEqual([7000]);
  });
  test('a place that keeps its files is asked twice for each one, no more after three, and a person is told', async () => {
    const lanes = ['1', '2', '3', '4', '5', '6'];
    const gate = open({ '/publications': no(502, 'edge_challenge') });
    const files = lanes.map((id) => all(gate.ofResearchGate({ ...thesis, researchgate: { id, file: true } })));
    expect((await Promise.allSettled(files)).every(({ status }) => status === 'rejected')).toBe(true);
    expect(gate.asked).toHaveLength(6);
    expect(gate.waits.filter((wait) => wait === 10_000)).toHaveLength(3);
    expect(gate.troubles()).toEqual(['ResearchGate dejó de entregar archivos: HTTP 502 (edge_challenge)']);
    const repository = open({ '/colibri': no(502, 'colibri_unavailable') });
    await Promise.allSettled(lanes.map(() => all(repository.ofColibri(thesis))));
    expect(repository.asked).toHaveLength(6);
    expect(repository.troubles()).toHaveLength(1);
  });
  test('a key that stopped working is not a work without a file', async () => {
    for (const answer of [no(401, 'invalid_key'), no(403, 'device_verification_required')]) {
      const { ofColibri, ofResearchGate } = open({ '/': answer });
      await expect(all(ofColibri(thesis))).rejects.toThrow('Colibrí');
      await expect(all(ofResearchGate({ ...thesis, researchgate: { id: '1', file: true } }))).rejects.toThrow('ResearchGate');
    }
  });
  test('what does not fit in the time of a run waits for the next one', async () => {
    const { ofResearchGate, troubles, asked } = open({ '/publications': () => new Response('%PDF') });
    const files = Array.from({ length: 1000 }, (_, id) => all(ofResearchGate({ ...thesis, researchgate: { id: `${id}`, file: true } })));
    await Promise.allSettled(files);
    expect(asked).toHaveLength(901);
    expect(troubles()).toHaveLength(1);
  });
  test('a work without a file there is no failure', async () => {
    const { ofResearchGate, asked } = open({
      '/publications/1/file': no(404, 'no_fulltext'),
      '/publications/2/file': () => new Response('%PDF'),
    });
    expect(await all(ofResearchGate({ ...thesis, researchgate: { id: '1', file: true } }))).toEqual([]);
    expect(await all(ofResearchGate({ ...thesis, researchgate: { id: '2', file: true } }))).toEqual([['%PDF', undefined]]);
    expect(await all(ofResearchGate({ ...thesis, researchgate: { id: '3' } }))).toEqual([]);
    expect(asked).toHaveLength(2);
  });
});
