import type { Chat } from './chats';
import { MAX_COPIED, MAX_COPY } from './conversation';

/*
 * Whether the reader lets Trama read copies of their conversations with the assistant (`lib/audit.ts`), and which ones went.
 * It is asked once and lives in this browser: without a yes here, nothing is sent.
 */

const PLACE = 'asistente-copias';
const CHANGED = 'trama:copias';
const ADDRESS = '/api/asistente/copia';
/** The oldest were erased by their age long before. */
const MAX_KNOWN = 200;
/** In place of its conversation, for a copy that has to be erased and could not be yet. */
const GONE = '';

interface Lent {
  yes: boolean;
  /** Each conversation with the id of its copy, that nobody else has: it is what lets them erase it. */
  sent: [chat: string, copy: string][];
}
const read = (): Lent | undefined => {
  try {
    const found = JSON.parse(localStorage.getItem(PLACE) ?? 'null') as Lent | null;
    return typeof found?.yes === 'boolean' && Array.isArray(found.sent) ? found : undefined;
  } catch {
    return undefined;
  }
};
/** Whether it could be written: without that there is no yes to go by, nor a way to erase what was sent. */
const write = (lent: Lent) => {
  try {
    localStorage.setItem(PLACE, JSON.stringify({ ...lent, sent: lent.sent.slice(-MAX_KNOWN) }));
    window.dispatchEvent(new Event(CHANGED));
    return true;
  } catch {
    return false;
  }
};

/** What they said, or nothing when they were not asked yet. */
export const lends = () => read()?.yes;
export function onLending(tell: () => void) {
  window.addEventListener(CHANGED, tell);
  window.addEventListener('storage', tell);
  return () => {
    window.removeEventListener(CHANGED, tell);
    window.removeEventListener('storage', tell);
  };
}

const send = (method: 'POST' | 'DELETE', body: object) =>
  fetch(ADDRESS, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(
    ({ ok }) => ok,
    () => false,
  );

/** One after the other, in all the tabs: a copy on its way does not arrive after the order to erase it. */
const inLine = async <T>(work: () => Promise<T>): Promise<T> => navigator.locks.request(PLACE, work);

/**
 * Erases the copies of those conversations, or all of them, and any that could not be erased before. It says whether none of
 * them is left; if some is, the next visit tries again.
 */
export const takeBack = (chats?: string[]) =>
  inLine(async () => {
    const lent = read();
    if (!lent) return true;
    const sent = lent.sent.map(([chat, copy]): Lent['sent'][number] => [!chats || chats.includes(chat) ? GONE : chat, copy]);
    const ids = sent.filter(([chat]) => chat === GONE).map(([, copy]) => copy);
    if (!ids.length) return true;
    write({ ...lent, sent });
    if (!(await send('DELETE', { ids }))) return false;
    // What they said meanwhile stays.
    const after = read();
    if (after) write({ ...after, sent: after.sent.filter(([, copy]) => !ids.includes(copy)) });
    return true;
  });

/** With a no, what was sent before is erased too. */
export function decide(yes: boolean) {
  write({ yes, sent: read()?.sent ?? [] });
  return yes ? Promise.resolve(true) : takeBack();
}

/** A copy of one, as it is now. What does not arrive goes with the next answer: the reader has nothing to do about it. */
export const lend = ({ id, turns }: Pick<Chat, 'id' | 'turns'>) =>
  inLine(async () => {
    const lent = read();
    if (!lent?.yes || !turns.length) return;
    const known = lent.sent.find(([chat]) => chat === id)?.[1];
    const copy = known ?? crypto.randomUUID();
    // Before it goes: a copy that this browser does not know could not be erased from here.
    if (!known && !write({ ...lent, sent: [...lent.sent, [id, copy]] })) return;
    let last = turns.slice(-MAX_COPIED).map(({ by, text, from, only, help, failed, pictures, with: name }) => ({
      by,
      text,
      from: from?.map(({ href }) => href),
      only,
      help,
      failed,
      pictures: pictures?.length,
      with: name,
    }));
    while (last.length > 1 && JSON.stringify(last).length > MAX_COPY) last = last.slice(1);
    await send('POST', { id: copy, turns: last });
  });
