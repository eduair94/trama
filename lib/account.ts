import { createHash, randomBytes } from 'node:crypto';
import { PROCESSES } from '@/content/processes';
import { wholeChatsOf } from './account-chats';
import { all, get, now, run, transaction } from './db';
import { alertOf, deleteAlertOf } from './job-alerts';
import { isTopic, type Topic } from './site';
import { storiesById, type Story } from './stories';
import { deleteSubscription } from './subscribers';

/**
 * What a signed-in reader keeps here: a mail, what they follow, the stories they saved, the browsers they asked to be told
 * in and, only when they say so, their conversations with the assistant (`lib/account-chats.ts`). No name, no photo, and
 * nothing about which pages they read.
 */
export interface Account {
  id: number;
  email: string;
  created_at: string;
  /** This visit and the one before: what came in between is new to this reader. */
  seen_at: string;
  seen_before: string;
  /** Whether their conversations with the assistant are kept: `null` until they answer. */
  keeps_chats: 0 | 1 | null;
}

const SESSION_DAYS = 180;
const DAY = 86_400_000;
export const SESSION_SECONDS = SESSION_DAYS * 86_400;
const digest = (token: string) => createHash('sha256').update(token).digest('base64url');

/**
 * Notes who came in and opens a session. Returns its token, for the browser: the database keeps only the digest. The
 * account is the address, which both ways to come in prove, and not Firebase's id: one of those can join a second way in
 * that somebody else put there before.
 */
export function signIn(email: string) {
  const token = randomBytes(32).toString('base64url');
  transaction(() => {
    const time = now();
    run(
      'INSERT INTO accounts (email, created_at, seen_at, seen_before) VALUES (?1, ?2, ?2, ?2) ON CONFLICT (email) DO NOTHING',
      email,
      time,
    );
    run(
      'INSERT INTO sessions (digest, account_id, created_at, expires_at) SELECT ?, id, ?, ? FROM accounts WHERE email = ?',
      digest(token),
      time,
      new Date(Date.now() + SESSION_DAYS * DAY).toISOString(),
      email,
    );
  });
  return token;
}

/** The account a token opens, while its session lasts. */
export const accountBy = (token: string) =>
  get<Account & { session: string }>(
    `SELECT a.id, a.email, a.created_at, a.seen_at, a.seen_before, a.keeps_chats, s.digest session
     FROM sessions s JOIN accounts a ON a.id = s.account_id WHERE s.digest = ? AND s.expires_at > ?`,
    digest(token),
    now(),
  );

/** Closing a session also ends the notices of its browser. */
export const signOut = (session: string) => void run('DELETE FROM sessions WHERE digest = ?', session);
export const signOutEverywhere = (account: number) => void run('DELETE FROM sessions WHERE account_id = ?', account);
export const forgetOldSessions = () => Number(run('DELETE FROM sessions WHERE expires_at < ?', now()).changes);

/** Everything goes: the account with what hangs from it, and the newsletter of that address. */
export const deleteAccount = ({ id, email }: Pick<Account, 'id' | 'email'>) =>
  transaction(() => {
    deleteSubscription(email);
    deleteAlertOf(email);
    run('DELETE FROM accounts WHERE id = ?', id);
  });
export const hasAccount = (email: string) => Boolean(get('SELECT 1 FROM accounts WHERE email = ?', email));

const SAME_VISIT = 3_600_000;
/** From when things are new to this reader. The pages they open within an hour are one visit. */
export function noteVisit({ id, seen_at, seen_before }: Account) {
  if (Date.now() - Date.parse(seen_at) < SAME_VISIT) return seen_before;
  run('UPDATE accounts SET seen_before = seen_at, seen_at = ? WHERE id = ? AND seen_at = ?', now(), id, seen_at);
  return seen_at;
}

/**
 * Only the topics of the news and the commitments: public matters. Following a disorder or a service would leave written
 * here something about the reader's health.
 */
