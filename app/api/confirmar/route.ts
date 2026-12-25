import { field, formOf, goTo, isOwnForm } from '@/lib/requests';
import { confirmSubscription } from '@/lib/subscribers';

/** Confirming takes a button, not just opening the link: mail filters open links on their own. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  return goTo(`/boletin?estado=${confirmSubscription(field(await formOf(request), 't', 64)) ? 'confirmada' : 'vencida'}`);
}
