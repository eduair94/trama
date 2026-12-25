import { hasAccount, signIn } from '@/lib/account';
import { forgetPerson, IdentityError, type Person } from '@/lib/identity';
import { noTrip, sessionCookie, type Trip } from '@/lib/visitor';

/** Somebody proved who they are: they come in, or Firebase forgets them. Where to send them, and with which cookies. */
export async function arrive(person: Person, { back, forget }: Pick<Trip, 'back' | 'forget'>) {
  // What is kept here goes only with the button of the account: coming back from Google or from a mail never deletes it.
  const open = forget && hasAccount(person.email);
  if (!forget || open) return { to: open ? '/cuenta?estado=abierta' : back, cookies: [noTrip, sessionCookie(signIn(person.email))] };
  await forgetPerson(person);
  // They came in with another address than the one they had here: that one is still in Firebase.
  return { to: person.isNew ? '/cuenta?estado=ninguna&para=borrar' : '/cuenta?estado=olvidada', cookies: [noTrip] };
}

/** Back to the ways to come in, for the same thing they came for. */
export const againTo = (state: string, away?: Pick<Trip, 'forget'>) => `/cuenta?estado=${state}${away?.forget ? '&para=borrar' : ''}`;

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
