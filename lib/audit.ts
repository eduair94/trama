import * as z from 'zod';
import { NATIONAL_LINE } from '@/content/help';
import { MAX_COPIED, MAX_COPY, MAX_REPLY } from './conversation';
import { takeTurn } from './daily';
import { today } from './dates';
import { all, get, now, run } from './db';

/*
 * Copies of conversations with the assistant, to read where it answers badly and put it right (owner, 2026-12-28). Only of
 * those that their reader said yes to (`lib/lend.ts`), and without who they are: no account, address or hour, and what could tell it is taken
 * out of the words. A person reads them in the panel; no job or model does, nothing of them goes to a log, and they are
 * erased after `COPY_DAYS`, or before when the reader says so.
 */

export const COPY_DAYS = 90;
/** New ones in a day, from everybody: nobody fills the disk, and a person can read no more. */
const A_DAY = 200;
const MAX_IDS = 200;

/** As the browser sends it: up to the first picture, because the answers after it repeat what it says. */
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
        with: z.string().trim().min(1).max(60).optional(),
      }),
    )
    .min(1)
    .max(MAX_COPIED)
    .refine((turns) => JSON.stringify(turns).length <= MAX_COPY),
});
export const Ids = z.object({ ids: z.array(z.uuid()).min(1).max(MAX_IDS) });
type Turns = z.infer<typeof Copy>['turns'];

/*
 * They read what anybody sends, so each one stops soon: a run of letters has one place to begin and a length, or a long text
 * would keep the whole site waiting (`tests/audit.test.ts` measures it).
 */
const MAIL = /(?<![\p{L}\d._%+-])[\p{L}\d._%+-]{1,64} ?@ ?[\p{L}\d-]{1,63}(?:\.[\p{L}\d-]{1,63}){1,5}/gu;
/** Seven digits or more, however they are parted, or a day written with numbers: a phone, an identity card, a birthday. */
const NUMBER = /(?<!\d)\+?\d(?:[\s.\-–—_/()]{0,3}\d){6,}|(?<!\d)\d{1,2}([/.-])\d{1,2}\1\d{2,4}(?!\d)/gu;
/** What goes between two names: nothing more than a space, «de la», the letter of another one, or a dash. */
const LINK = String.raw`(?:-|\s(?:(?:de|del|da|dos|la|las|los|\p{Lu}\.)\s){0,2})`;
const LEAD = /(?<!\p{L})(me\s{1,3}llamo|mi\s{1,3}nombre\s{1,3}es|soy)[\s:]{1,3}/giu;
const CALLED = new RegExp(String.raw`^\p{Lu}\p{L}{1,30}(?:${LINK}\p{Lu}\p{L}{1,30}){0,4}`, 'u');
/** «Soy» asks for two of them, written as names are: «soy Licenciada» is none. */
const IS = new RegExp(String.raw`^\p{Lu}\p{Ll}{1,30}(?:${LINK}\p{Lu}\p{Ll}{1,30}){1,4}`, 'u');
const MAX_NAMES = 12;
/** The words of the names that somebody says are theirs. */
const namesIn = (text: string) =>
  [...text.matchAll(LEAD)].slice(0, MAX_NAMES).flatMap((lead) => {
    const rest = text.slice(lead.index + lead[0].length, lead.index + lead[0].length + 200);
    const name = (/^soy$/i.test(lead[1]!) ? IS : CALLED).exec(rest)?.[0] ?? '';
    return name.match(/\p{Lu}\p{L}+/gu) ?? [];
  });

const letters = (mail: string) => mail.replaceAll(' ', '').toLowerCase();
/**
 * What two ways of writing a number share: the same phone goes with the code of the country and without it, and next to
 * another one. Eight digits in a row tell it.
 */
