import { keepMessage } from '@/lib/messages';
import { answerForm, field, formOf, isOwnForm, tooMany } from '@/lib/requests';
import { isEmail } from '@/lib/subscribers';

const KINDS = ['error', 'revision', 'novedad', 'otro'];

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
  await keepMessage({ kind: KINDS.includes(kind) ? kind : 'otro', about, body, replyTo });
  return back('enviado');
}
