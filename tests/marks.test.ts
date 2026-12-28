import { describe, expect, test } from 'vitest';
import { Evidence } from '@/lib/evidence';
import { blocksOf, withoutMarks } from '@/lib/marks';

describe('the marks of an answer', () => {
  test('paragraphs, lists, steps, bold words and links', () => {
    expect(blocksOf('Se pide **en el BPS**.\nEs gratis.\n\nLlevá:\n- Cédula\n- [Certificado](/a)\n\n1. Uno\n\n2. Dos')).toEqual([
      {
        kind: 'text',
        bits: [{ text: 'Se pide ' }, { text: 'en el BPS', strong: true }, { text: '.' }, { text: ' ' }, { text: 'Es gratis.' }],
      },
      { kind: 'text', bits: [{ text: 'Llevá:' }] },
      { kind: 'list', items: [[{ text: 'Cédula' }], [{ text: 'Certificado', href: '/a' }]] },
      { kind: 'steps', from: 1, items: [[{ text: 'Uno' }], [{ text: 'Dos' }]] },
    ]);
  });
  test('steps with a list in between go on counting', () =>
    expect(blocksOf('1. Uno\n- a\n2. Dos').map((block) => 'from' in block && block.from)).toEqual([1, false, 2]));
  test('a bold link is both, and HTML is only text', () => {
    expect(blocksOf('**[Ayuda](/ayuda)** <b>x</b>')).toEqual([
      { kind: 'text', bits: [{ text: 'Ayuda', href: '/ayuda', strong: true }, { text: ' <b>x</b>' }] },
    ]);
  });
  test('the star of a phone, however a model writes it', () => {
    const phone = [{ text: '*1997', strong: true }];
    for (const written of ['***1997**', '**\\*1997**', '** *1997**'])
      expect(blocksOf(written), written).toEqual([{ kind: 'text', bits: phone }]);
    expect(blocksOf('**Teléfono:** *1997 o **0800 1997**')).toEqual([
      { kind: 'text', bits: [{ text: 'Teléfono:', strong: true }, { text: ' *1997 o ' }, { text: '0800 1997', strong: true }] },
    ]);
  });
  test('copied, it keeps the address of its links', () =>
    expect(withoutMarks('## Qué hacer\n**Mirá** [Ayuda](/ayuda)', 'https://trama.example')).toBe(
      'Qué hacer\nMirá Ayuda (https://trama.example/ayuda)',
    ));
});

describe('what an answer may say', () => {
  const evidence = () => {
    const one = new Evidence();
    const result = {
      results: [
        { id: '/servicios/uno#donde', title: 'Uno', text: 'Tel. 2487-2222, $ 1.500 al mes, dos veces', url: 'https://uno.example/a' },
        { id: '/apps#otra', name: 'Otra' },
      ],
    };
    one.add(result, JSON.stringify(result));
    return one;
  };
  test('the line of a mobile keeps its star, and is dialled whole', () => {
    const one = new Evidence();
    one.say('0800 0767 *0767');
    const said = one.only('**0800 0767** o **0767**, 0767, *0767 y ***0767**');
    expect(said).toBe('**0800 0767** o ***0767**, *0767, *0767 y ***0767**');
    for (const other of ['2487 0767', '24870767', '**2487 0767**', '099-0767']) expect(one.only(`Tel. ${other}`)).not.toContain('*0767');
    expect(blocksOf('***0767**')).toEqual([{ kind: 'text', bits: [{ text: '*0767', strong: true }] }]);
  });
  test('a word without end takes no time', () => {
    const start = performance.now();
    evidence().problemsIn('a'.repeat(200_000));
    expect(performance.now() - start).toBeLessThan(1_000);
  });
  test('an address that is there, also without the marks of a link', () => {
    expect(evidence().problemsIn('Mirá https://uno.example/a.')).toEqual([]);
    expect(evidence().problemsIn('Mirá https://uno.example/b o uno@dos.example')).toHaveLength(2);
  });
  test('figures and phones that are there, however they are written', () =>
    expect(evidence().problemsIn('Llamá al **2487 2222**. Sale **1500 pesos**, 2 veces.\n\n1. Uno\n2. Dos\n3. Tres')).toEqual([]));
  test('not others, nor a phone made of two that are', () => {
    expect(evidence().problemsIn('Cuesta $ 1.600.')).toEqual(['La cifra «1600» no está en lo que devolvieron las herramientas.']);
    expect(evidence().problemsIn('Llamá al 2222 2487.')).toHaveLength(1);
  });
  test('links to the pages and the sources that were named', () => {
    const { to } = { to: (href: string) => evidence().to(href) };
    expect(to('/servicios/uno#donde')).toBe('/servicios/uno#donde');
    expect(to('/servicios/uno#otro')).toBe('/servicios/uno');
    expect(to('/servicios/dos')).toBeUndefined();
    expect(to('/ayuda')).toBe('/ayuda');
    expect(to('https://uno.example/a')).toBe('https://uno.example/a');
    expect(to('https://dos.example')).toBeUndefined();
    expect(to('javascript:alert(1)')).toBeUndefined();
  });
  test('about suicide, no method, also when the word is in another part', () =>
    expect(evidence().only('El suicidio.\n\nPor envenenamiento.')).toBe(''));
});
