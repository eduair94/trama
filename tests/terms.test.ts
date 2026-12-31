import { describe, expect, test } from 'vitest';
import { TERMS } from '@/content/terms';
import { WORKS, type Digest } from '@/lib/research';
import { termsOf } from '@/lib/terms';
import { faultsOfStyle } from '@/pipeline/digests';

const page = (answer: string): Digest => ({ answer, did: '', found: [], adds: [], limits: [] });
const wordsOf = (answer: string) => termsOf(page(answer)).map(({ word }) => word);

describe('the words that the pages of the works explain', () => {
  test('each one is there once, and says it as we write', () => {
    expect(new Set(TERMS.map(({ word }) => word)).size).toBe(TERMS.length);
    for (const { word, means } of TERMS) {
      expect(faultsOfStyle(means), word).toEqual([]);
      expect(means, word).not.toMatch(/[—–!¡;]/);
    }
  });
  test('are found with accents and in any form, and not when they mean something else', () => {
    expect(wordsOf('La MUESTRA fue chica.')).toContain('Muestra');
    expect(wordsOf('Una cosa se asoció con la otra.')).toContain('Se asocia');
    expect(wordsOf('Hacen falta muestras más grandes.')).toContain('Muestra');
    expect(wordsOf('Eligieron las escuelas al azar.')).toContain('Al azar');
    expect(wordsOf('Usaron una escala de ánimo.')).toContain('Escala');
  });
  test.each([
    ['Muestra', 'El trabajo muestra que duermen mal.'],
    ['Muestra', 'Muestra diferencias entre liceos.'],
    ['Muestra', 'También muestra cuántos volvieron, y no muestra causas.'],
    ['Muestra', 'Tomaron muestras de sangre.'],
    ['Se asocia', 'La Asociación Civil abrió en 2020.'],
    ['Se asocia', 'Trabajaron con la Asociación Down del Uruguay.'],
    ['Al azar', 'La diferencia puede deberse al azar.'],
    ['Estudio transversal', 'Aparecieron mensajes transversales.'],
    ['Escala', 'Se consume a gran escala.'],
    ['Mediana', 'Son personas de mediana edad.'],
    ['Sobrecarga', 'Cuentan sobrecarga de trabajo.'],
    ['Apego', 'Tienen un fuerte apego a las normas.'],
  ])('«%s» is not explained where the page says something else: %s', (word, said) => {
    expect(wordsOf(said)).not.toContain(word);
  });
  test('every one is used by some work', () => {
    const used = new Set(WORKS.flatMap(({ digest }) => (digest ? termsOf(digest) : [])));
    expect(TERMS.filter((term) => !used.has(term)).map(({ word }) => word)).toEqual([]);
  });
});
