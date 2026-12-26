import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { PROCESSES } from '@/content/processes';
import { today } from '@/lib/dates';
import { get, run } from '@/lib/db';
import { saveItem } from '@/pipeline/collect';
import { uncorrected } from '@/lib/stories';
import { factsFor, write } from '@/pipeline/write';

const BAN = 'La ley eliminó la prohibición de internar.';
const RESTORED = 'La ley eliminó la prohibición de internar y Diputados votó restituirla.';
const body = `El presupuesto eliminó la prohibición de internar en esos hospitales. Diputados votó restituirla días después. ${'El plan sigue. '.repeat(20)}`;

const corrections = vi.hoisted(() => [] as { day: string; page: string; title: string; detail: string; rewrite?: string }[]);
vi.mock('@/content/corrections', () => ({ CORRECTIONS: corrections }));

const questions: string[] = [];
/** What the writer does once it is told what is missing. */
let corrects = true;
/** Whether the judge finds a title that does not match the verified facts. */
let wrongTitle = false;
/** The answers already given: the same question on the same turn gets the same one, as in the real store. */
const stored = new Map<string, unknown>();
/** Stands for the model: a writer that leaves the change out the first time, and a judge that notices. */
vi.mock('@/pipeline/ai', async (original) => ({
  ...(await original<typeof import('@/pipeline/ai')>()),
  ask: async (purpose: string, _tier: string, _schema: unknown, _system: string, prompt: string, _pictures?: unknown, turn?: string) => {
    if (purpose === 'twins') return { groups: [] };
    const key = JSON.stringify([purpose, prompt, turn]);
    if (!stored.has(key)) stored.set(key, answer(purpose, prompt));
    return stored.get(key);
  },
}));
function answer(purpose: string, prompt: string) {
  if (purpose === 'judge') {
    const outdated = prompt.includes(RESTORED) ? [] : ['claims: falta que se votó restituirla'];
    const contradicts = wrongTitle ? ['título: la prohibición es para los asilos'] : [];
    return { unsupported: [], outdated, contradicts, harms: [], sensitive: [], treatment: null };
  }
  questions.push(prompt);
  const text = corrects && prompt.includes('falta que se votó restituirla') ? RESTORED : BAN;
  const quote = 'Diputados votó restituirla días después';
  return {
    title: 'La internación en hospitales',
    summary: text,
    plain: [text],
    pro: [text],
    unknowns: [],
    disagreement: '',
    claims: [
      { text, quote, source: 1 },
      { text, quote: 'El presupuesto eliminó la prohibición de internar', source: 1 },
    ],
  };
}

const note = () => get<{ status: string; summary: string; hold_reason: string }>('SELECT status, summary, hold_reason FROM stories')!;
function addStory(status = 'draft', updated = '2026-12-20T22:00:00.000Z') {
  run(
    `INSERT INTO stories (id, slug, title, summary, topic, weight, happened_on, created_at, updated_at, status, written_from)
     VALUES (1, 'la-nota', 'La nota', 'Versión publicada', 'normas', 1, ?, ?, ?, ?, ?)`,
    today(),
    updated,
    updated,
    status,
    status === 'published' ? 1 : 0,
  );
  saveItem('msp', { url: 'https://a.uy/1', title: 'Fuente', excerpt: '', body, published: `${today()}T12:00:00.000Z` });
  run("UPDATE items SET story_id = 1, state = 'used'");
}

afterEach(() => vi.useRealTimers());
beforeEach(() => {
  stored.clear();
  questions.length = 0;
  corrections.length = 0;
  corrects = true;
  wrongTitle = false;
  for (const table of ['claims', 'stories_fts', 'items', 'stories']) run(`DELETE FROM ${table}`);
});

test('a fact that later changed goes back to the writer, who tells both things', async () => {
  addStory();
  await write();
  expect(questions).toHaveLength(2);
  expect(questions[1]).toContain('Cambió después y no lo dice: claims: falta que se votó restituirla');
  expect(note()).toMatchObject({ status: 'published', summary: RESTORED });
});
test('a story that still leaves the change out is not published', async () => {
  corrects = false;
  addStory();
  await write();
  expect(note().status).toBe('held');
  expect(note().hold_reason).toContain('Cambió después y no lo dice');
});

const correction = { day: '2026-12-25', page: '/noticias/la-nota', title: 'La nota', detail: 'Son 48 los asilos que siguen.' };
const rewrite = '2026-12-21T00:00:00.000Z';
test('a correction has its story written again, once, by a writer who knows what was wrong', async () => {
  addStory('published');
  await write();
  expect(questions).toHaveLength(0);
  corrections.push({ ...correction, rewrite });
  await write();
  expect(questions[0]).toContain('HECHOS VERIFICADOS\n- Corrección: Son 48 los asilos que siguen.');
  expect(note().summary).toBe(RESTORED);
  questions.length = 0;
  corrections.push(correction);
  await write();
  expect(questions).toHaveLength(0);
});
test('only the corrected story is written again, and only while it is public', async () => {
  corrections.push({ ...correction, page: '/noticias/otra', rewrite });
  addStory('published');
  await write();
  corrections.push({ ...correction, rewrite });
  run("UPDATE stories SET status = 'hidden'");
  await write();
  expect(questions).toHaveLength(0);
  expect(get('SELECT written_from FROM stories')).toEqual({ written_from: 1 });
});
test('a correction that does not pass the checks keeps the old text, and is told', async () => {
  corrects = false;
  corrections.push({ ...correction, rewrite });
  addStory('published');
  const hoursLater = (hours: number) => uncorrected(new Date(Date.parse(rewrite) + hours * 3_600_000));
  expect(await write()).toEqual([expect.stringContaining('no pasó el control')]);
  expect(note()).toMatchObject({ status: 'published', summary: 'Versión publicada' });
  expect([hoursLater(1), hoursLater(3)]).toEqual([0, 1]);
  corrects = true;
  await write();
  expect(hoursLater(3)).toBe(1);
  vi.setSystemTime(Date.now() + 24 * 3_600_000);
  await write();
  expect(hoursLater(3)).toBe(0);
});
test('a correction waits for its moment, so its story is not written twice', async () => {
  corrections.push({ ...correction, rewrite: new Date(Date.now() + 3_600_000).toISOString() });
  addStory('published');
  await write();
  expect(questions).toHaveLength(0);
});

test('the writer gets what was verified on the commitment a story follows, and not what is only promised', async () => {
  const { milestones } = PROCESSES.find((process) => process.slug === 'vilardebo')!;
  const facts = factsFor({ slug: 'la-nota', process: 'vilardebo' });
  expect(facts).toHaveLength(milestones.filter((milestone) => milestone.kind === 'fact').length);
  expect(facts.join()).toContain('asilos existentes');
  expect(factsFor({ slug: 'la-nota', process: null })).toEqual([]);
  addStory();
  run("UPDATE stories SET process = 'vilardebo'");
  await write();
  expect(questions[0]).toContain(`HECHOS VERIFICADOS\n- ${facts[0]}`);
});
test('a story that tells a verified fact in another way is not published', async () => {
  wrongTitle = true;
  addStory();
  await write();
  expect(questions[1]).toContain('No coincide con los hechos verificados: título');
  expect(note().status).toBe('held');
});
