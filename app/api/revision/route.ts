import { copyRead } from '@/lib/audit';
import { get, now, run, transaction } from '@/lib/db';
import { today } from '@/lib/dates';
import { discardNotice, hideJob, jobById, jobPath, publishJob } from '@/lib/jobs';
import { decideOpinion } from '@/lib/opinions';
import { field, formOf, goTo, isOwnForm, sameSecret, tooMany } from '@/lib/requests';
import { closedCookie, isReviewer, sessionCookie } from '@/lib/session';
import { absolute } from '@/lib/site';
import { notePublished } from '@/lib/stories';
import { list } from '@/lib/text';
import { reasonOf, sendMail, wasRefused } from '@/pipeline/mail';
import { renderReply } from '@/pipeline/newsletter';
import { index } from '@/pipeline/write';

const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((part) => part.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

/** nodemailer gives a silent server up to ten minutes: after these, an answer on its way can be sent again. */
const SENDING_MINUTES = 15;

/** Sends the answer to a message of the contact form. It is kept first, and the message closes only once the mail went out. */
async function answer(id: number, text: string) {
  const message = get<{ reply_to: string }>("SELECT reply_to FROM messages WHERE id = ? AND done_at IS NULL AND reply_to <> ''", id);
  if (!message) return 'ya-atendido';
  if (!text) return 'sin-respuesta';
  const taken = run(
    'UPDATE messages SET answer = ?, sending_at = ? WHERE id = ? AND done_at IS NULL AND (sending_at IS NULL OR sending_at < ?)',
    text,
    now(),
    id,
    new Date(Date.now() - SENDING_MINUTES * 60_000).toISOString(),
  );
  if (!taken.changes) return 'enviandose';
  try {
    await sendMail({ to: message.reply_to, ...renderReply(text.replace(/\r\n/g, '\n')) });
  } catch (error) {
    console.error('respuesta:', reasonOf(error));
    if (!wasRefused(error)) return 'dudosa';
    run('UPDATE messages SET sending_at = NULL WHERE id = ?', id);
    return 'no-salio';
  }
  run('UPDATE messages SET done_at = ?, sending_at = NULL WHERE id = ?', now(), id);
  return 'respondido';
}

/** Puts an offer of an institution on the list and tells who sent it. */
async function publishOffer(id: number) {
  const job = jobById(id);
  if (job?.state !== 'waiting') return 'oferta-no-esta';
  if (job.closes_on && job.closes_on < today()) return 'oferta-vencida';
  if (!publishJob(id)) return 'oferta-no-esta';
  if (!job.contact) return 'oferta-publicada';
  try {
    await sendMail({
      to: job.contact,
      ...renderReply(
        `Hola. La oferta que mandaste ya está publicada:\n\n${job.title}\n${absolute(jobPath(job))}\n\nPodés compartir ese enlace. También les llega por correo a quienes pidieron avisos de esa profesión. Si se cubre antes o hay que cambiar algo, respondé a este correo.`,
        'Tu oferta de trabajo ya está en Trama',
      ),
    });
  } catch (error) {
    console.error('oferta:', reasonOf(error));
    return 'oferta-sin-aviso';
  }
  return 'oferta-publicada';
}

/** Everything the review panel can do. One address, because every action needs the same two checks. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  const form = await formOf(request);
  const action = field(form, 'accion', 20);
  if (action === 'entrar') {
    const panel = field(form, 'panel', 20) === '/admin' ? '/admin' : '/revision';
    if (tooMany(request, 'revision', 6)) return goTo(`${panel}?estado=limite`);
    return sameSecret(field(form, 'clave', 200), process.env.REVIEW_TOKEN)
      ? goTo(panel, { 'Set-Cookie': sessionCookie() })
      : goTo(`${panel}?estado=clave`);
  }
  if (!(await isReviewer())) return goTo(action === 'responder' ? '/revision?estado=sesion' : '/revision');
  if (action === 'salir') return goTo('/revision', { 'Set-Cookie': closedCookie });

  if (action === 'mostrar-opinion' || action === 'no-mostrar') {
    decideOpinion(field(form, 'opinion', 100), field(form, 'palabras', 64), action === 'mostrar-opinion');
    return goTo('/revision?estado=opinion');
  }

  if (action === 'conversacion-leida') {
    copyRead(field(form, 'copia', 40), Number(field(form, 'version', 12)));
    return goTo('/revision?estado=leida#conversaciones');
  }

  const id = Number(field(form, 'id', 12));
  if (action === 'mensaje-listo') {
    run('UPDATE messages SET done_at = ? WHERE id = ?', now(), id);
    return goTo('/revision?estado=listo');
  }
  if (action === 'publicar-oferta') return goTo(`/revision?estado=${await publishOffer(id)}#ofertas`);
  if (action === 'sacar-oferta') return goTo(`/revision?estado=${hideJob(id) ? 'oferta-afuera' : 'oferta-no-esta'}#ofertas`);
  if (action === 'descartar-aviso') {
    discardNotice(id);
    return goTo('/revision?estado=aviso-descartado#avisos-frenados');
  }
  if (action === 'responder') return goTo(`/revision?estado=${await answer(id, field(form, 'respuesta', 16_000))}`);
  const story = get<{ pro: string }>("SELECT pro FROM stories WHERE id = ? AND status <> 'draft'", id);
  if (!story) return goTo('/revision?estado=no-esta');
  if (action === 'ocultar') {
    run("UPDATE stories SET status = 'hidden', reviewed_at = ?, updated_at = ? WHERE id = ?", now(), now(), id);
    return goTo('/revision?estado=oculta');
  }
  if (action !== 'aprobar') return goTo('/revision');
  const title = field(form, 'titulo', 200);
  const summary = field(form, 'resumen', 800);
  const text = paragraphs(field(form, 'texto', 12_000));
  const pro = form.has('tecnico') ? paragraphs(field(form, 'tecnico', 12_000)) : list(story.pro);
  if (!title || !summary || !text.length) return goTo(`/revision?estado=incompleta#n${id}`);
  transaction(() => {
    run(
      "UPDATE stories SET title = ?, summary = ?, plain = ?, pro = ?, status = 'published', hold_reason = '', reviewed_at = ?, updated_at = ? WHERE id = ?",
      title,
      summary,
      JSON.stringify(text),
      JSON.stringify(pro),
      now(),
      now(),
      id,
    );
    notePublished(id);
    index(id, { title, summary, plain: text, pro });
  });
  return goTo('/revision?estado=aprobada');
}
