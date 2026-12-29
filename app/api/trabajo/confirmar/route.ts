import { confirmAlert } from '@/lib/job-alerts';
import { field, formOf, goTo, isOwnForm } from '@/lib/requests';

/** Confirming takes a button, not just opening the link: mail filters open links on their own. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  return goTo(confirmAlert(field(await formOf(request), 't', 64)) ? '/trabajo?estado=confirmada' : '/trabajo?estado=vencida#avisos');
}
