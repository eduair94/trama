import { createHmac } from 'node:crypto';
import { cookies } from 'next/headers';
import { sameSecret } from './requests';

const COOKIE = '__Host-revision';
const HOURS = 12;

/** The cookie proves the reviewer typed the key, without carrying it, until the hour it names. */
const sign = (until: number) => `${until}.${createHmac('sha256', process.env.REVIEW_TOKEN!).update(String(until)).digest('base64url')}`;

export const reviewOpen = () => (process.env.REVIEW_TOKEN ?? '').length >= 24;

export async function isReviewer() {
  if (!reviewOpen()) return false;
  const value = (await cookies()).get(COOKIE)?.value ?? '';
  const until = Number(value.split('.')[0]);
  return until > Date.now() && sameSecret(value, sign(until));
}

export const sessionCookie = () => {
  const until = Date.now() + HOURS * 3_600_000;
  return `${COOKIE}=${sign(until)}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${HOURS * 3600}`;
};
export const closedCookie = `${COOKIE}=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0`;
