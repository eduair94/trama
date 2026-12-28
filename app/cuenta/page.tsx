import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { WaysIn } from '@/components/account';
import { Checks, Radios } from '@/components/forms';
import { TakeBack } from '@/components/lending';
import { Notices } from '@/components/notices';
import { PostForm } from '@/components/post-form';
import { StoryList } from '@/components/story';
import {
  Body,
  Box,
  Bullets,
  Button,
  Columns,
  Day,
  Details,
  Heading,
  Inside,
  Notice,
  Row,
  Section,
  Small,
  StatusMark,
} from '@/components/ui';
import { PROCESSES } from '@/content/processes';
import { followsOf, noteVisit, savedBy } from '@/lib/account';
import { dayOf, today } from '@/lib/dates';
import { accountsOpen } from '@/lib/identity';
import { pageMetadata } from '@/lib/metadata';
import { EDITIONS } from '@/lib/newsletter';
import { devicesOf, noticeKeys } from '@/lib/notices';
import { deadlines } from '@/lib/processes';
import { one, ownPath, textFor, type Search } from '@/lib/requests';
import { isAdmin } from '@/lib/session';
import { mailReady } from '@/lib/settings';
import { TOPICS } from '@/lib/site';
import { NEWS_MAX, publishedSince } from '@/lib/stories';
import { editionOf } from '@/lib/subscribers';
import { plural } from '@/lib/text';
import { visitor } from '@/lib/visitor';

const DONE: Record<string, string> = {
  enviado: 'Te mandamos un correo con un enlace para entrar. Si no llega en unos minutos, mirá en correo no deseado.',
  salida: 'Cerraste la sesión.',
  seguidos: 'Guardamos lo que seguís.',
  boletin: 'Listo, estás en el boletín.',
  'sin-boletin': 'Listo, ya no estás en el boletín y borramos tu correo de esa lista.',
  olvidada: 'Listo. Ni Trama ni Firebase tienen ya la cuenta con la que entraste recién.',
};
const FAILED: Record<string, string> = {
  correo: 'revisá la dirección, por ejemplo nombre@correo.com.',
  limite: 'hubo demasiados intentos seguidos. Probá de nuevo en un rato.',
  cupo: 'hoy ya salieron todos los correos para entrar que permite el servicio. Entrá con Google o probá mañana.',
  vencido: 'ese enlace ya no sirve, o es de otro correo. Pedí uno nuevo.',
  cancelado: 'no terminaste de entrar con Google.',
  fallo: 'no pudimos comprobar quién sos. Probá de nuevo en un rato.',
  abierta: 'con esa dirección tenés una cuenta abierta en Trama, así que no borramos nada. Si querés, borrala desde «Borrar mi cuenta».',
  ninguna: 'con esa dirección no había ninguna cuenta. Entrá con la misma con la que habías creado la tuya.',
  entrar: 'tu sesión se cerró. Entrá de nuevo para seguir.',
};

/** How many of the new ones are listed; the count says how many there are. */
const SHOWN = 12;

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const failed = textFor(FAILED, one((await searchParams).estado));
  return pageMetadata('/cuenta', {
    title: failed ? 'Error: Tu cuenta' : 'Tu cuenta',
    description: 'Seguí temas y compromisos, guardá notas y recibí avisos.',
    index: false,
  });
}

