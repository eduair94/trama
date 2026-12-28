import type { From, Said } from './conversation';
import { dayOf, longDate } from './dates';
import { withoutMarks } from './marks';
import { clip } from './text';

/*
 * The conversations with the assistant, in the reader's browser. They last as long as the tab; whoever wants to find them
 * another day says so, because others may use the same device. Whoever signed in and says so has them in their account
 * (`lib/account-chats.ts`), and then only what is not there yet stays in the tab.
 * Whether Trama may read a copy is another question (`lib/lend.ts`).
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
  /** Of one that is in the reader's account: which one these turns are, there. */
  version?: number;
  /** Its last words are in the account, and not here yet. */
  away?: boolean;
  /** It has something that the account does not have yet. */
  unsaved?: boolean;
}

const PLACE = 'asistente';
/** Another page leaves a question here for the assistant to answer: in the address it would stay in the history. */
const WAITING = 'asistente-pregunta';
/** Which one this tab had open: whoever goes to read a source and comes back finds it as it was. */
const OPEN = 'asistente-abierta';
const MAX_CHATS = 30;
/** What one takes in an account: questions with their answers, and letters. */
export const MAX_TURNS = 400;
export const MAX_KEPT = 400_000;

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
const read = (store: () => Storage, place = PLACE) =>
  safely(() => {
    const found: unknown = JSON.parse(store().getItem(place) ?? 'null');
    return Array.isArray(found) ? found.filter(isChat) : undefined;
  });
const tab = () => sessionStorage;
const device = () => localStorage;
/** In a tab each account has a place of its own: whoever signs in after somebody left does not find what they said. */
const placeOf = (who?: number) => (who === undefined ? PLACE : `${PLACE}-${who}`);

export const byTime = (chats: Chat[]) => chats.toSorted((a, b) => b.at - a.at);
/** Of two copies of one, the last to change; when neither did, the first. The last to speak goes first. */
export const newest = (chats: Chat[]) => [...Map.groupBy(byTime(chats), ({ id }) => id).values()].map(([last]) => last!);
/** Whether one says all that the other does, and maybe goes on. */
export const goesOn = (chat: Chat, from: Chat) =>
  from.turns.every(({ by, text }, at) => chat.turns[at]?.by === by && chat.turns[at].text === text);
/** What was said in this tab. What was said before signing in is of whoever signs in. */
export const chatsInTab = (who?: number) => newest([...(read(tab, placeOf(who)) ?? []), ...(who === undefined ? [] : (read(tab) ?? []))]);
/** What somebody chose to keep on this device. */
export const chatsOnDevice = () => read(device) ?? [];
/** What there is, and whether it stays on the device. `who`: the account of the reader, when they are in one. */
export const readChats = (who?: number) => {
  const kept = read(device);
  const here = chatsInTab(who);
  // Another tab chose to keep them: those of this one join the rest.
  return kept ? { chats: newest([...kept, ...here]), kept: true } : { chats: here, kept: false };
};
const hasPictures = ({ turns }: Chat) => turns.some(({ pictures }) => pictures);
const withoutPictures = (chat: Chat): Chat => ({ ...chat, turns: chat.turns.map(({ pictures: _, ...turn }) => turn) });
/** As much of one as an account takes: first go the pictures, from the oldest, and then the oldest questions. */
export function fitted(chat: Chat): Chat {
  let { turns } = chat;
  const isBig = () => turns.length > MAX_TURNS || JSON.stringify(turns).length > MAX_KEPT;
  while (isBig()) {
    const at = turns.findIndex(({ pictures }) => pictures);
    if (at >= 0) turns = turns.with(at, (({ pictures: _, ...turn }) => turn)(turns[at]!));
    // Always from a question on.
    else
      turns = turns.slice(
        Math.max(
          1,
          turns.findIndex(({ by }, index) => index > 0 && by === 'reader'),
        ),
      );
  }
  return { ...chat, turns };
}
/** On the device or in the tab. When they do not fit, the oldest conversations leave their pictures. */
export function keepChats(chats: Chat[], kept: boolean, who?: number) {
  if (kept) safely(() => tab().removeItem(placeOf(who)));
  if (who !== undefined) safely(() => tab().removeItem(PLACE));
  let list = chats.slice(0, MAX_CHATS);
  const fits = () =>
    safely(() => {
      (kept ? device() : tab()).setItem(kept ? PLACE : placeOf(who), JSON.stringify(list));
      return true;
    });
  while (!fits()) {
    const last = list.findLastIndex(hasPictures);
    if (last < 0) return;
    list = list.with(last, withoutPictures(list[last]!));
  }
}
export const forgetDevice = () => void safely(() => device().removeItem(PLACE));
/** One that is in the account now, as it was here: if it changed since, it stays. */
export function dropFromDevice({ id, at }: Pick<Chat, 'id' | 'at'>) {
  const left = chatsOnDevice().filter((chat) => chat.id !== id || chat.at !== at);
  if (left.length) safely(() => device().setItem(PLACE, JSON.stringify(left)));
  else forgetDevice();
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
/** What the account says there is, with what this page knows of each one. What it does not have any more goes. */
export function joined(chats: Chat[], listed: Pick<Chat, 'id' | 'title' | 'at' | 'version'>[]): Chat[] {
  const known = new Map(chats.map((chat) => [chat.id, chat]));
  const there = listed.map((row) => {
    const mine = known.get(row.id);
    if (mine?.unsaved) return mine;
    if (mine && !mine.away && mine.version === row.version) return { ...mine, title: row.title };
    // The version stays the one of the turns: saved with the new one, they would take the place of what was said there.
    return { ...row, version: mine?.version, turns: mine?.turns ?? [], away: true };
  });
  const ours = chats.filter(({ id, unsaved }) => unsaved && !listed.some((row) => row.id === id));
  return byTime([...ours, ...there]);
}

/** The chat with these turns, first in the list. */
export const withTurns = (chats: Chat[], id: string, turns: Turn[], at: number): Chat[] => {
  const known = chats.find((chat) => chat.id === id);
  const title = known?.title ?? titleOf(turns[0]?.text ?? '');
  return [{ id, at, turns, title, ...(known?.version && { version: known.version }) }, ...chats.filter((chat) => chat.id !== id)];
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
