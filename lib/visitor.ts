import { captureException } from '@sentry/nextjs';
import { cookies } from 'next/headers';
import { cache } from 'react';
import { z } from 'zod';
import { accountBy, SESSION_SECONDS } from './account';
import { accountsOpen } from './identity';

/** Only this host, only over https, and out of reach of any script. */
const cookie = (name: string, value: string, seconds: number) =>
  `${name}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${seconds}`;

const SESSION = '__Host-cuenta';
export const sessionCookie = (token: string) => cookie(SESSION, token, SESSION_SECONDS);
export const noSession = cookie(SESSION, '', 0);

/** Who is reading, if they signed in. Asked once per page, however many pieces need it. */
export const visitor = cache(async () => {
  const token = accountsOpen() && (await cookies()).get(SESSION)?.value;
  return token ? accountBy(token) : undefined;
});

/** For what is on every page: if this cannot be told, the page still comes, as for whoever is not in. Help never waits for it. */
export async function isSomebodyIn() {
  try {
    return Boolean(await visitor());
  } catch (error) {
    captureException(error);
    return false;
  }
}

/**
 * What this browser needs to remember while its owner is away signing in: at Google, or looking for the mail. `state`
 * and `session` tie the answer to the browser that asked, so that nobody is signed in to somebody else's account.
 */
const trip = z.object({
  back: z.string(),
  /** They come back only for Firebase to forget them. */
  forget: z.boolean(),
  state: z.string().optional(),
  session: z.string().optional(),
  email: z.string().optional(),
});
export type Trip = z.infer<typeof trip>;
const TRIP = '__Host-entrando';
/** A link sent by mail works for hours; Google's page takes minutes. */
export const tripCookie = (away: Trip) =>
  cookie(TRIP, Buffer.from(JSON.stringify(away)).toString('base64url'), away.email ? 6 * 3600 : 900);
export const noTrip = cookie(TRIP, '', 0);
export async function tripOf(): Promise<Trip | undefined> {
  const value = (await cookies()).get(TRIP)?.value;
  if (!value) return undefined;
  try {
    return trip.parse(JSON.parse(Buffer.from(value, 'base64url').toString()));
  } catch {
    return undefined;
  }
}
