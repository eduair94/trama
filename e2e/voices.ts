import type { Page } from '@playwright/test';

/** Stands for the voices of a device, which this browser has none of. It says nothing until `endOne` is called. */
export const withVoices = (page: Page, voices: { lang: string; localService: boolean }[]) =>
  page.addInitScript((has) => {
    const said: SpeechSynthesisUtterance[] = [];
    let current: SpeechSynthesisUtterance | undefined;
    class Utterance {
      constructor(public text: string) {}
    }
    const synthesis = Object.assign(new EventTarget(), {
      getVoices: () => has,
      speak: (one: SpeechSynthesisUtterance) => void said.push((current = one)),
      cancel: () => (current = undefined),
    });
    Object.defineProperty(window, 'speechSynthesis', { value: synthesis });
    Object.assign(window, {
      SpeechSynthesisUtterance: Utterance,
      said: () => said.map(({ text, rate, lang }) => ({ text, rate, lang })),
      talking: () => current?.text,
      endOne: () => current?.onend?.({} as SpeechSynthesisEvent),
    });
  }, voices);
export interface Fake {
  said: () => { text: string; rate: number; lang: string }[];
  talking: () => string | undefined;
  endOne: () => void;
}
export const said = (page: Page) => page.evaluate(() => (window as unknown as Fake).said());
export const talking = (page: Page) => page.evaluate(() => (window as unknown as Fake).talking());
export const endOne = (page: Page) => page.evaluate(() => (window as unknown as Fake).endOne());
export const SPANISH = [
  { lang: 'es-AR', localService: false },
  { lang: 'es-MX', localService: true },
];

/** Stands for what writes down what it hears. It hears what `hears` is given, and `quiet` is somebody who stopped talking. */
export const withEars = (page: Page) =>
  page.addInitScript(() => {
    let current: Ears | undefined;
    class Ears {
      onresult?: (event: unknown) => void;
      onerror?: (event: unknown) => void;
      onend?: () => void;
      start() {
        current = this;
      }
      abort() {
        current = undefined;
      }
    }
    Object.assign(window, {
      SpeechRecognition: Ears,
      webkitSpeechRecognition: Ears,
      listens: () => Boolean(current),
      hears: (words: string) => current?.onresult?.({ results: [[{ transcript: words }]] }),
      quiet: (error?: string) => {
        const one = current;
        current = undefined;
        if (error) one?.onerror?.({ error });
        one?.onend?.();
      },
    });
  });
interface FakeEars {
  listens: () => boolean;
  hears: (words: string) => void;
  quiet: (error?: string) => void;
}
export const listens = (page: Page) => page.evaluate(() => (window as unknown as FakeEars).listens());
export const hears = (page: Page, words: string) => page.evaluate((said) => (window as unknown as FakeEars).hears(said), words);
export const quiet = (page: Page, error?: string) => page.evaluate((why) => (window as unknown as FakeEars).quiet(why), error);
