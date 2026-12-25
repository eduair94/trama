import { accountOf, deleteAccount, signIn } from '@/lib/account';
import { forgetPerson, IdentityError, type Person } from '@/lib/identity';
import { noSession, noTrip, sessionCookie, type Trip } from '@/lib/visitor';

/** Somebody proved who they are: they come in, or Firebase forgets them. Where to send them, and with which cookies. */
export async function arrive(person: Person, { back, forget }: Pick<Trip, 'back' | 'forget'>) {
  if (!forget) return { to: back, cookies: [noTrip, sessionCookie(signIn(person))] };
  // Asking Firebase first: if it fails, the reader can try again from the same place.
  await forgetPerson(person);
  const account = accountOf(person.uid);
  if (account) deleteAccount(account);
  return { to: '/cuenta?estado=olvidada', cookies: [noTrip, noSession] };
}

const EXPIRED = ['INVALID_OOB_CODE', 'EXPIRED_OOB_CODE', 'INVALID_EMAIL', 'EMAIL_NOT_FOUND', 'MISSING_OOB_CODE'];
/** The word of `/cuenta?estado=` for what went wrong. */
export function failureOf(error: unknown) {
  if (error instanceof IdentityError) {
    if (/QUOTA|TOO_MANY/.test(error.code)) return 'cupo';
    if (EXPIRED.includes(error.code)) return 'vencido';
  }
  console.error('[cuenta] no se pudo entrar:', (error as Error).message.slice(0, 200));
  return 'fallo';
}
