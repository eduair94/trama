import { goTo, isOwnForm } from '@/lib/requests';
import { deleteSubscriber } from '@/lib/subscribers';

/** The button of /boletin/baja, and the one-click unsubscribe that mail programs post on their own (RFC 8058). */
export async function POST(request: Request) {
  const token = new URL(request.url).searchParams.get('t')?.slice(0, 64) ?? '';
  const form = await request.formData().catch(() => undefined);
  const oneClick = form?.get('List-Unsubscribe') === 'One-Click';
  if (!oneClick && !isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  deleteSubscriber(token);
  return oneClick ? new Response(null, { status: 200 }) : goTo('/boletin?estado=baja');
}
