import { describe, expect, test } from 'vitest';
import { joinedTo, listenTo, understoodHere, type Recogniser } from '@/lib/dictation';

/** Stands for what a browser has: `heard` and `ends` are what it would tell. */
const made: Fake[] = [];
class Fake implements Recogniser {
  lang = '';
  interimResults = false;
  processLocally?: boolean;
  onresult: Recogniser['onresult'] = null;
  onerror: Recogniser['onerror'] = null;
  onend: Recogniser['onend'] = null;
  aborted = false;
  constructor() {
    made.push(this);
  }
  start() {}
  abort() {
    this.aborted = true;
  }
  heard(...parts: string[]) {
    this.onresult?.({ results: parts.map((transcript) => [{ transcript }]) });
  }
  ends(error?: string) {
    if (error) this.onerror?.({ error });
    this.onend?.();
  }
}
function begin(here?: string) {
  made.length = 0;
  const words: string[] = [];
  const ends: (string | undefined)[] = [];
  const stop = listenTo(Fake, { onWords: (all) => words.push(all), onEnd: (problem) => ends.push(problem), here });
  return { words, ends, stop };
}

describe('a question that is said', () => {
  test('is written while it is heard, and a pause to think does not end it', () => {
    const { words, ends } = begin();
    expect(made[0]).toMatchObject({ lang: 'es-UY', interimResults: true, processLocally: undefined });
    made[0]!.heard('cómo');
    made[0]!.heard('cómo pido hora ');
    made[0]!.ends();
    expect(made).toHaveLength(2);
    made[1]!.heard('con un', ' psiquiatra');
    made[1]!.ends();
    made[2]!.ends('no-speech');
    expect(words).toEqual(['cómo', 'cómo pido hora', 'cómo pido hora con un psiquiatra']);
    expect(ends).toEqual([undefined]);
    expect(made).toHaveLength(3);
  });
  test('stopped, it says nothing more, whatever the browser still tells', () => {
    const { words, ends, stop } = begin();
    stop();
    expect(made[0]!.aborted).toBe(true);
    made[0]!.heard('tarde');
    made[0]!.ends('aborted');
    expect([words, ends, made.length]).toEqual([[], [], 1]);
  });
  test.each([
    ['not-allowed', /permiso para usar el micrófono/],
    ['audio-capture', /No se encontró un micrófono/],
    ['network', /Revisá la conexión/],
    ['no-speech', /No se escuchó nada/],
    ['', /No se escuchó nada/],
    ['bad-grammar', /Escribí la pregunta/],
  ])('what went wrong is said in plain words: %s', (error, said) => {
    const { ends } = begin();
    made[0]!.ends(error);
    expect(ends).toEqual([expect.stringMatching(said)]);
    expect(made).toHaveLength(1);
  });
  test('a connection that is lost halfway is told, and the words stay', () => {
    const { words, ends } = begin();
    made[0]!.heard('tengo una duda');
    made[0]!.ends('network');
    expect([words.at(-1), ends]).toEqual(['tengo una duda', [expect.stringMatching(/conexión/)]]);
  });
  test('a browser without our Spanish tries the others, and then gives up', () => {
    const { ends } = begin();
    made[0]!.ends('language-not-supported');
    made[1]!.ends('service-not-allowed');
    made[2]!.ends('service-not-allowed');
    expect(made.map(({ lang }) => lang)).toEqual(['es-UY', 'es-MX', 'es-ES']);
    expect(ends).toHaveLength(1);
  });
  test('a browser that refuses to begin is not a page that breaks', () => {
    const ends: unknown[] = [];
    class Broken extends Fake {
      override start(): void {
        throw new Error('InvalidStateError');
      }
    }
    listenTo(Broken, { onWords: () => {}, onEnd: (problem) => ends.push(problem) });
    expect(ends).toEqual([expect.stringMatching(/Escribí la pregunta/)]);
  });
  test('it stays in the device only when the device can', async () => {
    const device = (has: Record<string, string>) =>
      Object.assign(class extends Fake {}, { available: async ({ langs }: { langs: string[] }) => has[langs[0]!] ?? 'unavailable' });
    expect(await understoodHere(device({ 'es-ES': 'available', 'es-UY': 'downloadable' }))).toBe('es-ES');
    expect(await understoodHere(device({ 'es-UY': 'downloadable' }))).toBeUndefined();
    expect(await understoodHere(Fake)).toBeUndefined();
    begin('es-ES');
    expect(made[0]).toMatchObject({ lang: 'es-ES', processLocally: true });
  });
  test('it goes after what was in the box, and no further than it fits', () => {
    expect(joinedTo('Hola. ', 'necesito ayuda', 100)).toBe('Hola. necesito ayuda');
    expect(joinedTo('', 'uno', 100)).toBe('uno');
    expect(joinedTo('uno', 'dos tres', 7)).toBe('uno dos');
  });
});
