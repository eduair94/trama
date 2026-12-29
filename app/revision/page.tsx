import type { Metadata } from 'next';
import { Field, input } from '@/components/forms';
import { DOOR_ERRORS, PanelDoor } from '@/components/panel-door';
import { Claims, StorySources } from '@/components/story';
import { Body, Bullets, Button, Day, Details, Heading, Inside, Notice, Outside, Row, Section, Small } from '@/components/ui';
import { copiesToRead, copiesWaiting } from '@/lib/audit';
import { all } from '@/lib/db';
import { dayOf } from '@/lib/dates';
import { alertCount } from '@/lib/job-alerts';
import { closingOf, heldNotices, JOB_KINDS, openJobs, placeOf, professionsOf, waitingJobs, type Job } from '@/lib/jobs';
import { checkedOpinions, opinions, opinionsToCheck, wordsOf } from '@/lib/opinions';
import { textFor } from '@/lib/requests';
import { hasKey, isReviewer } from '@/lib/session';
import { mailReady } from '@/lib/settings';
import { SITE } from '@/lib/site';
import { sourceName } from '@/lib/sources';
import { storiesToReview, storyClaims, storySources, type Story } from '@/lib/stories';
import { subscriberCounts } from '@/lib/subscribers';
import { clip, plural } from '@/lib/text';

export const metadata: Metadata = { title: 'Panel de revisión', robots: { index: false, follow: false } };

const STATES: Record<string, string> = {
  aprobada: 'La nota quedó publicada y marcada como revisada.',
  oculta: 'La nota ya no se ve en el sitio.',
  opinion: 'Tu decisión sobre la opinión quedó guardada.',
  listo: 'Mensaje marcado como atendido.',
  'oferta-publicada': 'La oferta quedó publicada. Le avisamos a quien la mandó.',
  'oferta-afuera': 'La oferta no se ve en el sitio.',
  'aviso-descartado': 'El aviso quedó descartado.',
  leida: 'Conversación marcada como leída.',
  respondido: 'La respuesta salió y el mensaje quedó como atendido.',
};
const ERRORS: Record<string, string> = {
  ...DOOR_ERRORS,
  sesion: 'la sesión venció y tu respuesta no se guardó. Entrá de nuevo y volvé a escribirla.',
  incompleta: 'la nota necesita título, resumen y texto.',
  'no-esta': 'esa nota ya no existe.',
  'ya-atendido': 'ese mensaje ya estaba atendido, o no dejó un correo.',
  'sin-respuesta': 'la respuesta estaba vacía.',
  enviandose:
    'ya hay una respuesta en camino para ese mensaje. Lo que escribiste recién no se guardó: en quince minutos podés mandar otra.',
  'no-salio': 'la respuesta no salió. Quedó guardada en el mensaje: probá de nuevo.',
  'oferta-no-esta': 'esa oferta ya estaba atendida.',
  'oferta-vencida': 'esa oferta ya cerró, así que no se publicó.',
  'oferta-sin-aviso': 'la oferta quedó publicada, pero no salió el correo a quien la mandó.',
  dudosa: 'no sabemos si la respuesta salió. Quedó guardada en el mensaje; en quince minutos se puede mandar otra vez.',
};

