import { beforeEach, describe, expect, test, vi } from 'vitest';
import { WORKS, type Digest } from '@/lib/research';
import { ask, NoAnswer } from '@/pipeline/ai';
import { faultsOfStyle, type Readable } from '@/pipeline/digests';
import { faultOfConclusion, repeats, soundChart, sumsOf, type Drawing } from '@/pipeline/sums';

vi.mock('@/pipeline/ai', async (original) => ({ ...(await original<typeof import('@/pipeline/ai')>()), ask: vi.fn() }));

const text =
  'Lugar de egreso: domicilio o referente 46 personas (73 %), refugio 7 personas (11 %), comunidad terapéutica 6 personas (9,5 %) y dispositivo habitacional 4 personas (6,3 %).';
const work: Readable = { id: 'a', title: 'Perfil de egreso', year: 2023, text, isWhole: true, isHarmful: (said) => /soga/.test(said) };
const digest: Digest = {
  answer: 'La internación duró distinto según adónde fue cada persona al salir.',
  did: 'Miraron 63 egresos de una sala.',
  found: [
    { text: 'Volvieron a su casa 46 personas.', quote: 'domicilio o referente 46 personas' },
    { text: 'Fueron a un refugio 7 personas.', quote: 'refugio 7 personas' },
  ],
  adds: [],
  limits: ['Es una sola sala.'],
};
const drawing: Drawing = {
  title: 'La mayoría volvió a su casa',
  measure: 'Personas según adónde fueron al salir',
  percent: false,
  rows: [
    { label: 'Casa o referente', value: 46, quote: 'domicilio o referente 46 personas' },
    { label: 'Refugio', value: 7, quote: 'refugio 7 personas' },
    { label: 'Comunidad terapéutica', value: 6, quote: 'comunidad terapéutica 6 personas' },
  ],
};
const bar = (changes: Partial<Drawing['rows'][number]>) => ({
  ...drawing,
  rows: [{ ...drawing.rows[0]!, ...changes }, ...drawing.rows.slice(1)],
});

describe('the chart of a work', () => {
  test('keeps its figures without the quotes, which only prove them', () => {
    expect(soundChart(drawing, work)).toEqual({
      title: drawing.title,
      measure: drawing.measure,
      rows: drawing.rows.map(({ label, value }) => ({ label, value })),
    });
  });
  test.each([
    ['a figure that its quote does not have', bar({ value: 45 })],
    ['a quote that is not in the text', bar({ quote: 'volvieron a casa 46 personas' })],
    ['two bars with one name', bar({ label: 'refugio' })],
    ['less than three bars', { ...drawing, rows: drawing.rows.slice(1) }],
    ['bars that are all the same', { ...drawing, rows: drawing.rows.map((row) => ({ ...row, value: 7, quote: 'refugio 7 personas' })) }],
    ['a name that must not be said', bar({ label: 'Con una soga' })],
    ['a figure in its title that nobody gave', { ...drawing, title: 'El 81 % volvió a su casa' }],
    ['more than all of them', { ...bar({ value: 146 }), percent: true }],
  ])('does not come out with %s', (_, wrong) => {
    expect(soundChart(wrong, work)).toEqual(expect.any(String));
  });
});

describe('the conclusion of a work', () => {
  const page = { work, digest };
  test('brings no figure that the page does not have, and does not say its beginning again', () => {
    expect(faultOfConclusion('El destino al salir podría pesar en los días de internación. Vale para una sola sala.', page)).toBe('');
    // It is in the document, but whoever reads the page has not seen it.
    expect(faultOfConclusion('El 9,5 % fue a una comunidad terapéutica.', page)).toContain('9.5');
    expect(faultOfConclusion(digest.answer, page)).toBe('repite el comienzo');
  });
  test('does not say how serious an overdose is, although nobody names suicide', () => {
    expect(faultOfConclusion('Las intoxicaciones de esa sala casi nunca fueron graves en esos meses.', page)).toContain('intoxicación');
  });
});

