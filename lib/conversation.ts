/* What the page of the assistant and its endpoint tell each other. The conversation lives in the reader's browser: it comes whole with each question. */

export interface Said {
  by: 'reader' | 'trama';
  text: string;
  /** What was read in the pictures that came with it. The pictures themselves are sent once. */
  seen?: string;
}
/** A page of the site that an answer comes from. */
export interface From {
  title: string;
  href: string;
}
export interface Reply {
  text: string;
  from: From[];
  /** What the reader may want to ask next. */
  next: string[];
  /** No model wrote it: these are the pages that were found, or the phones for somebody who may be in danger. */
  only?: 'pages' | 'phones';
  /** There would be an answer with another engine, or with this one put right. */
  choose?: true;
}
/** What a model is asked in the format of Chat Completions, which Puter and almost all the rest understand. */
export interface Ask {
  messages: object[];
  tools: object[];
}
/** One line of the answer of `/api/asistente`, as it happens. */
export type Event =
  | { type: 'step'; text: string }
  /** What the pictures of the question say. */
  | { type: 'seen'; text: string }
  /** Somebody may be in danger: who to call goes before anything else. */
  | { type: 'help' }
  /** The model runs in the reader's browser: it asks there, and sends what comes to the same address with PUT and this id. */
  | { type: 'model'; id: string; ask: Ask }
  | ({ type: 'reply' } & Reply)
  | { type: 'failed'; text: string };

export const MAX_QUESTION = 1_000;
/** What was said before, as far back as an answer needs. */
export const MAX_SAID = 12;
export const MAX_REPLY = 6_000;
export const MAX_SEEN = 4_000;
/** Of a copy that a reader lends (`lib/lend.ts`): its last turns, and letters in all of them. */
export const MAX_COPIED = 30;
export const MAX_COPY = 60_000;

/** The end of a conversation that fits in one question, from something the reader said. */
export function lastOf(said: Said[]) {
  const last = said.slice(-MAX_SAID).map(({ by, text, seen }) => ({ by, text: text.slice(0, MAX_REPLY), ...(seen && { seen }) }));
  return last.slice(last.findIndex(({ by }) => by === 'reader'));
}

/** What the endpoint tells, one by one as it comes. */
export async function* eventsOf(response: Response): AsyncGenerator<Event> {
  const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
  let rest = '';
  for (;;) {
    const { value, done } = await reader.read();
    const lines = (rest + (value ?? '')).split('\n');
    rest = done ? '' : lines.pop()!;
    for (const line of lines) if (line.trim()) yield JSON.parse(line) as Event;
    if (done) return;
  }
}
