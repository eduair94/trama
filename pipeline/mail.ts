import nodemailer, { type Transporter } from 'nodemailer';
import { mailReady } from '@/lib/settings';
import { SITE } from '@/lib/site';
import { mapLimit } from './http';

export interface Mail {
  to: string;
  subject: string;
  html: string;
  text: string;
  from?: string;
  headers?: Record<string, string>;
}

export { mailReady };

let transport: Transporter | undefined;
/** Any SMTP server: `smtp://127.0.0.1:2525` for a local relay, `smtps://resend:<key>@smtp.resend.com` for Resend. */
function server() {
  if (!mailReady()) throw new Error('el correo no está configurado');
  return (transport ??= nodemailer.createTransport(process.env.SMTP_URL));
}
/** Whoever sends it, an answer goes to the address a person reads. */
export const sendMail = async (mail: Mail) => void (await server().sendMail({ from: process.env.MAIL_FROM, replyTo: SITE.mail, ...mail }));
/** Connects and signs in without sending anything, or says why it cannot. */
export const checkMail = async () => void (await server().verify());

/** Whether the mail certainly did not go out: the server said no, or nobody answered. A connection cut half way proves nothing. */
export function wasRefused(error: unknown) {
  const { responseCode = 0, code, syscall } = error as { responseCode?: number; code?: string; syscall?: string };
  return responseCode >= 400 || code === 'EDNS' || code === 'EAUTH' || syscall === 'connect';
}

/** Why a mail did not go out, for the log: servers repeat the address in their answer, and the log keeps none. */
export const reasonOf = (error: unknown) => (error as Error).message.replace(/[^\s<>"]+@[^\s<>"]+/g, '[correo]').slice(0, 200);

/**
 * Sends one mail to each of `due`. Each one is noted before it is sent, so neither two jobs at once nor one cut half way
 * repeat a mail; the note goes away only when the mail certainly did not go out. A server that does not answer is found
 * before noting anybody, and the first mail of unknown fate stops the run: an outage costs the few in flight, not the list.
 * `note` says no when there is nothing to send any more. `what` names it in the log.
 */
export async function deliver<T>(
  what: string,
  due: T[],
  { note, compose, undo }: { note: (one: T) => boolean; compose: (one: T) => Mail; undo: (one: T) => void },
) {
  if (due.length) await checkMail();
  const count = { sent: 0, refused: 0, unknown: 0 };
  const reasons = new Set<string>();
  await mapLimit(due, 3, async (one) => {
    if (count.unknown || !note(one)) return;
    try {
      await sendMail(compose(one));
      count.sent++;
    } catch (error) {
      reasons.add(reasonOf(error));
      if (!wasRefused(error)) return void count.unknown++;
      count.refused++;
      undo(one);
    }
  });
  const unknown = count.unknown ? `, ${count.unknown} sin saber si salieron (no se repiten)` : '';
  return [`${what}: ${count.sent} enviados, ${count.refused} fallaron${unknown}`, ...reasons];
}
