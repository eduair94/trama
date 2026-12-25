import { beforeEach, describe, expect, test } from 'vitest';
import { today } from '@/lib/dates';
import { all, get, run } from '@/lib/db';
import { findStories, freeSlug, ftsQuery, movedTo, storyBySlug } from '@/lib/stories';
import { SOURCES } from '@/lib/sources';
import { saveItem } from '@/pipeline/collect';
import { applyVerdicts } from '@/pipeline/triage';
import { evidenceText, index, joinStories, save, write } from '@/pipeline/write';

const LEAD = SOURCES.find((source) => source.lead)!.id;
const body = 'El Ministerio anunció un plan de salud mental para los próximos meses. '.repeat(5);

beforeEach(() => {
  for (const table of ['claims', 'aliases', 'stories_fts', 'items', 'stories']) run(`DELETE FROM ${table}`);
});

function item(source: string, title: string) {
  saveItem(source, { url: `https://a.uy/${encodeURIComponent(title)}`, title, excerpt: '', body, published: `${today()}T12:00:00.000Z` });
  return get<{ id: number; source: string; title: string; excerpt: string; body: string; published_at: string }>(
    'SELECT * FROM items WHERE title = ?',
    title,
  )!;
}
const verdict = (n: number, more = {}) => ({
  n,
  keep: true,
  why: 'sirve',
  topic: 'atencion' as const,
  process: null,
  same_story: null,
  same_item: null,
  weight: 2,
  ...more,
});
function story(title: string, status = 'published') {
  const added = item('msp', title);
  const storyId = applyVerdicts([added], [verdict(1)], new Set()).get(1)!;
  run('UPDATE stories SET status = ?, written_from = 1 WHERE id = ?', status, storyId);
  index(storyId, { title, summary: '', plain: [body], pro: [] });
  return storyId;
}

test('the same address is stored once', () => {
  const found = { url: 'https://a.uy/1', title: 'Una nota', excerpt: '', published: '2026-12-24T12:00:00.000Z' };
  expect([saveItem('msp', found), saveItem('msp', found)]).toEqual([1, 0]);
});

describe('applyVerdicts', () => {
  test('groups what tells the same fact and sets aside the rest', () => {
    const items = [item('msp', 'Plan nuevo'), item('smu', 'El plan nuevo'), item('msp', 'Otra cosa')];
    const placed = applyVerdicts(items, [verdict(1), verdict(2, { same_item: 1 }), verdict(3, { keep: false, why: 'no' })], new Set());
    expect(placed.get(1)).toBe(placed.get(2));
    expect(all<{ state: string }>('SELECT state FROM items ORDER BY id').map((row) => row.state)).toEqual(['used', 'used', 'off']);
  });
  test('ignores a story or a process the model made up, and leaves an unanswered item for later', () => {
    const items = [item('msp', 'Plan nuevo'), item('msp', 'Sin respuesta')];
    applyVerdicts(items, [verdict(1, { same_story: 999, process: 'inventado' })], new Set([1]));
    expect(all('SELECT process FROM stories')).toEqual([{ process: null }]);
    expect(get('SELECT state FROM items WHERE title = ?', 'Sin respuesta')).toEqual({ state: 'new' });
  });
});

test('a lead alone never becomes a note', async () => {
  applyVerdicts([item(LEAD, 'Título de un diario por suscripción')], [verdict(1)], new Set());
  const lines = await write();
  expect(lines).toEqual([expect.stringContaining('sin una fuente que se pueda leer')]);
  expect(findStories().total).toBe(0);
});

test('joined stories keep the sources of both, and the old address leads to the new one', () => {
  const first = story('El MSP pide a ASSE un plan para cerrar el Vilardebó');
  const second = story('Salud Pública insta a planificar el cierre');
  const third = story('Otro título para lo mismo');
  joinStories(second, third);
  joinStories(first, second);
  expect(get('SELECT count(*) n FROM items WHERE story_id = ?', first)).toEqual({ n: 3 });
  expect(findStories().total).toBe(1);
  const address = 'el-msp-pide-a-asse-un-plan-para-cerrar-el-vilardebo';
  expect(['salud-publica-insta-a-planificar-el-cierre', 'otro-titulo-para-lo-mismo'].map(movedTo)).toEqual([address, address]);
  expect(movedTo(address)).toBeUndefined();
  expect(freeSlug('Otro título para lo mismo')).toBe('otro-titulo-para-lo-mismo-2');
});

