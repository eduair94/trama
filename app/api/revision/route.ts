import { get, now, run, transaction } from '@/lib/db';
import { field, formOf, goTo, isOwnForm, sameSecret, tooMany } from '@/lib/requests';
import { closedCookie, isReviewer, sessionCookie } from '@/lib/session';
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

/** Everything the review panel can do. One address, because every action needs the same two checks. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  const form = await formOf(request);
  const action = field(form, 'accion', 20);
  if (action === 'entrar') {
    if (tooMany(request, 'revision', 6)) return goTo('/revision?estado=limite');
    return sameSecret(field(form, 'clave', 200), process.env.REVIEW_TOKEN)
      ? goTo('/revision', { 'Set-Cookie': sessionCookie() })
      : goTo('/revision?estado=clave');
  }
  if (!(await isReviewer())) return goTo('/revision');
  if (action === 'salir') return goTo('/revision', { 'Set-Cookie': closedCookie });

  const id = Number(field(form, 'id', 12));
  if (action === 'mensaje-listo') {
    run('UPDATE messages SET done_at = ? WHERE id = ?', now(), id);
    return goTo('/revision?estado=listo');
  }
  if (action === 'responder') {
    const message = get<{ reply_to: string }>("SELECT reply_to FROM messages WHERE id = ? AND done_at IS NULL AND reply_to <> ''", id);
    if (!message) return goTo('/revision?estado=ya-atendido');
    const body = field(form, 'respuesta', 8000);
    if (!body) return goTo('/revision?estado=sin-respuesta');
    // Taken before sending, so a double click does not write twice to the same person.
    if (!run('UPDATE messages SET done_at = ? WHERE id = ? AND done_at IS NULL', now(), id).changes)
      return goTo('/revision?estado=ya-atendido');
    try {
      await sendMail({ to: message.reply_to, ...renderReply(body) });
    } catch (error) {
      run('UPDATE messages SET done_at = NULL WHERE id = ?', id);
      console.error('respuesta:', reasonOf(error));
      return goTo(`/revision?estado=${wasRefused(error) ? 'no-salio' : 'dudosa'}`);
    }
    return goTo('/revision?estado=respondido');
  }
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