export default async function AccountPage({ searchParams }: { searchParams: Search }) {
  if (!accountsOpen()) notFound();
  const search = await searchParams;
  const state = one(search.estado);
  const reader = await visitor();
  if (!reader) return <SignedOut state={state} back={ownPath(one(search.volver)) ?? '/cuenta'} forget={one(search.para) === 'borrar'} />;

  const done = textFor(DONE, state);
  const failed = textFor(FAILED, state);
  const follows = followsOf(reader.id);
  const processes = PROCESSES.filter((process) => follows.proceso.includes(process.slug));
  // A page asked for ahead, that nobody is looking at, is not a visit.
  const since = (await headers()).has('next-router-prefetch') ? reader.seen_before : noteVisit(reader);
  const fresh = publishedSince(follows, since, NEWS_MAX);
  const before = fresh.length < SHOWN ? publishedSince(follows, '', fresh.length + (fresh.length ? 3 : 6)).slice(fresh.length) : [];
  const following = follows.tema.length + follows.proceso.length;
  const next = deadlines(processes, today()).slice(0, 4);
  const saved = savedBy(reader.id);
  const edition = editionOf(reader.email);
  const admin = await isAdmin();
  return (
    <>
      <Heading title="Tu cuenta">
        <p className="wrap-anywhere">Entraste con {reader.email}.</p>
      </Heading>
      <Columns
        aside={
          <>
            {admin && (
              <Box title="Administración">
                <p>
                  <Inside href="/admin" alone>
                    Abrir el panel
                  </Inside>
                </p>
              </Box>
            )}
            {next.length > 0 && (
              <Box title="Plazos de lo que seguís">
                <ul>
                  {next.map(({ process, milestone, status }) => (
                    <Row key={process.slug + milestone.title} compact>
                      <Inside href={`/seguimiento/${process.slug}`}>{milestone.title}</Inside>
                      <Small>
                        <Day day={milestone.date} />
                        {milestone.estimated && ' (fecha estimada)'}
                      </Small>
                      <StatusMark status={status} />
                    </Row>
                  ))}
                </ul>
              </Box>
            )}
            <Box title="Boletín de los viernes">
              <PostForm action="/api/cuenta/boletin" className="stack">
                <Radios legend="A tu correo" name="edicion" options={{ no: 'No recibirlo', ...EDITIONS }} checked={edition ?? 'no'} />
                {!mailReady() && <Small>Todavía no mandamos correos. Si te anotás, te llega desde la primera edición que salga.</Small>}
                <Button>Guardar boletín</Button>
              </PostForm>
            </Box>
            <Box title="Sesión y datos">
              <div className="flex flex-wrap gap-2">
                <PostForm action="/api/cuenta/salir">
                  <Button>Cerrar sesión</Button>
                </PostForm>
                <PostForm action="/api/cuenta/salir">
                  <input type="hidden" name="todas" value="si" />
                  <Button>Cerrarla en todos lados</Button>
                </PostForm>
              </div>
              <Small>Al cerrar la sesión se terminan los avisos de ese navegador.</Small>
              <p>
                <Inside href="/api/cuenta/datos" download alone>
                  Bajar lo que guardamos de vos
                </Inside>
              </p>
              <Details summary="Borrar mi cuenta">
                <PostForm action="/api/cuenta/borrar" className="stack">
                  <p>
                    Borramos en el momento tu correo, lo que seguís, tus notas y conversaciones guardadas, los avisos y el boletín. No se
                    puede deshacer.
                  </p>
                  <Button strong>Borrar todo</Button>
                </PostForm>
              </Details>
            </Box>
            {/* The last one: it grows when the browser says whether it takes notices, and would move what is about to be pressed. */}
            <Box title="Avisos">
              <Notices publicKey={noticeKeys().publicKey} known={devicesOf(reader.id).map((device) => device.endpoint)} />
            </Box>
          </>
        }
      >
        {done && <Notice>{done}</Notice>}
        {failed && <Notice tone="alert">Error: {failed}</Notice>}
        <Section id="novedades" title="Lo nuevo en lo que seguís">
          {!following && <p className="max-w-text">Todavía no seguís nada. Elegí abajo los temas y compromisos que te interesan.</p>}
          {following > 0 && (
            <Small muted>
              {fresh.length === NEWS_MAX && 'Al menos '}
              {fresh.length ? plural(fresh.length, 'nota nueva', 'notas nuevas') : 'No hay notas nuevas'} desde tu visita del{' '}
              <Day day={dayOf(since)} long />.
            </Small>
          )}
          {fresh.length > 0 && <StoryList stories={fresh.slice(0, SHOWN)} level={3} />}
          {fresh.length > SHOWN && (
            <p>
              <Inside href="/noticias" alone>
                Ver todas las noticias
              </Inside>
            </p>
          )}
          {before.length > 0 && (
            <>
              <h3 className="text-h3">Ya estaban</h3>
              <StoryList stories={before} level={3} />
            </>
          )}
        </Section>
        <Section id="seguir" title="Qué seguís">
          <PostForm action="/api/cuenta/seguir" className="space-y-5">
            <input type="hidden" name="lista" value="si" />
            <Checks
              legend="Temas de las noticias"
              name="tema"
              options={Object.fromEntries(Object.entries(TOPICS).map(([key, { label }]) => [key, label]))}
              checked={follows.tema}
              inline
            />
            <Checks
              legend="Compromisos y procesos"
              name="proceso"
              options={Object.fromEntries(PROCESSES.map(({ slug, title }) => [slug, title]))}
              checked={follows.proceso}
            />
            <Button strong>Guardar lo que sigo</Button>
          </PostForm>
        </Section>
        <Section id="guardadas" title="Notas guardadas">
          {saved.length ? (
            <StoryList stories={saved} level={3} />
          ) : (
            <p className="max-w-text">
              En cada nota hay un botón para guardarla. <Inside href="/noticias">Ver las noticias</Inside>
            </p>
          )}
        </Section>
      </Columns>
    </>
  );
}