function Review({ story }: { story: Story }) {
  const sources = storySources(story.id);
  const text = (label: string, field: string, value: string, rows: number) => (
    <label className="block">
      <span className="mb-1 block font-bold">{label}</span>
      <textarea name={field} defaultValue={value} rows={rows} className={input} />
    </label>
  );
  return (
    <Details
      id={`n${story.id}`}
      summary={
        <>
          <span className="text-h3">{story.title}</span>{' '}
          <span className="text-small font-normal text-muted">
            {story.status === 'held' ? 'Frenada' : 'Publicada'}, <Day day={story.happened_on} />
            {story.sensitive.length > 0 && `. Toca: ${story.sensitive.join(', ')}`}
          </span>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <form action="/api/revision" method="post" className="space-y-4">
          <input type="hidden" name="id" value={story.id} />
          {text('Título', 'titulo', story.title, 2)}
          {text('Resumen', 'resumen', story.summary, 3)}
          {text('En claro (un renglón vacío separa párrafos)', 'texto', story.plain.join('\n\n'), 12)}
          {text('Para profesionales', 'tecnico', story.pro.join('\n\n'), 12)}
          <div className="flex flex-wrap gap-3">
            <Button strong name="accion" value="aprobar">
              {story.status === 'held' ? 'Aprobar y publicar' : 'Marcar como revisada'}
            </Button>
            <Button name="accion" value="ocultar">
              Ocultar
            </Button>
          </div>
        </form>
        <div className="space-y-5">
          {story.hold_reason && (
            <Section title="Por qué se frenó" level={3}>
              <Bullets items={story.hold_reason.split('\n')} />
            </Section>
          )}
          <Section title="Afirmaciones y su respaldo" level={3}>
            <Claims claims={storyClaims(story.id)} sources={sources} />
          </Section>
          <Section title="Fuentes" level={3}>
            <StorySources sources={sources} />
          </Section>
        </div>
      </div>
    </Details>
  );
}

type Copy = ReturnType<typeof copiesToRead>[number];
const has = (turns: Copy['turns'], what: (turn: Copy['turns'][number]) => unknown) => turns.some(what);
/** What went out of the ordinary in it: where to look first. */
const outcomeOf = ({ turns }: Copy) =>
  [
    has(turns, ({ only }) => only === 'phones') && 'salieron los teléfonos en lugar de la respuesta',
    has(turns, ({ only }) => only === 'pages') && 'sólo páginas',
    has(turns, ({ failed }) => failed) && 'algo falló',
  ].filter((one) => typeof one === 'string');

/** A conversation that its reader let us read. What it says is data: it is shown as text, never as links. */
const Conversation = ({ copy }: { copy: Copy }) => (
  <Details
    summary={
      <>
        {clip(copy.turns.find(({ by }) => by === 'reader')?.text ?? 'Sin pregunta', 120)}{' '}
        <span className="text-small font-normal text-muted">
          <Day day={copy.day} />
          {[plural(copy.turns.length, 'mensaje', 'mensajes'), ...outcomeOf(copy)].map((one) => `, ${one}`)}
        </span>
      </>
    }
  >
    <ol className="max-w-text space-y-4">
      {copy.turns.map(({ by, text, from = [], only, failed, with: name }, index) => (
        <li key={index} className="space-y-1">
          <Small muted>
            {by === 'reader' ? 'Pregunta' : failed ? 'Falló' : only === 'phones' ? 'Teléfonos' : only === 'pages' ? 'Páginas' : 'Respuesta'}
            {name && `, con ${name}`}
          </Small>
          <p className="wrap-anywhere whitespace-pre-wrap">{text}</p>
          {from.length > 0 && <Small muted>De: {from.join(', ')}</Small>}
        </li>
      ))}
    </ol>
    <form action="/api/revision" method="post">
      <input type="hidden" name="copia" value={copy.id} />
      <input type="hidden" name="version" value={copy.version} />
      <Button name="accion" value="conversacion-leida">
        Marcar como leída
      </Button>
    </form>
  </Details>
);

/** What an institution sent, or an offer that is on the list and can come out of it. */
const Offer = ({ job }: { job: Job }) => (
  <Details
    summary={
      <>
        {job.title}{' '}
        <span className="text-small font-normal text-muted">
          {job.employer}. {closingOf(job)}
        </span>
      </>
    }
  >
    <div className="max-w-text space-y-4">
      <p className="wrap-anywhere whitespace-pre-line">{job.summary}</p>
      {job.apply && (
        <p className="wrap-anywhere whitespace-pre-line">
          <b>Cómo anotarse:</b> {job.apply}
        </p>
      )}
      <Small>
        {professionsOf(job)}. {JOB_KINDS[job.kind]}. {placeOf(job)}.{' '}
        {job.source ? sourceName(job.source) : `La mandó ${job.contact || 'una institución'}`}.
      </Small>
      <p>
        <Outside href={job.url}>{clip(job.url, 80)}</Outside>
      </p>
      <form action="/api/revision" method="post" className="flex flex-wrap gap-3">
        <input type="hidden" name="id" value={job.id} />
        {job.state === 'waiting' && (
          <Button strong name="accion" value="publicar-oferta">
            Publicar
          </Button>
        )}
        <Button name="accion" value="sacar-oferta">
          {job.state === 'waiting' ? 'No publicar' : 'Sacar de la lista'}
        </Button>
      </form>
    </div>
  </Details>
);

const Offers = () => {
  const waiting = waitingJobs();
  const held = heldNotices();
  const open = openJobs();
  return (
    <>
      <Section id="ofertas" title={`Ofertas de trabajo para revisar (${waiting.length})`}>
        <p className="max-w-text">
          Abrí el enlace y fijate que la institución exista y que el puesto sea para trabajar en salud mental. Al publicarla sale por correo
          a quienes pidieron avisos.
        </p>
        {waiting.length ? waiting.map((job) => <Offer key={job.id} job={job} />) : <p>Ninguna.</p>}
      </Section>
      <Section id="avisos-frenados" title={`Avisos de trabajo frenados (${held.length})`}>
        <p className="max-w-text">
          El resumen no pasó los controles. Si el aviso sirve, cargalo con <Inside href="/trabajo/publicar">el formulario</Inside> y
          descartalo acá.
        </p>
        <ul>
          {held.map((notice) => (
            <Row key={notice.id} className="max-w-text">
              <p>
                <Outside href={notice.url}>{clip(notice.title, 120)}</Outside>
              </p>
              <Small muted>{sourceName(notice.source)}</Small>
              <Bullets items={notice.note.split('\n')} />
              <form action="/api/revision" method="post">
                <input type="hidden" name="id" value={notice.id} />
                <Button name="accion" value="descartar-aviso" aria-label={`Descartar: ${clip(notice.title, 80)}`}>
                  Descartar
                </Button>
              </form>
            </Row>
          ))}
        </ul>
      </Section>
      <Section id="ofertas-abiertas" title={`Ofertas en la lista (${open.length})`}>
        {open.length ? open.map((job) => <Offer key={job.id} job={job} />) : <p>Ninguna.</p>}
      </Section>
    </>
  );
};

interface Message {
  id: number;
  kind: string;
  about: string;
  body: string;
  reply_to: string;
  created_at: string;
  answer: string;
  sending_at: string | null;
}

function Panel({ withKey }: { withKey: boolean }) {
  const stories = storiesToReview();
  const held = stories.filter((story) => story.status === 'held');
  const live = stories.filter((story) => story.status === 'published');
  const messages = all<Message>('SELECT * FROM messages WHERE done_at IS NULL ORDER BY id DESC LIMIT 50');
  const failing = all<{ id: string; error: string; failures: number }>(
    'SELECT id, error, failures FROM sources WHERE failures >= 3 ORDER BY failures DESC',
  );
  const subscribers = subscriberCounts();
  const unread = opinionsToCheck();
  const copies = copiesToRead();
  const said = opinions();
  const shown = said ? checkedOpinions(said) : [];
  return (
    <div className="space-y-5">
      <Section id="frenadas" title={`Frenadas (${held.length})`}>
        {held.length ? held.map((story) => <Review key={story.id} story={story} />) : <p>Ninguna.</p>}
      </Section>
      <Section id="sin-revisar" title={`Publicadas sin revisar (${live.length})`}>
        {live.length ? live.map((story) => <Review key={story.id} story={story} />) : <p>Ninguna.</p>}
      </Section>
      <Section id="mensajes" title={`Mensajes (${messages.length})`}>
        <ul>
          {messages.map((message) => (
            <Row key={message.id} className="max-w-text">
              <Small muted>
                {message.kind}, <Day day={dayOf(message.created_at)} />
                {message.about && `, sobre ${message.about}`}
                {message.reply_to && `, responder a ${message.reply_to}`}
              </Small>
              <p className="whitespace-pre-wrap">{message.body}</p>
              {message.reply_to && mailReady() && (
                <form action="/api/revision" method="post" className="space-y-3">
                  <input type="hidden" name="id" value={message.id} />
                  {message.sending_at && (
                    <Small>
                      Esta respuesta empezó a enviarse y no sabemos si salió. Fijate en Resend antes de mandarla otra vez, quince minutos
                      después.
                    </Small>
                  )}
                  <Field label={`Respuesta al mensaje ${message.id}`} hint={`Sale de ${SITE.mail}. Si te contestan, llega a esa casilla.`}>
                    {(ids) => (
                      <textarea
                        {...ids}
                        name="respuesta"
                        defaultValue={message.answer}
                        required
                        maxLength={8000}
                        rows={6}
                        placeholder="Hola. Gracias por escribirnos…"
                        className={input}
                      />
                    )}
                  </Field>
                  <Button strong name="accion" value="responder">
                    Enviar respuesta
                  </Button>
                </form>
              )}
              <form action="/api/revision" method="post">
                <input type="hidden" name="id" value={message.id} />
                <Button name="accion" value="mensaje-listo" aria-label={`Marcar como atendido el mensaje ${message.id}`}>
                  Marcar como atendido
                </Button>
              </form>
            </Row>
          ))}
        </ul>
      </Section>
      <Offers />
      <Section id="conversaciones" title={`Conversaciones con la IA (${copiesWaiting()})`}>
        <p className="max-w-text">
          Copias de las que su lector nos dejó leer, sin saber de quién son. Buscá dónde contestó mal. No las copies a otro lado: se borran
          solas a los 90 días.
        </p>
        {copies.length ? copies.map((copy) => <Conversation key={copy.id} copy={copy} />) : <p>Ninguna sin leer.</p>}
      </Section>
      <Section id="opiniones" title={`Opiniones en Trustpilot (${unread.length})`}>
        <p className="max-w-text">
          Mostrá las buenas y las malas por igual. Dejá afuera las que hablan de suicidio, cuentan datos de salud, nombran a alguien o traen
          un contacto.
        </p>
        <ul>
          {[...unread, ...shown].map((one) => (
            <Row key={one.id} className="max-w-text">
              <Small muted>
                {plural(one.rating, 'estrella', 'estrellas')} de 5, <Day day={dayOf(one.at)} />
              </Small>
              <p lang={one.lang} className="wrap-anywhere">
                {one.text}
              </p>
              <form action="/api/revision" method="post" className="flex flex-wrap gap-3">
                <input type="hidden" name="opinion" value={one.id} />
                <input type="hidden" name="palabras" value={wordsOf(one)} />
                {shown.includes(one) ? (
                  <Button name="accion" value="no-mostrar">
                    Sacar del sitio
                  </Button>
                ) : (
                  <>
                    <Button strong name="accion" value="mostrar-opinion">
                      Mostrar en el sitio
                    </Button>
                    <Button name="accion" value="no-mostrar">
                      No mostrar
                    </Button>
                  </>
                )}
              </form>
            </Row>
          ))}
        </ul>
      </Section>
      <Section title="Estado">
        <Bullets
          items={[
            `Suscriptores confirmados: ${subscribers.map((row) => `${row.edition} ${row.n}`).join(', ') || 'ninguno'}.`,
            `Avisos de trabajo confirmados: ${alertCount()}.`,
            ...(failing.length
              ? failing.map((source) => `${sourceName(source.id)} falla hace ${source.failures} lecturas: ${source.error}`)
              : ['Todas las fuentes responden.']),
          ]}
        />
      </Section>
      {/* Whoever came in with their account leaves from its menu. */}
      {withKey && (
        <form action="/api/revision" method="post">
          <Button name="accion" value="salir">
            Salir
          </Button>
        </form>
      )}
    </div>
  );
}

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  const { estado = '' } = await searchParams;
  const done = textFor(STATES, estado);
  const error = textFor(ERRORS, estado);
  const inside = await isReviewer();
  return (
    <>
      <Heading title="Panel de revisión">
        <p>Para quien revisa las notas. Cada afirmación aparece junto a la frase que la respalda.</p>
        {inside && (
          <p>
            <Inside href="/admin">Volver a Administración</Inside>
          </p>
        )}
      </Heading>
      <Body className="space-y-6">
        {done && <Notice>{done}</Notice>}
        {inside && error && <Notice tone="alert">Error: {error}</Notice>}
        {inside ? <Panel withKey={await hasKey()} /> : <PanelDoor back="/revision" error={error} />}
      </Body>
    </>
  );
}
