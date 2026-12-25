import { expect, test } from 'vitest';
import { chosenFrom, fits, listOf, searchIn, summaryOf, withFilters, without, type Question } from '@/lib/filters';

const PLACES = ['Montevideo', 'Rivera', 'Salto'] as const;
const question: Question = {
  name: 'donde',
  title: 'Dónde',
  none: 'Todo el país',
  groups: [{ options: PLACES.map((value) => ({ value, label: value })) }],
};

test('one answer is a word and several are a list, in the order of the question', () => {
  expect(chosenFrom(undefined, PLACES)).toBeUndefined();
  expect(chosenFrom(' Salto ', PLACES)).toBe('Salto');
  expect(chosenFrom(['Salto', 'Marte', 'Montevideo', 'Salto'], PLACES)).toEqual(['Montevideo', 'Salto']);
  expect(chosenFrom(['Marte'], PLACES)).toBeUndefined();
});

test('something passes with any of the answers, and with none asked', () => {
  expect(fits(undefined, [])).toBe(true);
  expect(fits(['Rivera', 'Salto'], ['Salto'])).toBe(true);
  expect(fits(['Rivera', 'Salto'], ['Montevideo'])).toBe(false);
});

test('an address is read and written with several answers', () => {
  const address = withFilters('/servicios', { donde: ['Rivera', 'Salto'], tipo: undefined, q: 'grupo de apoyo' }, 2);
  expect(address).toBe('/servicios?donde=Rivera&donde=Salto&q=grupo+de+apoyo&pagina=2');
  expect(searchIn(new URL(address, 'https://trama.invalid').searchParams)).toEqual({
    donde: ['Rivera', 'Salto'],
    q: 'grupo de apoyo',
    pagina: '2',
  });
});

test('one answer is taken off and the rest stay', () => {
  const filters = { donde: [...PLACES], q: 'x' };
  expect(without(filters, 'donde', 'Rivera')).toEqual({ donde: ['Montevideo', 'Salto'], q: 'x' });
  expect(listOf(without({ donde: 'Salto' }, 'donde', 'Salto').donde)).toEqual([]);
});

test('a question says in short what was answered', () => {
  expect(summaryOf(question, [])).toBe('Todo el país');
  expect(summaryOf(question, ['Salto'])).toBe('Salto');
  expect(summaryOf(question, ['Salto', 'Montevideo'])).toBe('Montevideo y Salto');
  expect(summaryOf(question, PLACES)).toBe('3 opciones');
});
