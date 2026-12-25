import { takeTurn } from '@/lib/daily';
import { isEdition } from '@/lib/newsletter';
import { answerForm, field, formOf, isOwnForm, tooMany, tooOften } from '@/lib/requests';
import { mailReady } from '@/lib/settings';
import { inboxOf, isEmail, requestSubscription } from '@/lib/subscribers';
import { reasonOf, sendMail } from '@/pipeline/mail';
import { renderConfirmation } from '@/pipeline/newsletter';

const DAY = 24 * 60;
/** In a day: from one visitor (phones share their address with others), to one inbox, and from everybody. The provider's free plan sends 100, and the newsletter needs its part. */
const PER_VISITOR = 15;
const PER_INBOX = 3;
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
  if (tooMany(request, 'suscripcion-dia', PER_VISITOR, DAY)) return back('lleno');
  if (tooOften(`confirmar:${inboxOf(email)}`, PER_INBOX, DAY)) return back('repetido');
  if (!takeTurn('confirmaciones', PER_DAY)) return back('lleno');
  // From here on the answer is one, and it does not wait for the mail: neither its words nor its time tell who is subscribed.
  const token = requestSubscription(email, isEdition(edition) ? edition : 'general');
  if (token)
    void sendMail({ to: email, ...renderConfirmation(token) }).catch((error) =>
      console.error('[suscripcion] no salió el correo:', reasonOf(error)),
    );
  return sent();
}
