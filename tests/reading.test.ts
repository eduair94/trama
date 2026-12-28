import { describe, expect, test } from 'vitest';
import { sentencesOf, spansOf, spoken, voiceFrom } from '@/lib/aloud';
import { changesIn, cookieValue, questions, RATES, READING, readingCookie, readingFrom, readingMarks, USUAL } from '@/lib/reading';

describe('read aloud', () => {
  const pieces = (text: string) => spansOf(text).map(([from, to]) => text.slice(from, to).trim());

  test('sentence by sentence, without losing a letter', () => {
    const text = 'Dale espacio. Quedate cerca, ¿sí? Llamá al 0800 0767.';
    expect(pieces(text)).toEqual(['Dale espacio.', 'Quedate cerca, ¿sí?', 'Llamá al 0800 0767.']);
    expect(pieces(' . ')).toEqual([]);
  });
  test('a long one is cut where one would breathe', () => {
    const long = `${'una palabra y otra '.repeat(8)}más, ${'después siguen otras '.repeat(12)}y termina.`;
    const cut = spansOf(long);
    expect(cut.length).toBeGreaterThan(1);
    expect(cut.map(([from, to]) => long.slice(from, to)).join('')).toBe(long);
    for (const [from, to] of cut) expect(to - from).toBeLessThanOrEqual(220);
    expect(long.slice(...cut[0]!).endsWith(',')).toBe(true);
    // Without a space to cut at, it still ends.
    expect(spansOf('a'.repeat(1000)).length).toBe(5);
  });
  test('a number to call is said figure by figure, and any other as it is', () => {
    expect(spoken('Llamá al 0800 0767, o al *0767')).toBe('Llamá al 0 8 0 0, 0 7 6 7, o al asterisco 0 7 6 7');
    expect(spoken('Al 911 o al 098 156 471.')).toBe('Al 9 1 1 o al 0 9 8, 1 5 6, 4 7 1.');
    expect(spoken('En 2026 fueron 15 días')).toBe('En 2026 fueron 15 días');
  });
  test('an answer is said without its marks nor its addresses', () =>
    expect(sentencesOf('Mirá **esto**. Está en [la guía](/guia#a).\n\n- Llamá al ***0767**\n- Es gratis')).toEqual([
      'Mirá esto.',
      'Está en la guía.',
      'Llamá al asterisco 0 7 6 7',
      'Es gratis',
    ]));
  test('only a voice that lives in the device, the closest to ours first', () => {
    const voice = (lang: string, localService = true) => ({ lang, localService });
    expect(voiceFrom([voice('es-ES'), voice('en-US'), voice('es_US'), voice('es-AR', false)])?.lang).toBe('es_US');
    expect(voiceFrom([voice('es-MX'), voice('es-UY')])?.lang).toBe('es-UY');
    expect(voiceFrom([voice('es-ES', false), voice('en-US'), voice('est-EE')])).toBeUndefined();
  });
});

describe('how somebody reads the site', () => {
  test('nothing is kept until something is chosen, and it ends when all goes back', () => {
    expect(readingFrom(undefined)).toEqual(USUAL);
    expect(cookieValue(USUAL)).toBe('');
    expect(readingMarks(USUAL)).toEqual({});
    expect(readingCookie(USUAL)).toContain('Max-Age=0');
  });
  test('what was chosen comes back the same', () => {
    const chosen = { ...USUAL, letra: 'doble', colores: 'contraste', voz: 'lenta' };
    expect(cookieValue(chosen)).toBe('letra.doble_colores.contraste_voz.lenta');
    expect(readingFrom(cookieValue(chosen))).toEqual(chosen);
    expect(changesIn(chosen)).toEqual(['letra', 'colores', 'voz']);
    expect(readingCookie(chosen)).toMatch(/^lectura=letra\.doble_colores\.contraste_voz\.lenta; Path=\/; Max-Age=31536000;/);
    // The voice is heard, not seen.
    expect(readingMarks(chosen)).toEqual({ 'data-letra': 'doble', 'data-colores': 'contraste' });
  });
  test('a cookie written by somebody else says nothing', () => {
    for (const cookie of ['letra.enorme', 'letra', '_', 'constructor.x', 'letra.constructor', '"><script>', 'otra.cosa_letra.'])
      expect(readingFrom(cookie), cookie).toEqual(USUAL);
  });
  test('every voice has its speed, and every question a usual answer', () => {
    expect(Object.keys(RATES).sort()).toEqual(Object.keys(READING.voz.options).sort());
    for (const question of questions) expect(Object.keys(READING[question].options)).toContain(USUAL[question]);
  });
});
