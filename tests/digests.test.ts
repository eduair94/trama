import { beforeEach, describe, expect, test, vi } from 'vitest';
import { WORKS, type Digest } from '@/lib/research';
import { ask, NoAnswer } from '@/pipeline/ai';
import { clearer, faultsOfStyle, isAcceptance, sound, tidy, withoutDoubts, type Draft, type Readable } from '@/pipeline/digests';
import { isHarmful } from '@/pipeline/research';

vi.mock('@/pipeline/ai', async (original) => ({ ...(await original<typeof import('@/pipeline/ai')>()), ask: vi.fn() }));

const work: Readable = {
  id: 'UY_1',
  title: 'Salud mental en liceales de Rocha',
  year: 2021,
  text: 'Se encuestó a 400 liceales de Rocha durante 2020. El 66.2% de los liceales refirió dormir mal. Dormir mal se asocia con mayor malestar. Los resultados no permiten hablar de causas.',
  isHarmful: (text) => /ahorc/.test(text),
};
const draft = (over: Partial<Draft> = {}): Draft => ({
  n: 1,
  answer: 'Dormir mal aparece junto con más malestar en liceales de Rocha.',
  did: 'Encuestaron a 400 liceales de Rocha en 2020.',
  found: [
    {
      text: 'La mayoría contó que duerme mal.',
      quote: 'El 66.2% de los liceales refirió dormir mal',
      percent: 66.2,
      of: 'de los liceales contó que duerme mal',
    },
  ],
  adds: [{ kind: 'medir', text: 'Da una medida local del sueño en adolescentes.', audience: ['ensenanza', 'ensenanza', 'equipos'] }],
  limits: ['La encuesta no permite hablar de causas.'],
  ...over,
});
const passed = (over?: Partial<Draft>) => sound(draft(over), work) as Digest;

describe('the page of a work', () => {
  test('keeps what its text supports, each audience once', () => {
    expect(passed()).toMatchObject({
      found: [{ share: { percent: 66.2 } }],
      adds: [{ audience: ['ensenanza', 'equipos'] }],
      limits: ['La encuesta no permite hablar de causas.'],
    });
  });
  test('writes figures as in Uruguay', () =>
    expect(passed({ answer: 'El 66.2 % de los liceales duerme mal.' }).answer).toBe('El 66,2\u00a0% de los liceales duerme mal.'));
  test.each([
    ['a figure that its text does not have', { answer: 'Dormir mal afecta a 7 de cada 9 liceales.' }, /cifras no están/],
    ['a mark of ours that is forbidden', { did: 'Encuestaron a 400 liceales; todos de Rocha.' }, /punto y coma/],
    ['a harmful word', { answer: 'Habla de ahorcamiento en liceales.' }, /suicidio/],
    ['nothing that it adds', { adds: [] }, /aporte/],
  ])('fails with %s, and says why', (_, over, why) => expect(sound(draft(over), work)).toMatch(why));
  test.each([
    'El recuerdo se relaciona con cierta aceptación del suicidio.',
    'El recuerdo de suicidios amplía la forma de "aceptarlos".',
    'La comunidad acepta el suicidio.',
    'En la zona el suicidio es aceptado.',
    'La memoria del lugar lleva a aceptar el acto suicida.',
    'Parte de la comunidad acepta la autoeliminación.',
    'El suicidio está aceptado en la zona.',
  ])('does not tell that somebody accepts suicide: %s', (text) => {
    expect(isAcceptance(text)).toBe(true);
    expect(sound(draft({ answer: text }), work)).toMatch(/acepta el suicidio/);
  });
  test.each([
    'Perdió a su hermano por suicidio y con el tiempo pudo aceptarlo.',
    'Quien está de duelo por un suicidio puede no aceptarlo enseguida.',
    'La vergüenza baja con una mayor aceptación del suicidio de esa persona.',
    'Sentirse una persona aceptada se asoció con menor riesgo de suicidio.',
    'Después de un intento de suicidio, le costó aceptar ayuda.',
    'Un programa aceptable para prevenir el suicidio.',
    'La intervención después de un intento de suicidio fue factible y aceptable.',
    'Los adolescentes aceptaron hablar de suicidio con el equipo.',
  ])('lets through grief, and help that somebody accepts: %s', (text) => expect(isAcceptance(text)).toBe(false));
  test('a document gives more findings than an abstract, and the page knows where it was written from', () => {
    const many = { found: Array.from({ length: 8 }, () => draft().found[0]!) };
    expect(passed(many).found).toHaveLength(4);
    expect(passed(many).isWhole).toBeUndefined();
    const whole = sound(draft(many), { ...work, isWhole: true }) as Digest;
    expect(whole.found).toHaveLength(6);
    expect(whole.isWhole).toBe(true);
  });
  test('a finding needs the very words of its authors', () => {
    const [finding] = draft().found;
    expect(passed({ found: [{ ...finding!, quote: 'Casi todos los liceales duermen mal siempre' }] }).found).toEqual([]);
    expect(passed({ found: [{ ...finding!, quote: 'dormir mal' }] }).found).toEqual([]);
  });
  test('a share needs its figure inside the words that prove it', () => {
    const [finding] = draft().found;
    const [other] = passed({ found: [{ ...finding!, quote: 'Dormir mal se asocia con mayor malestar' }] }).found;
    expect(other).toBeDefined();
    expect(other!.share).toBeUndefined();
  });
});

