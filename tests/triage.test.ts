import { beforeEach, expect, test, vi } from 'vitest';
import { all, get, run } from '@/lib/db';
import { saveItem } from '@/pipeline/collect';
import { triage } from '@/pipeline/triage';

const prompts: string[] = [];
let kept = '';
/** Stands for the model: it keeps the items whose title has the word in `kept`. */
vi.mock('@/pipeline/ai', () => ({
  ask: async (_purpose: string, _tier: string, _schema: unknown, _system: string, prompt: string) => {
    prompts.push(prompt);
    const titles = [...prompt.matchAll(/^Título: (.*)$/gm)].map((match) => match[1]!);
    return {
      items: titles.map((title, index) => ({
        n: index + 1,
        keep: Boolean(kept) && title.includes(kept),
        why: 'prueba',
        topic: 'normas',
        process: null,
        same_story: null,
        same_item: null,
        weight: 1,
      })),
    };
  },
}));

const add = (source: string, title: string, body: string) =>
  saveItem(source, { url: `https://a.uy/${encodeURIComponent(title)}`, title, excerpt: '', body, published: new Date().toISOString() });

beforeEach(() => {
  prompts.length = 0;
  kept = '';
  run('DELETE FROM items');
  run('DELETE FROM stories');
});

test('a norm on a medicine nobody here knows reaches the model with all its text, and opens a story', async () => {
  kept = 'Formulario';
  const body = `${'Considerando lo informado. '.repeat(400)}Incorpórase zuranolona.`;
  add('msp-normativa', 'Ordenanza N° 9/027 Modificación del Formulario', body);
  await triage();
  expect(prompts).toHaveLength(1);
  expect(prompts[0]).toContain(body);
  expect(all('SELECT id FROM stories')).toHaveLength(1);
  expect(get<{ state: string }>('SELECT state FROM items')!.state).toBe('used');
});

test('an official text that has not come yet waits, without a question to the model', async () => {
  add('msp-respuestas', 'Uso de zuranolona', '');
  await triage();
  expect(prompts).toHaveLength(0);
  expect(get<{ state: string }>('SELECT state FROM items')!.state).toBe('new');
});

test('long texts go in more questions, short ones ten at a time, and each item goes once', async () => {
  for (let n = 0; n < 10; n++) add('msp-respuestas', `Largo ${n}.`, 'a'.repeat(19_000));
  await triage();
  expect(prompts.map((prompt) => prompt.match(/^Título: /gm)!.length)).toEqual([4, 4, 2]);
  prompts.length = 0;
  for (let n = 0; n < 12; n++) add('msp-respuestas', `Corto ${n}.`, 'Breve.');
  await triage();
  expect(prompts.map((prompt) => prompt.match(/^Título: /gm)!.length)).toEqual([10, 2]);
  expect(all("SELECT id FROM items WHERE state = 'new'")).toHaveLength(0);
});
