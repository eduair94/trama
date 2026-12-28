import { CONTRIBUTIONS, contributionText, isContribution } from '@/lib/contributions';
import { keepMessage } from '@/lib/messages';
import { answerForm, field, formOf, isOwnForm, tooMany } from '@/lib/requests';
import { isEmail } from '@/lib/subscribers';

export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  const form = await formOf(request);
  const asked = field(form, 'tipo', 20);
  const kind = isContribution(asked) ? asked : 'otra';
  const message = field(form, 'mensaje', 4000);
  const replyTo = field(form, 'correo', 254);
  const back = (state: string) =>
    answerForm(request, `/profesionales/aportar?${new URLSearchParams({ estado: state, tipo: kind })}`, state === 'enviado');
  if (field(form, 'sitio', 100)) return back('enviado');
  if (message.length < 10) return back('mensaje');
  if (replyTo && !isEmail(replyTo)) return back('correo');
  if (tooMany(request, 'contacto', 5)) return back('limite');
  await keepMessage({
    kind: `aporte: ${CONTRIBUTIONS[kind].label.toLowerCase()}`,
    body: contributionText({
      message,
      link: field(form, 'enlace', 500),
      work: field(form, 'trabajo', 200),
      name: field(form, 'nombre', 200),
    }),
    replyTo,
  });
  return back('enviado');
}