describe('the second reading', () => {
  const digest = passed();
  test('takes out only the sentence it doubts', () => {
    expect(withoutDoubts(digest, 1, new Set(['1.f1', '2.a1']))).toMatchObject({ found: [], adds: digest.adds });
    expect(withoutDoubts(digest, 1, new Set(['1.l1']))!.limits).toEqual([]);
  });
  test('leaves nothing without its answer, what they did or what it adds', () => {
    for (const code of ['1.r', '1.h', '1.a1']) expect(withoutDoubts(digest, 1, new Set([code])), code).toBeUndefined();
  });
});

describe('a reader who has only the page', () => {
  const digest = passed();
  /** What the reader, the editor and the second reading answer. */
  const answers = (doubts: object[], sentences: object[], checked: object[] = []) => {
    const said: Record<string, object> = { 'digest-clear': { doubts }, 'digest-edit': { sentences }, 'digest-check': { doubts: checked } };
    vi.mocked(ask).mockImplementation(async (purpose) => said[purpose] as never);
  };
  const next = async () => (await clearer([{ work, digest }])).done.get(work.id);
  beforeEach(() => {
    vi.mocked(ask).mockReset();
  });

  test('asks for nothing when everything is understood', async () => {
    answers([], []);
    expect(await next()).toBeUndefined();
    expect(vi.mocked(ask).mock.calls.map(([purpose]) => purpose)).toEqual(['digest-clear']);
  });
  test('only the sentence that is not understood changes, and its quote stays', async () => {
    answers([{ n: '1.f1', why: '¿qué es mal?' }], [{ n: '1.f1', text: 'La mayoría contó que duerme mal. No dijo cuántas horas.' }]);
    expect(await next()).toEqual({
      ...digest,
      found: [{ ...digest.found[0], text: 'La mayoría contó que duerme mal. No dijo cuántas horas.' }],
    });
  });
  test('an editor that copies the quote or the share at the end of a sentence does not leave them there', async () => {
    const { text, quote } = digest.found[0]!;
    answers([{ n: '1.f1', why: '¿?' }], [{ n: '1.f1', text: `La mayoría contó que duerme mal. (66,2 % de los liceales) «${quote}»` }]);
    expect((await next())!.found[0]!.text).toBe('La mayoría contó que duerme mal.');
    expect(tidy(digest).found[0]!.text).toBe(text);
  });
  test('a page that nobody answered for is told apart, for the next run', async () => {
    vi.mocked(ask).mockRejectedValue(new NoAnswer('tope'));
    expect([...(await clearer([{ work, digest }])).unread]).toEqual([work.id]);
    answers([{ n: '1.h', why: '¿?' }], []);
    expect((await clearer([{ work, digest }])).unread.size).toBe(0);
  });
  test('a sentence that fails stays as it was, and the others change', async () => {
    const good = 'Preguntaron a 400 liceales de Rocha en 2020.';
    answers(
      [{ n: '1.r', why: '¿?' }],
      [
        { n: '1.h', text: good },
        { n: '1.r', text: 'Dormir mal aparece en 9 de cada 13 liceales.' },
        { n: '1.a1', text: 'Prueba que dormir mejor cura el malestar.' },
      ],
      [{ n: '1.a1', why: 'promete' }],
    );
    expect(await next()).toEqual({ ...digest, did: good });
  });
  test.each([
    ['only that there is no answer', 'Encuestaron a 400 liceales en 2020. El resumen no precisa cómo.'],
    ['the same in other words', 'Encuestaron a 400 liceales en 2020. El trabajo no lo dice.'],
    ['an index of statistics', 'Encuestaron a 400 liceales en 2020 y el modelo ajustó bien (CFI).'],
    ['the name of who worked there', 'Encuestaron a 400 liceales en 2020, con la docente Ana Pérez.'],
    [
      'a long quote after having said it',
      'Encuestaron a 400 liceales. «Se encuestó a 400 estudiantes de liceos públicos durante el año 2020.»',
    ],
  ])('a sentence does not come in when it brings %s', async (_, text) => {
    answers([{ n: '1.h', why: '¿?' }], [{ n: '1.h', text }]);
    expect(await next()).toBeUndefined();
  });
  test('a sentence of more than 25 words has to be cut, and so does an empty verb', () => {
    expect(faultsOfStyle(Array.from({ length: 26 }, () => 'palabra').join(' ') + '.')).toHaveLength(1);
    expect(faultsOfStyle(Array.from({ length: 25 }, () => 'palabra').join(' ') + '. Otra frase.')).toEqual([]);
    expect(faultsOfStyle('El equipo realizó una medición en 2020.')[0]).toMatch(/realizó una medición/);
  });
});

