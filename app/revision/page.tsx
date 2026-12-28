import type { Metadata } from 'next';
import { Field, input } from '@/components/forms';
import { Claims, StorySources } from '@/components/story';
import { Body, Bullets, Button, Day, Details, Heading, Notice, Row, Section, Small } from '@/components/ui';
import { all } from '@/lib/db';
import { dayOf } from '@/lib/dates';
import { checkedOpinions, opinions, opinionsToCheck, wordsOf } from '@/lib/opinions';
import { textFor } from '@/lib/requests';
import { isReviewer, reviewOpen } from '@/lib/session';
import { mailReady } from '@/lib/settings';
import { SITE } from '@/lib/site';
import { sourceName } from '@/lib/sources';
import { storiesToReview, storyClaims, storySources, type Story } from '@/lib/stories';
import { subscriberCounts } from '@/lib/subscribers';
import { plural } from '@/lib/text';

export const metadata: Metadata = { title: 'Panel de revisión', robots: { index: false, follow: false } };

const STATES: Record<string, string> = {
  aprobada: 'La nota quedó publicada y marcada como revisada.',
  oculta: 'La nota ya no se ve en el sitio.',
  opinion: 'Tu decisión sobre la opinión quedó guardada.',
  listo: 'Mensaje marcado como atendido.',
  respondido: 'La respuesta salió y el mensaje quedó como atendido.',
};
const ERRORS: Record<string, string> = {
  clave: 'esa clave no es correcta.',
  limite: 'hubo demasiados intentos. Probá en diez minutos.',
  sesion: 'la sesión venció y tu respuesta no se guardó. Entrá de nuevo y volvé a escribirla.',
  incompleta: 'la nota necesita título, resumen y texto.',
  'no-esta': 'esa nota ya no existe.',
  'ya-atendido': 'ese mensaje ya estaba atendido, o no dejó un correo.',
  'sin-respuesta': 'la respuesta estaba vacía.',
  enviandose:
    'ya hay una respuesta en camino para ese mensaje. Lo que escribiste recién no se guardó: en quince minutos podés mandar otra.',
  'no-salio': 'la respuesta no salió. Quedó guardada en el mensaje: probá de nuevo.',
  dudosa: 'no sabemos si la respuesta salió. Quedó guardada en el mensaje; en quince minutos se puede mandar otra vez.',
};

const Login = ({ error }: { error?: string }) => (
  <form action="/api/revision" method="post" className="max-w-text space-y-4">
    <input type="hidden" name="accion" value="entrar" />
    <Field label="Clave" error={error}>
      {(ids) => <input {...ids} type="password" name="clave" required autoComplete="current-password" className={input} />}
    </Field>
    <Button strong>Entrar</Button>
  </form>
);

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
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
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

function Panel() {
  const stories = storiesToReview();
  const held = stories.filter((story) => story.status === 'held');
  const live = stories.filter((story) => story.status === 'published');
  const messages = all<Message>('SELECT * FROM messages WHERE done_at IS NULL ORDER BY id DESC LIMIT 50');
  const failing = all<{ id: string; error: string; failures: number }>(
    'SELECT id, error, failures FROM sources WHERE failures >= 3 ORDER BY failures DESC',
  );
  const subscribers = subscriberCounts();
  const unread = opinionsToCheck();
  const said = opinions();
  const shown = said ? checkedOpinions(said) : [];
  return (
    <div className="space-y-11">
      <Section title={`Frenadas (${held.length})`}>
        {held.length ? held.map((story) => <Review key={story.id} story={story} />) : <p>Ninguna.</p>}
      </Section>
      <Section title={`Publicadas sin revisar (${live.length})`}>
        {live.length ? live.map((story) => <Review key={story.id} story={story} />) : <p>Ninguna.</p>}
      </Section>
      <Section title={`Mensajes (${messages.length})`}>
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
      <Section title={`Opiniones en Trustpilot (${unread.length})`}>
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
            ...(failing.length
              ? failing.map((source) => `${sourceName(source.id)} falla hace ${source.failures} lecturas: ${source.error}`)
              : ['Todas las fuentes responden.']),
          ]}
        />
      </Section>
      <form action="/api/revision" method="post">
        <Button name="accion" value="salir">
          Salir
        </Button>
      </form>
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
      </Heading>
      <Body className="space-y-6">
        {done && <Notice>{done}</Notice>}
        {inside && error && <Notice tone="alert">Error: {error}</Notice>}
        {inside ? <Panel /> : reviewOpen() ? <Login error={error} /> : <p>El panel está cerrado: falta configurar su clave.</p>}
      </Body>
    </>
  );
}
