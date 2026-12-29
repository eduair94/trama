import { takeTurn } from '@/lib/daily';
import { withFilters } from '@/lib/filters';
import { askForAlert, wantsFrom } from '@/lib/job-alerts';
import { answerForm, field, formOf, isOwnForm, tooMany, tooOften } from '@/lib/requests';
import { mailReady } from '@/lib/settings';
import { CONFIRMATIONS, inboxOf, isEmail } from '@/lib/subscribers';
import { reasonOf, sendMail } from '@/pipeline/mail';
import { renderAlertConfirmation } from '@/pipeline/offers';

/** Asks for the alert, or for another choice of who has it: both wait for the mail to be confirmed. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  const form = await formOf(request);
  const email = field(form, 'correo', 254);
  const all = (name: string) => form.getAll(name).filter((value) => typeof value === 'string');
  const wants = wantsFrom(all('profesion'), all('clase'), all('donde'));
  // What was marked goes in the address, so that it stays marked, also without JavaScript. Those pages are not measured.
  const { professions: profesion, kinds: clase, departments: donde } = wants;
  const back = (state: string) => answerForm(request, `${withFilters('/trabajo', { profesion, clase, donde, estado: state })}#avisos`);
  const sent = () => answerForm(request, '/trabajo?estado=pendiente', true);
  if (!mailReady()) return back('sin-correo');
  // A filled trap gets the same answer as everybody else.
  if (field(form, 'sitio', 100)) return sent();
  if (!isEmail(email)) return back('correo');
  if (!wants.professions.length) return back('profesion');
  if (tooMany(request, 'suscripcion', 5)) return back('limite');
  if (tooMany(request, 'suscripcion-dia', CONFIRMATIONS.perVisitor, CONFIRMATIONS.minutes)) return back('lleno');
  if (tooOften(`confirmar:${inboxOf(email)}`, CONFIRMATIONS.perInbox, CONFIRMATIONS.minutes)) return back('repetido');
  if (!takeTurn('confirmaciones', CONFIRMATIONS.perDay)) return back('lleno');
  // The answer does not wait for the mail, and is the same whether the address was there or not.
  void sendMail({ to: email, ...renderAlertConfirmation(askForAlert(email, wants)) }).catch((error) =>
    console.error('[avisos de trabajo] no salió el correo:', reasonOf(error)),
  );
  return sent();
}
