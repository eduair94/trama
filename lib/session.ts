import { createHmac } from 'node:crypto';
import { cookies } from 'next/headers';
import { sameSecret } from './requests';
import { visitorIfKnown } from './visitor';

const COOKIE = '__Host-revision';
const HOURS = 12;

/** The cookie proves the reviewer typed the key, without carrying it, until the hour it names. */
const sign = (until: number) => `${until}.${createHmac('sha256', process.env.REVIEW_TOKEN!).update(String(until)).digest('base64url')}`;

export const reviewOpen = () => (process.env.REVIEW_TOKEN ?? '').length >= 24;

/**
 * How `ADMINS` names an address: the repository is public, so it holds this and not the address. Only whoever has
 * the key can tell which one it is, and another key makes it worth nothing.
 */
export const adminMark = (email: string) =>
  createHmac('sha256', process.env.REVIEW_TOKEN!).update(`cuenta:${email.toLowerCase()}`).digest('base64url');

/** Whether the account that is in opens the panels. If it cannot be told, it does not. */
export async function isAdmin() {
  const admins = (process.env.ADMINS ?? '').split(',').filter(Boolean);
  if (!reviewOpen() || !admins.length) return false;
  const reader = await visitorIfKnown();
  return Boolean(reader) && admins.some((mark) => sameSecret(mark, adminMark(reader!.email)));
}

/** Whether somebody typed the key in this browser: the way in that is left when Google or Firebase do not answer. */
export async function hasKey() {
  if (!reviewOpen()) return false;
  const value = (await cookies()).get(COOKIE)?.value ?? '';
  const until = Number(value.split('.')[0]);
  return until > Date.now() && sameSecret(value, sign(until));
}

/** What every panel, and everything one can do, asks first. */
export const isReviewer = async () => (await hasKey()) || (await isAdmin());

export const sessionCookie = () => {
  const until = Date.now() + HOURS * 3_600_000;
  return `${COOKIE}=${sign(until)}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${HOURS * 3600}`;
};
export const closedCookie = `${COOKIE}=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0`;