const partsOf = (number: string) => {
  const digits = number.replace(/\D/g, '');
  return Array.from({ length: Math.max(1, digits.length - 7) }, (_, at) => digits.slice(at, at + 8));
};
/** The help line is nobody's. It is set apart first: a phone or an identity card may be written next to it. */
const HELP_LINE = new RegExp(
  String.raw`((?<!\d)(?:${[NATIONAL_LINE.number, NATIONAL_LINE.mobile]
    .map((line) =>
      line
        .replace(/\D/g, '')
        .split('')
        .join(String.raw`[\s.-]?`),
    )
    .join('|')})(?!\d))`,
  'g',
);
/** The odd ones are the help line. */
const besideTheLine = (text: string) => text.split(HELP_LINE);

/**
 * What tells who somebody is, out of what they wrote; and out of the answers, where it was repeated. The phones of a service
 * stay in an answer: they are what has to be read. A name that is only a word more cannot be told, and the reader knows it.
 */
export function withoutWho(turns: Turns): Turns {
  const said = turns.filter(({ by }) => by === 'reader').map(({ text }) => text);
  const names = [...new Set(said.flatMap(namesIn))].slice(0, MAX_NAMES).join('|');
  const name = names && new RegExp(String.raw`(?<!\p{L})(?:${names})(?:${LINK}(?:${names}))*(?!\p{L})`, 'gu');
  const mails = new Set(said.flatMap((text) => text.match(MAIL) ?? []).map(letters));
  const numbers = new Set(
    said
      .flatMap(besideTheLine)
      .flatMap((text) => text.match(NUMBER) ?? [])
      .flatMap(partsOf),
  );
  const hide = (number: string, mine: boolean) => (mine || partsOf(number).some((part) => numbers.has(part)) ? '[número]' : number);
  return turns.map((turn) => {
    const mine = turn.by === 'reader';
    const text = besideTheLine(turn.text.replace(MAIL, (mail) => (mine || mails.has(letters(mail)) ? '[correo]' : mail)))
      .map((part, at) => (at % 2 ? part : part.replace(NUMBER, (number) => hide(number, mine))))
      .join('');
    return { ...turn, text: name ? text.replace(name, '[nombre]') : text };
  });
}

/** Whether there is one with that id: a new one has more limits. */
export const isKept = (id: string) => Boolean(get('SELECT 1 FROM copies WHERE id = ?', id));
/** Keeps one, or the same one as it is now. It says whether it did. */
export function keepCopy({ id, turns }: z.infer<typeof Copy>) {
  // Before the work of cleaning it.
  const known = isKept(id);
  if (!known && !takeTurn('copias', A_DAY)) return false;
  const words = JSON.stringify(withoutWho(turns));
  // The day stays the first one: going on with it does not make it last longer. With nothing new, whoever read it is done.
  if (known) run('UPDATE copies SET turns = ?1, version = version + 1, read_at = NULL WHERE id = ?2 AND turns <> ?1', words, id);
  else run('INSERT INTO copies (id, day, turns) VALUES (?, ?, ?)', id, today(), words);
  return true;
}
/** Whoever has the id is who sent it: only that browser knows it. */
export const forgetCopies = (ids: string[]) =>
  void run('DELETE FROM copies WHERE id IN (SELECT value FROM json_each(?))', JSON.stringify(ids));
export const forgetOldCopies = () =>
  Number(run("DELETE FROM copies WHERE day <= date(?, '-' || ? || ' days')", today(), COPY_DAYS).changes);

/** For the panel: those that nobody read, the newest first. */
export const copiesToRead = (max = 30) =>
  all<{ id: string; day: string; version: number; turns: string }>(
    'SELECT id, day, version, turns FROM copies WHERE read_at IS NULL ORDER BY day DESC, rowid DESC LIMIT ?',
    max,
  ).map(({ turns, ...rest }) => ({ ...rest, turns: JSON.parse(turns) as Turns }));
export const copiesWaiting = () => get<{ n: number }>('SELECT count(*) n FROM copies WHERE read_at IS NULL')!.n;
/** `version`: the one that was read. If its reader went on since, it still waits. */
export const copyRead = (id: string, version: number) =>
  void run('UPDATE copies SET read_at = ? WHERE id = ? AND version = ?', now(), id, version);
