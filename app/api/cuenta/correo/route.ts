import { failureOf } from '../arriving';
import { accountsOpen, sendLink } from '@/lib/identity';
import { answerForm, field, formOf, isOwnForm, ownPath, tooMany } from '@/lib/requests';
import { absolute } from '@/lib/site';
import { isEmail } from '@/lib/subscribers';
import { tripCookie } from '@/lib/visitor';

/** Sends a link to sign in with. The answer is the same for any address: it does not tell who has an account. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  if (!accountsOpen()) return new Response('No existe', { status: 404 });
  const form = await formOf(request);
  const email = field(form, 'correo', 254).toLowerCase();
  const back = ownPath(field(form, 'volver', 500)) ?? '/cuenta';
  const forget = field(form, 'para', 10) === 'borrar';
  const again = (state: string) =>
    answerForm(request, `/cuenta?${new URLSearchParams({ estado: state, volver: back, ...(forget && { para: 'borrar' }) })}`);
  if (field(form, 'sitio', 100)) return again('enviado');
  if (!isEmail(email)) return again('correo');
  if (tooMany(request, 'enlace', 3, 60)) return again('limite');
  try {
    await sendLink(email, absolute('/cuenta/enlace'));
  } catch (error) {
    return again(failureOf(error));
  }
  return answerForm(request, '/cuenta?estado=enviado', true, { cookies: [tripCookie({ back, forget, email })] });
}
