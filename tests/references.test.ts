import { expect, test } from 'vitest';
import known from '@/content/references.json';
import { ARTICLES } from '@/content/treatments';
import { articleInForce, compare } from '@/pipeline/references';

const page = (text: string, note = '') =>
  `<h1>Decreto</h1><pre>VISTO: lo dispuesto</pre><h4 class="resultado">Artículo 2</h4><pre>   ${text} (*)</pre>
   <pre class="italica"><hr>(*)<strong>Notas:</strong></pre><pre class="italica">${note}</pre><a>Ayuda</a>`;

test('an article is read with the notes that say who changed it, without the rest of the page', () => {
  expect(articleInForce(page('Competerá\n   al Ministerio.', 'Redacción dada por: Decreto Nº 219/017'))).toBe(
    'Artículo 2\nCompeterá al Ministerio. (*)\n(*)Notas:\nRedacción dada por: Decreto Nº 219/017',
  );
  expect(articleInForce('<p>Página en mantenimiento</p>')).toBe('');
});

test('a person is told of an article that changed or did not come, and of nothing else', () => {
  const lines = compare({ a: 'igual', b: 'antes', c: 'algo' }, { a: 'igual', b: 'ahora', c: undefined, d: 'nuevo' });
  expect(lines.map((line) => line.split(':')[0])).toEqual(['REVISAR b', 'REVISAR c', 'REVISAR d']);
});

test('every article behind an explanation has its text saved', () => {
  expect(Object.keys(known).sort()).toEqual([...ARTICLES].sort());
  for (const text of Object.values(known)) expect(text).toMatch(/^Artículo \d+\n.{100}/s);
});
