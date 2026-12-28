import type { Chat, Turn } from './chats';
import { MAX_COPIED, MAX_COPY } from './conversation';

/*
 * The conversations that the reader lets Trama read a copy of (`lib/audit.ts`). The yes is for one conversation: others may
 * use the same device, and what they ask is not lent by who was there before. This browser remembers only which copies it
 * sent, by an id that nobody else has, because that is what lets the reader erase them.
 */

const PLACE = 'asistente-copias';
/** They said no: this tab does not ask again. */
const NO = 'asistente-copias-no';
const CHANGED = 'trama:copias';
const ADDRESS = '/api/asistente/copia';
/** Before the server erases it by its age: sent again after that, it would be a new one with old words. */
const LASTS = 85 * 86_400_000;
/** The last day of the yes may be the first one that a copy arrives, and there it lasts 90 more. A week for the clocks. */
const KNOWN = LASTS + 97 * 86_400_000;
const MAX_KNOWN = 200;
const PATIENCE = 15_000;

interface Lent {
  chat: string;
  copy: string;
  /** When they said yes. */
  at: number;
  /** It has to be erased, and nobody confirmed that it is. */
  gone?: boolean;
}
const isLentOne = (one: unknown): one is Lent => {
  const { chat, copy, at } = (one ?? {}) as Partial<Lent>;
  return typeof chat === 'string' && typeof copy === 'string' && typeof at === 'number';
};
const read = (): Lent[] => {
  try {
    const found: unknown = JSON.parse(localStorage.getItem(PLACE) ?? '[]');
    // What is older was erased there by its age.
    return Array.isArray(found) ? found.filter(isLentOne).filter(({ at }) => at > Date.now() - KNOWN) : [];
  } catch {
    return [];
  }
};
const tell = () => window.dispatchEvent(new Event(CHANGED));
const write = (all: Lent[]) => {
  try {
    if (all.length) localStorage.setItem(PLACE, JSON.stringify(all));
    else localStorage.removeItem(PLACE);
    return true;
  } catch {
    return false;
  } finally {
    tell();
  }
};
const lentOf = (chat: string) => read().find((one) => one.chat === chat && !one.gone && one.at > Date.now() - LASTS);
export const isLent = (chat: string) => Boolean(lentOf(chat));
export const hasCopies = () => read().length > 0;

/** Where the storage is closed, as long as the page. */
let no = false;
export const saidNo = () => {
  try {
    return no || sessionStorage.getItem(NO) !== null;
  } catch {
    return no;
  }
};
export function sayNo() {
  no = true;
  try {
    sessionStorage.setItem(NO, '1');
  } catch {
    // It lasts as long as the page.
  }
  tell();
}
export function onLending(changed: () => void) {
  window.addEventListener(CHANGED, changed);
  window.addEventListener('storage', changed);
  return () => {
    window.removeEventListener(CHANGED, changed);
    window.removeEventListener('storage', changed);
  };
}

/**
 * What can be lent: up to the first picture. From there on, the answers repeat what was read in it, and nobody can tell
 * which of those words say who somebody is.
 */
export const lendable = (turns: Turn[]) => {
  const at = turns.findIndex(({ pictures, seen }) => pictures ?? seen);
  return at < 0 ? turns : turns.slice(0, at);
};

const send = (method: 'POST' | 'DELETE', body: object) =>
  fetch(ADDRESS, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(PATIENCE),
  }).then(
    ({ ok }) => ok,
    () => false,
  );
/** One after the other, in all the tabs: a copy on its way does not arrive after the order to erase it. */
const inLine = async <T>(work: () => Promise<T>): Promise<T> => navigator.locks.request(PLACE, work);

/**
 * Erases the copies of those conversations, or all of them, and any that could not be erased before. It says whether none of
 * them is left. That they have to go is written down before anything waits: if the page closes, the next visit does it.
 */
export function takeBack(chats?: string[]) {
  const before = read();
  const marked = before.map((one) => (one.gone || !chats || chats.includes(one.chat) ? { ...one, gone: true } : one));
  if (!marked.some(({ gone }) => gone)) return Promise.resolve(true);
  write(marked);
  return inLine(async () => {
    // Also those that could not be written down, in a storage that is full.
    const ids = [...new Set([...marked, ...read()].flatMap(({ gone, copy }) => (gone ? [copy] : [])))];
    if (!(await send('DELETE', { ids }))) return false;
    return write(read().filter(({ copy }) => !ids.includes(copy)));
  });
}

/** A copy of one that was lent, as it is now. What does not arrive goes with the next answer. */
export const lend = ({ id, turns }: Pick<Chat, 'id' | 'turns'>) => {
  if (!isLent(id)) return Promise.resolve();
  return inLine(async () => {
    // They may have taken it back while this waited.
    const lent = lentOf(id);
    let last = lendable(turns)
      .slice(-MAX_COPIED)
      .map(({ by, text, from, only, help, failed, with: name }) => ({
        by,
        text,
        from: from?.map(({ href }) => href),
        only,
        help,
        failed,
        with: name,
      }));
    while (last.length > 1 && JSON.stringify(last).length > MAX_COPY) last = last.slice(1);
    if (lent && last.length) await send('POST', { id: lent.copy, turns: last });
  });
};
/** The yes, for this conversation. It says whether it could be written down: without that it could not be erased, so nothing goes. */
export function lendFrom(chat: Pick<Chat, 'id' | 'turns'>) {
  const all = read();
  const one = { chat: chat.id, copy: crypto.randomUUID(), at: Date.now() };
  if (all.length >= MAX_KNOWN || !write([...all, one])) return false;
  void lend(chat);
  return true;
}
/** The same conversation, with another id. */
export const lentAs = (from: string, to: string) => {
  const all = read();
  if (all.some(({ chat }) => chat === from)) write(all.map((one) => (one.chat === from ? { ...one, chat: to } : one)));
};
