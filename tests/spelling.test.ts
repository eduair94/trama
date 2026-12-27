import { expect, test } from 'vitest';
import { nearest, oneAway, sameSound, soundOf } from '@/lib/spelling';

test('what sounds the same is written the same', () => {
  for (const [typed, right] of [
    ['deprecion', 'depresion'],
    ['anciedad', 'ansiedad'],
    ['sicologo', 'psicologo'],
    ['esquisofrenia', 'esquizofrenia'],
    ['alusinaciones', 'alucinaciones'],
    ['ketiapina', 'quetiapina'],
    ['bulling', 'bullying'],
    ['hansiedad', 'ansiedad'],
    ['inpulsivo', 'impulsivo'],
  ])
    expect(soundOf(typed!), typed).toBe(soundOf(right!));
  expect(soundOf('perro')).not.toBe(soundOf('pero'));
  expect(soundOf('chocar')).not.toBe(soundOf('cocar'));
});

test('a letter too many, too few, changed or in the wrong place', () => {
  const known = ['burnout', 'insomnio', 'depresion', 'internacion', 'taller'];
  for (const [typed, right] of [
    ['burnaut', 'burnout'],
    ['insomio', 'insomnio'],
    ['depresoin', 'depresion'],
    ['internasionn', 'internacion'],
  ])
    expect(nearest(typed!, known), typed).toBe(right);
});

test('a short word is known only by its sound', () => {
  expect(sameSound('tdha', ['toc', 'tdah'])).toBe('tdah');
  expect(sameSound('tdxh', ['toc', 'tdah'])).toBeUndefined();
  expect(sameSound('tok', ['toc'])).toBeUndefined();
});

test('what is another word stays as it is', () => {
  const known = ['toc', 'casa', 'insomnio', 'depresion', 'carta', 'cabrera', 'precio', 'vida', 'pedro'];
  for (const typed of ['tic', 'caso', 'xyzxyz', 'aaaaaaaaa', '1234567', 'presion', 'preso', 'viuda', 'perro', ''])
    expect(sameSound(typed, known) ?? nearest(typed, known), typed).toBeUndefined();
});

test('a word that must not be missed is known with any letter wrong, also the first', () => {
  for (const typed of ['sucidio', 'uicidio', 'zuicidio', 'suicdio', 'suicidioo', 'siucidio', 'suixidio'])
    expect(oneAway(typed, ['morir', 'suicidio']), typed).toBe('suicidio');
  for (const typed of ['mori', 'dormir', 'servicio', 'subsidiado']) expect(oneAway(typed, ['suicidio', 'matar']), typed).toBeUndefined();
});
