import { sendMail } from '@/pipeline/mail';
import { takeTurn } from './daily';
import { now, run } from './db';
import { mailReady } from './settings';

/** Mails a day that say a message arrived: the newsletter shares the same quota. */
const NOTICES_PER_DAY = 5;

/** Tells whoever answers for the site that something waits in the panel, without anything a person wrote. */
export async function tellOwner(subject: string, text: string) {
  if (!mailReady() || !process.env.ALERT_MAIL_TO || !takeTurn('aviso-contacto', NOTICES_PER_DAY)) return;
  await sendMail({ to: process.env.ALERT_MAIL_TO, subject, text, html: `<p>${text}</p>` }).catch(() => undefined);
}

/** Keeps what somebody wrote for the review panel, and tells whoever answers for the site that there is one. */
export async function keepMessage({ kind, about = '', body, replyTo }: { kind: string; about?: string; body: string; replyTo: string }) {
  run('INSERT INTO messages (kind, about, body, reply_to, created_at) VALUES (?, ?, ?, ?, ?)', kind, about, body, replyTo, now());
  await tellOwner('Trama: llegó un mensaje', 'Llegó un mensaje a Trama. Está en el panel de revisión.');
}