test('the address follows the final title until the story is public, and then it stays', () => {
  const id = story('COMUNICADO: recibimos y publicamos', 'draft');
  const draft = {
    title: 'La comisión pide cumplir el derecho a visitas',
    summary: 's',
    plain: [],
    pro: [],
    unknowns: [],
    disagreement: '',
    claims: [],
  };
  const slugNow = () => get<{ slug: string }>('SELECT slug FROM stories WHERE id = ?', id)!.slug;
  save(id, [], draft, 'published', '', [], 1);
  expect(slugNow()).toBe('la-comision-pide-cumplir-el-derecho-a-visitas');
  save(id, [], { ...draft, title: 'Otro título' }, 'published', '', [], 2);
  expect(slugNow()).toBe('la-comision-pide-cumplir-el-derecho-a-visitas');
});

describe('findStories', () => {
  test('shows only what is published', () => {
    story('Nota publicada');
    story('Nota frenada', 'held');
    expect(findStories().stories.map((found) => found.title)).toEqual(['Nota publicada']);
    expect(storyBySlug('nota-frenada')).toBeUndefined();
  });
  test('finds words without accents, by their start, and any input is safe', () => {
    story('Psicología en los liceos');
    story('Llamado en Salto');
    expect(findStories({ words: 'psicolog' }).total).toBe(1);
    expect(findStories({ words: '" OR title:* --' }).total).toBe(0);
    expect(ftsQuery('  ¿?  ')).toBe('');
  });
});

test('decisions about treatments are listed apart, by kind', () => {
  const draft = { title: 't', summary: 's', plain: [], pro: [], unknowns: [], disagreement: '', claims: [] };
  save(story('Medicina general puede indicar tres antidepresivos'), [], { ...draft, title: 'Uno' }, 'published', '', [], 1, 'indicacion');
  save(story('Los prestadores cubren los parches'), [], { ...draft, title: 'Dos' }, 'published', '', [], 1, 'cobertura');
  save(story('Una decisión frenada'), [], { ...draft, title: 'Tres' }, 'held', 'x', [], 1, 'cobertura');
  story('Abre una policlínica');
  expect(findStories({ treatment: true }).total).toBe(2);
  expect(findStories({ treatment: ['cobertura'] }).stories.map((found) => found.title)).toEqual(['Dos']);
  expect(findStories({ treatment: ['cobertura', 'indicacion'] }).total).toBe(2);
  expect(findStories().total).toBe(3);
});

test('a decision about a treatment is not lost when its story joins another', () => {
  const [news, norm] = [story('Médicos de familia van a poder indicar antidepresivos'), story('Ordenanza 426')];
  run("UPDATE stories SET treatment = 'indicacion' WHERE id = ?", norm);
  joinStories(news, norm);
  expect(findStories({ treatment: true }).stories.map((found) => found.id)).toEqual([news]);
});

test('writing again replaces the claims and clears the human review', () => {
  const id = story('Una nota');
  const source = { ...item('msp', 'Fuente'), published: '' };
  const draft = {
    title: 'Una nota',
    summary: 's',
    plain: ['p'],
    pro: ['q'],
    unknowns: [],
    disagreement: '',
    claims: [{ text: 't', quote: 'q', source: 1 }],
  };
  run('UPDATE stories SET reviewed_at = ? WHERE id = ?', '2026-12-24', id);
  save(id, [source], draft, 'published', '', [], 1);
  save(id, [source], draft, 'published', '', [], 2);
  expect(get('SELECT count(*) n FROM claims WHERE story_id = ?', id)).toEqual({ n: 1 });
  expect(storyBySlug('una-nota')!.reviewed_at).toBeNull();
});

test('the writer knows whether a text of the Observatorio is an editorial', () => {
  const note = { id: 1, title: 'La red', excerpt: 'Sección: Editoriales', body, published: '2026-12-24T12:00:00.000Z' };
  expect(evidenceText([{ ...note, source: 'observatorio-salud' }])).toContain('Sección: Editoriales\nTítulo: La red');
  expect(evidenceText([{ ...note, source: 'msp' }])).not.toContain('Sección');
});
