import { addDays, today } from '@/lib/dates';
import { wantsFrom } from '@/lib/job-alerts';
import { jobKindKeys, keepJob } from '@/lib/jobs';
import { tellOwner } from '@/lib/messages';
import { answerForm, field, formOf, isOwnForm, tooMany } from '@/lib/requests';
import { isEmail } from '@/lib/subscribers';

const isDay = (text: string) => /^\d{4}-\d\d-\d\d$/.test(text) && addDays(text, 0) === text;

/** An offer from an institution. It waits in the review panel: nothing of it is seen until a person approves it. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  const form = await formOf(request);
  const back = (state: string) => answerForm(request, `/trabajo/publicar?estado=${state}`, state === 'enviada');
  const all = (name: string) => form.getAll(name).filter((value) => typeof value === 'string');
  if (field(form, 'sitio', 100)) return back('enviada');
  const title = field(form, 'puesto', 110).replace(/\s+/g, ' ');
  const employer = field(form, 'institucion', 120).replace(/\s+/g, ' ');
  const summary = field(form, 'detalle', 1200);
  const apply = field(form, 'anotarse', 400);
  if (title.length < 8 || employer.length < 2 || summary.length < 30 || apply.length < 6) return back('datos');
  const link = URL.parse(field(form, 'enlace', 500));
  if (!link || !/^https?:$/.test(link.protocol) || !link.hostname.includes('.')) return back('enlace');
  const { professions, departments } = wantsFrom(all('profesion'), [], all('donde'));
  if (!professions.length) return back('profesion');
  const closes = field(form, 'cierre', 10);
  if (closes && (!isDay(closes) || closes < today() || closes > addDays(today(), 366))) return back('cierre');
  const contact = field(form, 'contacto', 254);
  if (!isEmail(contact)) return back('contacto');
  if (tooMany(request, 'contacto', 5)) return back('limite');
  const kind = field(form, 'clase', 20);
  keepJob(
    {
      title,
      employer,
      summary,
      professions,
      departments,
      kind: jobKindKeys.find((key) => key === kind) ?? 'atencion',
      url: link.href,
      apply,
      reference: '',
      published_on: today(),
      closes_on: closes || null,
    },
    'waiting',
    { contact },
  );
  await tellOwner('Trama: llegó una oferta de trabajo', 'Llegó una oferta de trabajo a Trama. Está en el panel de revisión.');
  return back('enviada');
}
