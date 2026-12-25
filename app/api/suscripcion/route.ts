import { isEdition } from '@/lib/newsletter';
import { answerForm, field, formOf, isOwnForm, tooMany } from '@/lib/requests';
import { mailReady } from '@/lib/settings';
import { isEmail, requestSubscription } from '@/lib/subscribers';
import { sendMail } from '@/pipeline/mail';
import { renderConfirmation } from '@/pipeline/newsletter';

export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  const form = await formOf(request);
  const email = field(form, 'correo', 254);
  const edition = field(form, 'edicion', 20);
  const back = (state: string) =>
    answerForm(request, `/boletin?estado=${state}&edicion=${isEdition(edition) ? edition : 'general'}#boletin`);
  const sent = () => answerForm(request, '/boletin?estado=pendiente', true);
  if (!mailReady()) return back('sin-correo');
  // A filled trap gets the same answer as everybody else.
  if (field(form, 'sitio', 100)) return sent();
  if (!isEmail(email)) return back('correo');
  if (tooMany(request, 'suscripcion', 5)) return back('limite');
  const token = requestSubscription(email, isEdition(edition) ? edition : 'general');
  try {
    if (token) await sendMail({ to: email, ...renderConfirmation(token) });
  } catch (error) {
    console.error('[suscripcion] no salió el correo:', (error as Error).message.slice(0, 200));
    return back('envio');
  }
  return sent();
}