export const FOLLOWABLE = {
  tema: isTopic,
  proceso: (key: string) => PROCESSES.some((process) => process.slug === key),
};
export type FollowKind = keyof typeof FOLLOWABLE;
export const isFollowable = (kind: string, key: string): kind is FollowKind =>
  Object.hasOwn(FOLLOWABLE, kind) && FOLLOWABLE[kind as FollowKind](key);

export interface Follows {
  tema: Topic[];
  proceso: string[];
}
export function followsOf(account: number): Follows {
  const rows = all<{ kind: FollowKind; key: string }>('SELECT kind, key FROM follows WHERE account_id = ?', account).filter(
    ({ kind, key }) => isFollowable(kind, key),
  );
  const keys = (kind: FollowKind) => rows.filter((row) => row.kind === kind).map((row) => row.key);
  return { tema: keys('tema') as Topic[], proceso: keys('proceso') };
}
export function follow(account: number, kind: FollowKind, key: string, on: boolean) {
  if (on) run('INSERT OR IGNORE INTO follows (account_id, kind, key, created_at) VALUES (?, ?, ?, ?)', account, kind, key, now());
  else run('DELETE FROM follows WHERE account_id = ? AND kind = ? AND key = ?', account, kind, key);
}
/** What they already followed keeps the day they began. */
export const followOnly = (account: number, follows: Follows) =>
  transaction(() => {
    for (const kind of Object.keys(FOLLOWABLE) as FollowKind[]) {
      run(
        'DELETE FROM follows WHERE account_id = ? AND kind = ? AND key NOT IN (SELECT value FROM json_each(?))',
        account,
        kind,
        JSON.stringify(follows[kind]),
      );
      for (const key of follows[kind]) follow(account, kind, key, true);
    }
  });
/** How many stories came out after a moment, and after they began to follow what each one is about. */
export const newsSince = (account: number, since: string) =>
  get<{ n: number }>(
    `SELECT count(DISTINCT s.id) n FROM follows f
     JOIN stories s ON (f.kind = 'tema' AND s.topic = f.key) OR (f.kind = 'proceso' AND s.process = f.key)
     WHERE f.account_id = ? AND s.status = 'published' AND coalesce(s.published_at, s.created_at) > max(f.created_at, ?)`,
    account,
    since,
  )!.n;

const SAVED_MAX = 500;
export const savedBy = (account: number) =>
  storiesById(
    all<{ story_id: number }>('SELECT story_id FROM saved WHERE account_id = ? ORDER BY created_at DESC, story_id DESC', account).map(
      (row) => row.story_id,
    ),
  );
export const hasSaved = (account: number, story: number) =>
  Boolean(get('SELECT 1 FROM saved WHERE account_id = ? AND story_id = ?', account, story));
export function save(account: number, story: Pick<Story, 'id'>, on: boolean) {
  if (!on) return void run('DELETE FROM saved WHERE account_id = ? AND story_id = ?', account, story.id);
  run(
    `INSERT OR IGNORE INTO saved (account_id, story_id, created_at)
     SELECT ?1, ?2, ?3 WHERE (SELECT count(*) FROM saved WHERE account_id = ?1) < ?4`,
    account,
    story.id,
    now(),
    SAVED_MAX,
  );
}

/** What we have about this person, for them to take away (ley 18.331, artículo 14). */
export function dataOf(account: Account) {
  const { tema, proceso } = followsOf(account.id);
  return {
    correo: account.email,
    creada: account.created_at,
    ultima_visita: account.seen_at,
    temas: tema,
    compromisos: proceso,
    notas_guardadas: all(
      'SELECT s.title titulo, s.slug, g.created_at guardada FROM saved g JOIN stories s ON s.id = g.story_id WHERE g.account_id = ?',
      account.id,
    ),
    conversaciones: wholeChatsOf(account.id),
    boletin: get('SELECT edition edicion, confirmed_at confirmada FROM subscribers WHERE email = ?', account.email) ?? null,
    avisos_de_trabajo: alertOf(account.email) ?? null,
    sesiones: all('SELECT created_at abierta, expires_at vence FROM sessions WHERE account_id = ?', account.id),
    avisos: all('SELECT endpoint direccion, created_at desde FROM devices WHERE account_id = ?', account.id),
  };
}
