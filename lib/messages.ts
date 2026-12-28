import { sendMail } from '@/pipeline/mail';
import { takeTurn } from './daily';
import { now, run } from './db';
import { mailReady } from './settings';

/** Mails a day that say a message arrived: the newsletter shares the same quota. */
const NOTICES_PER_DAY = 5;

/** Keeps what somebody wrote for the review panel, and tells whoever answers for the site that there is one. */
export async function keepMessage({ kind, about = '', body, replyTo }: { kind: string; about?: string; body: string; replyTo: string }) {
  run('INSERT INTO messages (kind, about, body, reply_to, created_at) VALUES (?, ?, ?, ?, ?)', kind, about, body, replyTo, now());
  // The message is already kept; the mail only tells that there is one, without anything the person wrote.
  if (mailReady() && process.env.ALERT_MAIL_TO && takeTurn('aviso-contacto', NOTICES_PER_DAY)) {
    const text = `Llegó un mensaje a Trama. Está en el panel de revisión.`;
    await sendMail({
      to: process.env.ALERT_MAIL_TO,
      subject: 'Trama: llegó un mensaje',
      text,
      html: `<p>${text}</p>`,
    }).catch(() => undefined);
  }
}
