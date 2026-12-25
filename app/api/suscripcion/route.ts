import { isEdition } from '@/lib/newsletter';
import { answerForm, field, formOf, isOwnForm, tooMany, tooOften } from '@/lib/requests';
import { mailReady } from '@/lib/settings';
import { isEmail, requestSubscription } from '@/lib/subscribers';
import { sendMail } from '@/pipeline/mail';
import { renderConfirmation } from '@/pipeline/newsletter';

const DAY = 24 * 60;
/** Confirmations to one address: nobody can fill somebody else's inbox from here. */
const PER_ADDRESS = 3;
/** Confirmations in a day, from everybody: the provider's free plan sends 100 mails a day, and the newsletter needs its part. */
const PER_DAY = 50;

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
  // Asked before looking the address up, so the answer does not tell whether it is subscribed.
  if (tooOften(`confirmar:${email.toLowerCase()}`, PER_ADDRESS, DAY)) return back('repetido');
  if (tooOften('confirmaciones', PER_DAY, DAY)) return back('lleno');
  const token = requestSubscription(email, isEdition(edition) ? edition : 'general');
  try {
    if (token) await sendMail({ to: email, ...renderConfirmation(token) });
  } catch (error) {
    console.error('[suscripcion] no salió el correo:', (error as Error).message.slice(0, 200));
    return back('envio');
  }
  return sent();
}
