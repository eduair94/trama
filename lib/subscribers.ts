import { randomBytes } from 'node:crypto';
import { all, get, now, run } from './db';
import type { Edition } from './newsletter';

export const isEmail = (text: string) => text.length <= 254 && /^[^\s@<>"',;]+@[^\s@<>"',;.]+(?:\.[^\s@<>"',;.]+)+$/.test(text);

/** The inbox behind an address: what follows a "+" does not change it, and in Gmail neither do the dots. */
export function inboxOf(email: string) {
  const [name = '', domain = ''] = email.toLowerCase().split('@');
  const box = name.split('+')[0]!;
  return /^(gmail|googlemail)\.com$/.test(domain) ? `${box.replaceAll('.', '')}@gmail.com` : `${box}@${domain}`;
}

/**
 * How many mails to confirm go out in a day, of the newsletter and of the offers together: from one visitor (phones share
 * their address with others), to one inbox, and from everybody. The provider's free plan sends 100, and the rest needs its part.
 */
export const CONFIRMATIONS = { minutes: 24 * 60, perVisitor: 15, perInbox: 3, perDay: 50 };

/**
 * Notes who asked to subscribe. Returns the token to confirm with, or nothing when the address is already
 * confirmed (then only its edition may change, once the person confirms again it is them: we send nothing).
 */
export function requestSubscription(email: string, edition: Edition) {
  const address = email.toLowerCase();
  const known = get<{ token: string; confirmed_at: string | null }>('SELECT token, confirmed_at FROM subscribers WHERE email = ?', address);
  if (known?.confirmed_at) return undefined;
  if (known) {
    run('UPDATE subscribers SET edition = ?, created_at = ? WHERE email = ?', edition, now(), address);
    return known.token;
  }
  const token = randomBytes(24).toString('base64url');
  run('INSERT INTO subscribers (email, edition, token, created_at) VALUES (?, ?, ?, ?)', address, edition, token, now());
  return token;
}

export const confirmSubscription = (token: string) =>
  Number(run('UPDATE subscribers SET confirmed_at = coalesce(confirmed_at, ?) WHERE token = ?', now(), token).changes) > 0;

/** Unsubscribing deletes the address: there is no list of people who left. */
export const deleteSubscriber = (token: string) => Number(run('DELETE FROM subscribers WHERE token = ?', token).changes) > 0;

/** The newsletter of somebody who signed in: their address is already proved, so there is nothing to confirm. */
export const editionOf = (email: string) =>
  get<{ edition: Edition }>('SELECT edition FROM subscribers WHERE email = ? AND confirmed_at IS NOT NULL', email)?.edition;
export const subscribeProved = (email: string, edition: Edition) =>
  void run(
    `INSERT INTO subscribers (email, edition, token, created_at, confirmed_at) VALUES (?1, ?2, ?3, ?4, ?4)
     ON CONFLICT (email) DO UPDATE SET edition = excluded.edition, confirmed_at = coalesce(confirmed_at, excluded.confirmed_at)`,
    email,
    edition,
    randomBytes(24).toString('base64url'),
    now(),
  );
export const deleteSubscription = (email: string) => void run('DELETE FROM subscribers WHERE email = ?', email);

export const UNCONFIRMED_DAYS = 7;
export const forgetUnconfirmed = () =>
  Number(
    run(
      'DELETE FROM subscribers WHERE confirmed_at IS NULL AND created_at < ?',
      new Date(Date.now() - UNCONFIRMED_DAYS * 86_400_000).toISOString(),
    ).changes,
  );

export const subscriberCounts = () =>
  all<{ edition: Edition; n: number }>('SELECT edition, count(*) n FROM subscribers WHERE confirmed_at IS NOT NULL GROUP BY edition');
