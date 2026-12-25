import { againTo, arrive, failureOf } from '../arriving';
import { accountsOpen, finishWithLink } from '@/lib/identity';
import { answerForm, field, formOf, isOwnForm, tooMany } from '@/lib/requests';
import { isEmail } from '@/lib/subscribers';
import { tripOf } from '@/lib/visitor';

/** The button of the page the mail leads to: mail filters open links on their own, and a link works only once. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  if (!accountsOpen()) return new Response('No existe', { status: 404 });
  if (tooMany(request, 'enlace-abierto', 10)) return answerForm(request, '/cuenta?estado=limite');
  const form = await formOf(request);
  const code = field(form, 'codigo', 500);
  const trip = await tripOf();
  // In another browser than the one that asked, they write their mail again: a link sent by somebody else then fails.
  const email = trip?.email ?? field(form, 'correo', 254).toLowerCase();
  if (!isEmail(email)) return answerForm(request, `/cuenta/enlace?${new URLSearchParams({ oobCode: code, estado: 'correo' })}`);
  try {
    const { to, cookies } = await arrive(await finishWithLink(email, code), trip ?? { back: '/cuenta', forget: false });
    return answerForm(request, to, true, { changed: true, cookies });
  } catch (error) {
    return answerForm(request, againTo(failureOf(error), trip));
  }
}