describe('the pages of the catalog', () => {
  const written = WORKS.flatMap((one) => (one.digest ? [{ one, digest: one.digest }] : []));
  const sentences = ({ answer, did, found, adds, limits }: Digest) => [
    answer,
    did,
    ...found.flatMap(({ text, share }) => [text, share?.of ?? '']),
    ...adds.map(({ text }) => text),
    ...limits,
  ];
  test('most works have one', () => expect(written.length / WORKS.length).toBeGreaterThan(0.8));
  test('each one adds something, once of each kind', () => {
    for (const { one, digest } of written) {
      const kinds = digest.adds.map(({ kind }) => kind);
      expect(kinds.length, one.id).toBeGreaterThan(0);
      expect(new Set(kinds).size, one.id).toBe(kinds.length);
      for (const { share } of digest.found) if (share) expect(share.percent, one.id).toBeLessThanOrEqual(100);
    }
  });
  test('none has a mark that we do not write', () => {
    expect(written.filter(({ digest }) => /[—–!¡;]/.test(sentences(digest).join(' '))).map(({ one }) => one.id)).toEqual([]);
  });
  test('none tells that somebody accepts suicide', () => {
    const says = written.flatMap(({ one, digest }) =>
      [...sentences(digest), ...digest.found.map(({ quote }) => quote)].filter((text) => isAcceptance(text, one.title)),
    );
    expect(says).toEqual([]);
  });
  test('none about suicide says what must not be said, not even in a quote', () => {
    const readable = { title: '', abstract: '', keywords: [] } as unknown as Parameters<typeof isHarmful>[1];
    const says = (one: (typeof WORKS)[number], digest: Digest) =>
      [...sentences(digest), ...digest.found.map(({ quote }) => quote)].filter((text) =>
        isHarmful(text, { ...readable, title: one.title }, one.themes.includes('suicidio')),
      );
    expect(written.flatMap(({ one, digest }) => says(one, digest))).toEqual([]);
  });
});
