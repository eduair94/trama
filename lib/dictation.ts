/*
 * What a reader says, written by their own browser: Trama gets no audio, only the question they send. The browser may
 * send the voice to the company that makes it, so nothing begins before the reader knew it (`components/dictation.tsx`).
 */

/** What is used here of the `SpeechRecognition` of a browser, which TypeScript does not know yet. */
export interface Recogniser {
  lang: string;
  interimResults: boolean;
  processLocally?: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  abort: () => void;
}
interface Maker {
  new (): Recogniser;
  available?: (what: { langs: string[]; processLocally: boolean }) => Promise<string>;
}
export const recogniserHere = (): Maker | undefined => {
  const { SpeechRecognition, webkitSpeechRecognition } = window as { SpeechRecognition?: Maker; webkitSpeechRecognition?: Maker };
  return SpeechRecognition ?? webkitSpeechRecognition;
};

/** Ours first; a browser that does not have it understands us in the others. */
const LANGUAGES = ['es-UY', 'es-MX', 'es-ES'];
/** The one this device understands by itself, without sending the voice anywhere. */
export async function understoodHere(maker: Maker) {
  for (const lang of maker.available ? LANGUAGES : [])
    try {
      if ((await maker.available!({ langs: [lang], processLocally: true })) === 'available') return lang;
    } catch {
      return undefined;
    }
  return undefined;
}

const PROBLEMS: Record<string, string> = {
  'not-allowed': 'El navegador no tiene permiso para usar el micrófono. Dáselo en los permisos del sitio, o escribí la pregunta.',
  'audio-capture': 'No se encontró un micrófono. Revisalo, o escribí la pregunta.',
  network: 'El navegador no pudo pasar tu voz a texto. Revisá la conexión, o escribí la pregunta.',
  'no-speech': 'No se escuchó nada. Tocá el micrófono y probá de nuevo.',
};
const OTHER = 'Este navegador no pudo pasar tu voz a texto. Escribí la pregunta.';
/** Another language may do. */
const NOT_THIS_ONE = ['language-not-supported', 'service-not-allowed'];

/**
 * Listens until somebody stops talking, and goes on for as long as they say something more: a pause to think ends what a
 * browser hears. `onWords` gets all that was said, each time there is more; `onEnd`, what went wrong, if anything did.
 * Returns how to stop it: from then on it says nothing more.
 */
export function listenTo(
  maker: Maker,
  { onWords, onEnd, here }: { onWords: (words: string) => void; onEnd: (problem?: string) => void; here?: string },
) {
  const languages = here ? [here] : [...LANGUAGES];
  let before = '';
  let current: Recogniser | undefined;
  let over = false;
  const end = (problem?: string) => {
    if (over) return;
    over = true;
    onEnd(problem);
  };
  const listen = () => {
    const one = (current = new maker());
    let words = '';
    let error = '';
    one.lang = languages[0]!;
    one.interimResults = true;
    if (here) one.processLocally = true;
    one.onresult = ({ results }) => {
      if (over) return;
      words = Array.from(results, (result) => result[0]?.transcript.trim() ?? '')
        .filter(Boolean)
        .join(' ');
      onWords([before, words].filter(Boolean).join(' '));
    };
    one.onerror = (event) => void (error = event.error);
    one.onend = () => {
      if (over) return;
      before = [before, words].filter(Boolean).join(' ');
      if (NOT_THIS_ONE.includes(error) && languages.length > 1) {
        languages.shift();
        return begin();
      }
      if (words && !error) return begin();
      // They said all they had to say.
      if (error === 'aborted' || (before && (!error || error === 'no-speech'))) return end();
      end(PROBLEMS[error || 'no-speech'] ?? OTHER);
    };
    one.start();
  };
  const begin = () => {
    try {
      listen();
    } catch {
      end(before ? undefined : OTHER);
    }
  };
  begin();
  return () => {
    over = true;
    current?.abort();
  };
}

/** What was in the box, and after it what was said. */
export const joinedTo = (before: string, words: string, most: number) => [before.trimEnd(), words].filter(Boolean).join(' ').slice(0, most);
