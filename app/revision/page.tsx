import type { Metadata } from 'next';
import { Button, Day, Field, Heading, input, Notice, Outside, Page } from '@/components/ui';
import { all } from '@/lib/db';
import { dayOf } from '@/lib/dates';
import { isReviewer, reviewOpen } from '@/lib/session';
import { sourceName } from '@/lib/sources';
import { storiesToReview, storyClaims, storySources, type Story } from '@/lib/stories';
import { subscriberCounts } from '@/lib/subscribers';

export const metadata: Metadata = { title: 'Panel de revisión', robots: { index: false, follow: false } };

const STATES: Record<string, string> = {
  aprobada: 'La nota quedó publicada y marcada como revisada.',
  oculta: 'La nota ya no se ve en el sitio.',
  listo: 'Mensaje marcado como atendido.',
};
const ERRORS: Record<string, string> = {
  clave: 'esa clave no es correcta.',
  limite: 'hubo demasiados intentos. Probá en diez minutos.',
  incompleta: 'la nota necesita título, resumen y texto.',
  'no-esta': 'esa nota ya no existe.',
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
  const claims = storyClaims(story.id);
  const name = new Map(sources.map((source) => [source.id, source]));
  const text = (label: string, field: string, value: string, rows: number) => (
    <label className="block">
      <span className="mb-1 block font-bold">{label}</span>
      <textarea name={field} defaultValue={value} rows={rows} className={input} />
    </label>
  );
  return (
    <details id={`n${story.id}`} className="border-t border-hair py-2">
      <summary className="min-h-11 py-2">
        <span className="font-sans text-h3 font-bold">{story.title}</span>{' '}
        <span className="font-sans text-small text-muted">
          {story.status === 'held' ? 'Frenada' : 'Publicada'}, <Day day={story.happened_on} />
          {story.sensitive.length > 0 && `. Toca: ${story.sensitive.join(', ')}`}
        </span>
      </summary>
      <div className="grid gap-8 py-4 md:grid-cols-2">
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
            <section>
              <h3 className="text-h3">Por qué se frenó</h3>
              <ul className="mt-1 list-[square] space-y-1 pl-5">
                {story.hold_reason.split('\n').map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <h3 className="text-h3">Afirmaciones y su respaldo</h3>
            <dl className="mt-1 space-y-3">
              {claims.map((claim) => (
                <div key={claim.text}>
                  <dt>{claim.text}</dt>
                  <dd className="border-l-3 border-hair pl-3 text-muted">
                    «{claim.quote}», {sourceName(name.get(claim.item_id)?.source ?? '')}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h3 className="text-h3">Fuentes</h3>
            <ul className="mt-1 space-y-1.5">
              {sources.map((source) => (
                <li key={source.id}>
                  <Outside href={source.url}>{source.title}</Outside>, {sourceName(source.source)}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </details>
  );
}

interface Message {
  id: number;
  kind: string;
  about: string;
  body: string;
  reply_to: string;
  created_at: string;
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
  return (
    <div className="space-y-11">
      <section>
        <h2 className="mb-2 text-h2">Frenadas ({held.length})</h2>
        {held.length ? held.map((story) => <Review key={story.id} story={story} />) : <p>Ninguna.</p>}
      </section>
      <section>
        <h2 className="mb-2 text-h2">Publicadas sin revisar ({live.length})</h2>
        {live.length ? live.map((story) => <Review key={story.id} story={story} />) : <p>Ninguna.</p>}
      </section>
      <section>
        <h2 className="mb-2 text-h2">Mensajes ({messages.length})</h2>
        <ul>
          {messages.map((message) => (
            <li key={message.id} className="max-w-text border-t border-hair py-4">
              <p className="font-sans text-small text-muted">
                {message.kind}, <Day day={dayOf(message.created_at)} />
                {message.about && `, sobre ${message.about}`}
                {message.reply_to && `, responder a ${message.reply_to}`}
              </p>
              <p className="my-2 whitespace-pre-wrap">{message.body}</p>
              <form action="/api/revision" method="post">
                <input type="hidden" name="id" value={message.id} />
                <Button name="accion" value="mensaje-listo" aria-label={`Marcar como atendido el mensaje ${message.id}`}>
                  Marcar como atendido
                </Button>
              </form>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-2 text-h2">Estado</h2>
        <ul className="list-[square] space-y-1 pl-5">
          <li>Suscriptores confirmados: {subscribers.map((row) => `${row.edition} ${row.n}`).join(', ') || 'ninguno'}.</li>
          {failing.length ? (
            failing.map((source) => (
              <li key={source.id}>
                {sourceName(source.id)} falla hace {source.failures} lecturas: {source.error}
              </li>
            ))
          ) : (
            <li>Todas las fuentes responden.</li>
          )}
        </ul>
      </section>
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
  const inside = await isReviewer();
  return (
    <>
      <Heading title="Panel de revisión">
        <p>Para quien revisa las notas. Cada afirmación aparece junto a la frase que la respalda.</p>
      </Heading>
      <Page className="space-y-6 py-8">
        {STATES[estado] && <Notice>{STATES[estado]}</Notice>}
        {inside && ERRORS[estado] && <Notice tone="alert">Error: {ERRORS[estado]}</Notice>}
        {inside ? <Panel /> : reviewOpen() ? <Login error={ERRORS[estado]} /> : <p>El panel está cerrado: falta configurar su clave.</p>}
      </Page>
    </>
  );
}
