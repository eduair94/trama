import * as z from 'zod';
import { NATIONAL_LINE } from '@/content/help';
import { MAX_COPIED, MAX_COPY, MAX_REPLY } from './conversation';
import { takeTurn } from './daily';
import { today } from './dates';
import { all, get, now, run } from './db';

/*
 * Copies of conversations with the assistant, to read where it answers badly and put it right (owner, 2026-12-28). Only of
 * who said yes to it (`lib/lend.ts`), and without who they are: no account, address or hour, and what could tell it is taken
 * out of the words. A person reads them in the panel; no job or model does, nothing of them goes to a log, and they are
 * erased after `COPY_DAYS`, or before when the reader says so.
 */

export const COPY_DAYS = 90;
/** New ones in a day, from everybody: nobody fills the disk, and a person can read no more. */
const A_DAY = 200;
const MAX_IDS = 200;

/** As the browser sends it. The pictures and what was read in them stay there. */
export const Copy = z.object({
  /** Made for this copy: the one that the conversation has in an account would lead to it. */
  id: z.uuid(),
  turns: z
    .array(
      z.object({
        by: z.enum(['reader', 'trama']),
        text: z.string().trim().min(1).max(MAX_REPLY),
        from: z
          .array(
            z
              .string()
              .max(300)
              .regex(/^\/(?![/\\])/),
          )
          .max(10)
          .optional(),
        only: z.enum(['pages', 'phones']).optional(),
        help: z.boolean().optional(),
        failed: z.boolean().optional(),
        pictures: z.number().int().positive().max(10).optional(),
        with: z.string().trim().min(1).max(60).optional(),
      }),
    )
    .min(1)
    .max(MAX_COPIED)
    .refine((turns) => JSON.stringify(turns).length <= MAX_COPY),
});
export const Ids = z.object({ ids: z.array(z.uuid()).min(1).max(MAX_IDS) });
type Turns = z.infer<typeof Copy>['turns'];

const MAIL = /[\p{L}\d._%+-]+@[\p{L}\d-]+(?:\.[\p{L}\d-]+)+/gu;
/** Seven digits or more, however they are parted: a phone, an identity card, a date of birth. */
const NUMBER = /(?<![\p{L}\d])\+?\d(?:[ .\-/()]{0,2}\d){6,}(?![\p{L}\d])/gu;
/** With a capital, or it could be any word; «soy» asks for two of them, because «soy Licenciada» is no name. */
const NAME =
  /(?<=\b(?:[Mm]e llamo|[Mm]i nombre es)\s+)\p{Lu}\p{L}+(?:\s+\p{Lu}\p{L}+)*|(?<=\b[Ss]oy\s+)\p{Lu}\p{Ll}+(?:\s+\p{Lu}\p{Ll}+)+/gu;
const digits = (text: string) => text.replace(/\D/g, '');
const PUBLIC = new Set([NATIONAL_LINE.number, NATIONAL_LINE.mobile].map(digits));

/**
 * What tells who somebody is, out of what they wrote; and out of the answers, where it was repeated. The phones of a service
 * stay in an answer: they are what has to be read. A name that is only a word more cannot be told, and the reader knows it.
 */
export function withoutWho(turns: Turns): Turns {
  const said = turns.filter(({ by }) => by === 'reader').map(({ text }) => text);
  const names = new Set(said.flatMap((text) => text.match(NAME) ?? []));
  const mails = new Set(said.flatMap((text) => text.match(MAIL) ?? []).map((mail) => mail.toLowerCase()));
  const numbers = new Set(said.flatMap((text) => text.match(NUMBER) ?? []).map(digits));
  return turns.map((turn) => {
    const mine = turn.by === 'reader';
    let text = turn.text
      .replace(MAIL, (mail) => (mine || mails.has(mail.toLowerCase()) ? '[correo]' : mail))
      .replace(NUMBER, (number) => (!PUBLIC.has(digits(number)) && (mine || numbers.has(digits(number))) ? '[número]' : number));
    // They are only letters and spaces.
    for (const name of names) text = text.replace(new RegExp(`(?<!\\p{L})${name}(?!\\p{L})`, 'gu'), '[nombre]');
    return { ...turn, text };
  });
}

/** Keeps one, or the same one as it is now. It says whether it did. */
export function keepCopy({ id, turns }: z.infer<typeof Copy>) {
  const words = JSON.stringify(withoutWho(turns));
  // The day stays the first one: going on with it does not make it last longer.
  if (Number(run('UPDATE copies SET turns = ?, read_at = NULL WHERE id = ?', words, id).changes)) return true;
  if (!takeTurn('copias', A_DAY)) return false;
  run('INSERT INTO copies (id, day, turns) VALUES (?, ?, ?)', id, today(), words);
  return true;
}
/** Whoever has the id is who sent it: only that browser knows it. */
export const forgetCopies = (ids: string[]) =>
  void run('DELETE FROM copies WHERE id IN (SELECT value FROM json_each(?))', JSON.stringify(ids));
export const forgetOldCopies = () => Number(run("DELETE FROM copies WHERE day < date(?, '-' || ? || ' days')", today(), COPY_DAYS).changes);

/** For the panel: those that nobody read, the newest first. */
export const copiesToRead = (max = 30) =>
  all<{ id: string; day: string; turns: string }>(
    'SELECT id, day, turns FROM copies WHERE read_at IS NULL ORDER BY day DESC, rowid DESC LIMIT ?',
    max,
  ).map(({ turns, ...rest }) => ({ ...rest, turns: JSON.parse(turns) as Turns }));
export const copiesWaiting = () => get<{ n: number }>('SELECT count(*) n FROM copies WHERE read_at IS NULL')!.n;
export const copyRead = (id: string) => void run('UPDATE copies SET read_at = ? WHERE id = ?', now(), id);