describe('the job that closes the pages', () => {
  beforeEach(() => {
    vi.mocked(ask).mockReset();
  });
  const conclusion = 'El destino al salir podría pesar en los días de internación. Vale para una sola sala.';
  const held = { verdict: 'bien', why: '', conclusion: '' };
  const answers = (doubted: string[] = [], comparison = held) =>
    vi.mocked(ask).mockImplementation(async (purpose) => {
      if (purpose === 'sums-conclude') return { works: [{ n: 1, conclusion }] } as never;
      if (purpose === 'sums-conclude-compare') return comparison as never;
      if (purpose === 'sums-draw') return { charts: [{ n: 1, ...drawing }] } as never;
      return { doubts: doubted.includes(purpose) ? [{ n: 1, why: 'no' }] : [] } as never;
    });
  test('writes both, and leaves out the one that the second reading doubts', async () => {
    answers();
    expect((await sumsOf([{ work, digest }])).get('a')).toEqual({ conclusion, chart: expect.objectContaining({ title: drawing.title }) });
    answers(['sums-draw-check']);
    expect((await sumsOf([{ work, digest }])).get('a')).toEqual({ conclusion });
  });
  test('compares the conclusion with the document, which can correct it or take it out', async () => {
    const closed = async (comparison: typeof held, one = work) => {
      answers([], comparison);
      return (await sumsOf([{ work: one, digest }])).get('a')!.conclusion;
    };
    const better = 'El destino al salir podría pesar en los días de internación. Un 9,5\u00a0% fue a una comunidad terapéutica.';
    expect(await closed({ verdict: 'corregir', why: 'falta', conclusion: better })).toBe(better);
    expect(await closed({ verdict: 'sacar', why: 'no se sostiene', conclusion: '' })).toBeUndefined();
    // What was wrong does not come back because its correction does not pass either.
    expect(await closed({ verdict: 'corregir', why: 'falta', conclusion: 'Un 81 % volvió a su casa.' })).toBeUndefined();
    // An abstract is already what its page was written from.
    expect(await closed({ verdict: 'sacar', why: '', conclusion: '' }, { ...work, isWhole: undefined })).toBe(conclusion);
  });
  test('a page whose conclusion could not be compared waits', async () => {
    answers();
    const answer = vi.mocked(ask).getMockImplementation()!;
    vi.mocked(ask).mockImplementation(async (...args) =>
      args[0] === 'sums-conclude-compare' ? Promise.reject(new NoAnswer('tope')) : answer(...args),
    );
    expect((await sumsOf([{ work, digest }])).size).toBe(0);
  });
  test('a page that nobody answered for waits, and one without results is closed with nothing', async () => {
    vi.mocked(ask).mockImplementation(async () => Promise.reject(new NoAnswer('tope')));
    expect((await sumsOf([{ work, digest }])).size).toBe(0);
    expect((await sumsOf([{ work, digest: { ...digest, found: [] } }])).get('a')).toEqual({});
  });
});

describe('what the catalog holds', () => {
  const closed = WORKS.filter(({ digest: one }) => one?.sums);
  test('conclusions are written as we write, and charts can be compared', () => {
    for (const { id, digest: one } of closed) {
      const { conclusion, chart } = one!.sums!;
      if (conclusion) {
        expect(faultsOfStyle(conclusion), id).toEqual([]);
        expect(repeats(conclusion, one!.answer), id).toBe(false);
      }
      if (chart) {
        expect(chart.rows.length, id).toBeGreaterThan(2);
        expect(new Set(chart.rows.map(({ label }) => label)).size, id).toBe(chart.rows.length);
        if (chart.percent) expect(Math.max(...chart.rows.map(({ value }) => value)), id).toBeLessThanOrEqual(100);
      }
    }
  });
});
