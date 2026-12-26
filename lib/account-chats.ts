import { randomInt } from 'node:crypto';
import * as z from 'zod';
import type { Account } from './account';
import { MAX_PICTURES } from './attached';
import { type Chat, MAX_KEPT, MAX_TURNS } from './chats';
import { MAX_REPLY, MAX_SEEN } from './conversation';
import { all, get, run, transaction } from './db';

/*
 * The conversations with the assistant of the readers who asked for them to be in their account (owner, 2026-12-26), so
 * that they can go on from another device. They may talk about somebody's health: nothing here is read by anybody but that
 * reader, no job looks at them, and nothing of them goes to a log.
 */

/** How many an account holds: the oldest leave. */
export const MAX_IN_ACCOUNT = 50;

const words = (most: number) => z.string().trim().min(1).max(most);
/** As the browser has it (`Chat`). It comes from there, so each thing is looked at before it is written. */
export const Given = z.object({
  id: z.uuid(),
  title: words(80),
  at: z.number().int().positive(),
  /** The one this browser had read, or nothing when it is new. */
  version: z.number().int().positive().optional(),
  turns: z
    .array(
      z.object({
        by: z.enum(['reader', 'trama']),
        text: words(MAX_REPLY),
        seen: words(MAX_SEEN).optional(),
        pictures: z
          .array(z.string().regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/))
          .max(MAX_PICTURES)
          .optional(),
        // Only pages of this site.
        from: z
          .array(
            z.object({
              title: words(300),
              href: z
                .string()
                .max(300)
                .regex(/^\/(?![/\\])/),
            }),
          )
          .max(10)
          .optional(),
        next: z.array(words(200)).max(5).optional(),
        only: z.enum(['pages', 'phones']).optional(),
        with: words(60).optional(),
        choose: z.boolean().optional(),
        help: z.boolean().optional(),
        failed: z.boolean().optional(),
      }),
    )
    .min(1)
    .max(MAX_TURNS)
    .refine((turns) => JSON.stringify(turns).length <= MAX_KEPT),
});
type Given = z.infer<typeof Given>;

/** What the list needs: the words are asked for when one is opened. */
export type Listed = Pick<Chat, 'id' | 'title' | 'at'> & { version: number };
export const chatsOf = (account: number) =>
  all<Listed>('SELECT id, title, at, version FROM chats WHERE account_id = ? ORDER BY at DESC', account);

const whole = ({ turns, ...rest }: Listed & { turns: string }) => ({ ...rest, turns: JSON.parse(turns) as Chat['turns'] });
export function chatOf(account: number, id: string) {
  const row = get<Listed & { turns: string }>(
    'SELECT id, title, at, version, turns FROM chats WHERE account_id = ? AND id = ?',
    account,
    id,
  );
  return row && whole(row);
}
export const wholeChatsOf = (account: number) =>
  all<Listed & { turns: string }>('SELECT id, title, at, version, turns FROM chats WHERE account_id = ? ORDER BY at DESC', account).map(
    whole,
  );

/** Never one that was already used: after one is deleted and brought back, whoever read it before has to read it again. */
const newVersion = () => randomInt(1, 2 ** 47);
/**
 * Its new version. `behind`: another device wrote in it since this one read it, and what is there stays as it is. `off`:
 * they said no, maybe while this was on its way. The name is only that of a new one: after that, `renameChat`.
 */
export const saveChat = (account: number, { id, title, at, version, turns }: Given) =>
  transaction((): number | 'behind' | 'off' => {
    const reader = get<Pick<Account, 'keeps_chats'>>('SELECT keeps_chats FROM accounts WHERE id = ?', account);
    if (!reader?.keeps_chats) return 'off';
    const text = JSON.stringify(turns);
    const known = get<{ version: number; turns: string }>('SELECT version, turns FROM chats WHERE account_id = ? AND id = ?', account, id);
    // Sent again, because the answer did not arrive.
    if (known?.turns === text) return known.version;
    if (known && known.version !== version) return 'behind';
    // The clock of a device may be ahead, and its conversation would stay the first for ever.
    const when = Math.min(at, Date.now());
    const next = newVersion();
    if (known) run('UPDATE chats SET turns = ?, at = ?, version = ? WHERE account_id = ? AND id = ?', text, when, next, account, id);
    else {
      run('INSERT INTO chats (account_id, id, title, at, version, turns) VALUES (?, ?, ?, ?, ?, ?)', account, id, title, when, next, text);
      run(
        `DELETE FROM chats WHERE account_id = ?1 AND id IN
         (SELECT id FROM chats WHERE account_id = ?1 AND id <> ?2 ORDER BY at DESC, id LIMIT -1 OFFSET ?3)`,
        account,
        id,
        MAX_IN_ACCOUNT - 1,
      );
    }
    return next;
  });
export const renameChat = (account: number, id: string, title: string) =>
  void run('UPDATE chats SET title = ? WHERE account_id = ? AND id = ?', title, account, id);
/** The one that was there, for whoever changes their mind. */
export const deleteChat = (account: number, id: string) =>
  transaction(() => {
    const chat = chatOf(account, id);
    run('DELETE FROM chats WHERE account_id = ? AND id = ?', account, id);
    return chat;
  });
export const deleteChats = (account: number) => void run('DELETE FROM chats WHERE account_id = ?', account);

/** Nobody's are kept before they say so. When they say no, those that there were go too. */
export const keepChatsOf = (account: number, on: boolean) =>
  transaction(() => {
    run('UPDATE accounts SET keeps_chats = ? WHERE id = ?', on ? 1 : 0, account);
    if (!on) deleteChats(account);
  });
/** Not now, to a question asked once: it erases nothing, because they may have said yes in another device. */
export const notNow = (account: number) => void run('UPDATE accounts SET keeps_chats = 0 WHERE id = ? AND keeps_chats IS NULL', account);
/** What the reader answered: `undefined` when they were not asked yet. */
export const keepsChats = ({ keeps_chats }: Pick<Account, 'keeps_chats'>) => (keeps_chats === null ? undefined : Boolean(keeps_chats));

/** In bytes, what a conversation may take when it is sent: a letter with an accent takes two. */
export const MAX_BODY = 2 * MAX_KEPT;
