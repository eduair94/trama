import type { From, Said } from './conversation';
import { dayOf, longDate } from './dates';
import { withoutMarks } from './marks';
import { clip } from './text';

/*
 * The conversations with the assistant, in the reader's browser and nowhere else. They last as long as the tab; whoever
 * wants to find them another day says so, because others may use the same device.
 */

export interface Turn extends Said {
  /** Small copies of the pictures that came with a question. */
  pictures?: string[];
  from?: From[];
  next?: string[];
  only?: 'pages' | 'phones';
  /** Who wrote it, when it was not the model that Trama pays: `nameOf` its engine. */
  with?: string;
  /** Somebody else has to be chosen to have an answer. */
  choose?: boolean;
  /** It carries who to call. */
  help?: boolean;
  /** Not an answer: what went wrong. It does not go back to the assistant. */
  failed?: boolean;
}
export interface Chat {
  id: string;
  title: string;
  /** When something was last said, in milliseconds. */
  at: number;
  turns: Turn[];
}

const PLACE = 'asistente';
/** Another page leaves a question here for the assistant to answer: in the address it would stay in the history. */
const WAITING = 'asistente-pregunta';
/** Which one this tab had open: whoever goes to read a source and comes back finds it as it was. */
const OPEN = 'asistente-abierta';
const MAX_CHATS = 30;

/** Storage can be closed, full, or written by an older version of the site. Then there is no history, and all else works. */
const safely = <T>(work: () => T): T | undefined => {
  try {
    return work();
  } catch {
    return undefined;
  }
};
const isChat = (one: unknown): one is Chat => {
  const chat = one as Chat | null;
  return typeof chat?.id === 'string' && typeof chat.title === 'string' && typeof chat.at === 'number' && Array.isArray(chat.turns);
};
const read = (store: Storage) =>
  safely(() => {
    const found: unknown = JSON.parse(store.getItem(PLACE) ?? 'null');
    return Array.isArray(found) ? found.filter(isChat) : undefined;
  });

/** What there is, and whether it stays on the device. */
export const readChats = () => {
  const kept = safely(() => read(localStorage));
  const here = safely(() => read(sessionStorage)) ?? [];
  if (!kept) return { chats: here, kept: false };
  // Another tab chose to keep them: those of this one join the rest.
  const chats = [...kept, ...here.filter(({ id }) => !kept.some((one) => one.id === id))].sort((a, b) => b.at - a.at);
  return { chats, kept: true };
};
const hasPictures = ({ turns }: Chat) => turns.some(({ pictures }) => pictures);
const withoutPictures = (chat: Chat): Chat => ({ ...chat, turns: chat.turns.map(({ pictures: _, ...turn }) => turn) });
/** In one of the two places, never in both. When it does not fit, the oldest conversations leave their pictures. */
export function keepChats(chats: Chat[], kept: boolean) {
  let list = chats.slice(0, MAX_CHATS);
  safely(() => (kept ? sessionStorage : localStorage).removeItem(PLACE));
  const write = () =>
    safely(() => {
      (kept ? localStorage : sessionStorage).setItem(PLACE, JSON.stringify(list));
      return true;
    });
  while (!write()) {
    const last = list.findLastIndex(hasPictures);
    if (last < 0) return;
    list = list.with(last, withoutPictures(list[last]!));
  }
}

export const openedChat = () => safely(() => sessionStorage.getItem(OPEN)) ?? undefined;
export const keepOpen = (id?: string) => safely(() => (id ? sessionStorage.setItem(OPEN, id) : sessionStorage.removeItem(OPEN)));

/** Tells the assistant, when it is the page already open, that there is one. */
export const ASKED = 'trama:pregunta';
export const leaveQuestion = (text: string) => {
  safely(() => sessionStorage.setItem(WAITING, text));
  window.dispatchEvent(new Event(ASKED));
};
export const takeQuestion = () =>
  safely(() => {
    const text = sessionStorage.getItem(WAITING);
    sessionStorage.removeItem(WAITING);
    return text ?? undefined;
  });

export const titleOf = (question: string) => clip(question.replace(/\s+/g, ' ').trim(), 60);
/** The chat with these turns, first in the list. */
export const withTurns = (chats: Chat[], id: string, turns: Turn[], at: number): Chat[] => {
  const known = chats.find((chat) => chat.id === id);
  return [{ id, at, turns, title: known?.title ?? titleOf(turns[0]?.text ?? '') }, ...chats.filter((chat) => chat.id !== id)];
};
/** What goes back to the assistant: what was said, without what failed. */
export const saidIn = (turns: Turn[]): Said[] =>
  turns.filter(({ failed }) => !failed).map(({ by, text, seen }) => ({ by, text, ...(seen && { seen }) }));

/** The whole conversation as a text to keep or to take to an appointment, with the address of each page. */
export const textOf = ({ title, at, turns }: Chat, site: string) =>
  [
    `${title}\n${longDate(dayOf(new Date(at)))}`,
    ...turns
      .filter(({ failed }) => !failed)
      .map(({ by, text, seen, from = [], with: name }) =>
        by === 'reader'
          ? [`Pregunta\n${text}`, ...(seen ? [`En la imagen se leyó:\n${seen}`] : [])].join('\n\n')
          : [
              `Respuesta${name ? ` (${name})` : ''}`,
              withoutMarks(text, site),
              ...(from.length ? ['Páginas:', ...from.map((page) => `- ${page.title}: ${site}${page.href}`)] : []),
            ].join('\n'),
      ),
    'Lo escribió una inteligencia artificial con lo que publica Trama. Puede equivocarse: leé las páginas.',
  ].join('\n\n') + '\n';