const SignedOut = ({ state, back, forget }: { state: string; back: string; forget: boolean }) => {
  const done = textFor(DONE, state);
  const failed = textFor(FAILED, state);
  const erased = state === 'borrada';
  if (erased || forget)
    return (
      <>
        <Heading title="Borrar tu cuenta">
          <p>{erased ? 'Ya borramos tu cuenta y todo lo que habías guardado en Trama.' : 'Falta comprobar que sos vos.'}</p>
        </Heading>
        <Body className="space-y-6">
          {done && <Notice>{done}</Notice>}
          {erased && <TakeBack />}
          <p className="max-w-text">
            Queda tu correo en Firebase, el servicio de Google que comprueba quién entra. Para borrarlo también de ahí hace falta que entres
            una última vez: no guardamos ninguna clave para hacerlo por vos.
          </p>
          {failed && failed !== FAILED.correo && <Notice tone="alert">Error: {failed}</Notice>}
          <WaysIn back="/cuenta" forget error={state === 'correo' ? failed : undefined} />
        </Body>
      </>
    );
  return (
    <>
      <Heading title="Tu cuenta">
        <p>Para seguir temas, guardar notas y enterarte cuando hay algo nuevo. Leer Trama no necesita cuenta.</p>
      </Heading>
      <Columns
        aside={
          <>
            <Box title="Para qué sirve">
              <Bullets
                items={[
                  'Seguir temas de las noticias y compromisos, y ver qué cambió desde tu última visita.',
                  'Recibir avisos en el navegador, sin que digan sobre qué tema.',
                  'Guardar notas para leer después.',
                  'Seguir desde otro aparato lo que hablaste con la IA, si querés.',
                  'Elegir o dejar el boletín sin buscar el correo.',
                ]}
              />
            </Box>
            <Box title="Qué guardamos" tone="wash">
              <p>
                Tu correo, lo que elegís seguir y las notas que guardás. Tus conversaciones con la IA, sólo si lo pedís. No guardamos tu
                nombre ni tu foto, ni qué páginas leés. Podés bajar o borrar todo cuando quieras.
              </p>
              <p>
                <Inside href="/privacidad#cuenta" alone>
                  Privacidad de la cuenta
                </Inside>
              </p>
            </Box>
          </>
        }
      >
        <Section title="Entrar o crear la cuenta">
          {done && <Notice>{done}</Notice>}
          {failed && state !== 'correo' && <Notice tone="alert">Error: {failed}</Notice>}
          <WaysIn back={back} error={state === 'correo' ? failed : undefined} />
        </Section>
      </Columns>
    </>
  );
};
