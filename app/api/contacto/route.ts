import { takeTurn } from '@/lib/daily';
import { now, run } from '@/lib/db';
import { answerForm, field, formOf, isOwnForm, tooMany } from '@/lib/requests';
import { mailReady } from '@/lib/settings';
import { isEmail } from '@/lib/subscribers';
import { sendMail } from '@/pipeline/mail';

const KINDS = ['error', 'revision', 'novedad', 'otro'];

/** Mails a day that say a message arrived: the newsletter shares the same quota. */
const NOTICES_PER_DAY = 5;

export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  const form = await formOf(request);
  const kind = field(form, 'tipo', 20);
  const about = field(form, 'sobre', 300);
  const body = field(form, 'mensaje', 4000);
  const replyTo = field(form, 'correo', 254);
  const back = (state: string) => {
    const again = new URLSearchParams({ estado: state, ...(about && { sobre: about }), ...(kind === 'revision' && { tipo: kind }) });
    return answerForm(request, `/contacto?${again}`, state === 'enviado');
  };
  if (field(form, 'sitio', 100)) return back('enviado');
  if (body.length < 10) return back('mensaje');
  if (replyTo && !isEmail(replyTo)) return back('correo');
  if (tooMany(request, 'contacto', 5)) return back('limite');
  run(
    'INSERT INTO messages (kind, about, body, reply_to, created_at) VALUES (?, ?, ?, ?, ?)',
    KINDS.includes(kind) ? kind : 'otro',
    about,
    body,
    replyTo,
    now(),
  );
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
  return back('enviado');
}
