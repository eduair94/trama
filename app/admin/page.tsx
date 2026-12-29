import type { Metadata } from 'next';
import { DOOR_ERRORS, PanelDoor } from '@/components/panel-door';
import { Body, Bullets, Columns, Cover, Day, Entries, Entry, Heading, Outside, Row, Section, Small } from '@/components/ui';
import { copiesWaiting } from '@/lib/audit';
import { dayOf } from '@/lib/dates';
import { health } from '@/lib/health';
import { opinionsToCheck } from '@/lib/opinions';
import { one, textFor, type Search } from '@/lib/requests';
import { isReviewer } from '@/lib/session';
import { SITE } from '@/lib/site';
import { heldNotices, waitingJobs } from '@/lib/jobs';
import { unreviewed } from '@/lib/stories';
import { subscriberCounts } from '@/lib/subscribers';
import { plural } from '@/lib/text';

export const metadata: Metadata = { title: 'Administración', robots: { index: false, follow: false } };

/** What is looked after outside the site. Each one asks for its own sign-in: nothing of the account opens them. */
const OUTSIDE = [
  { name: 'Publicaciones y tareas', href: `${SITE.repo}/actions`, about: 'GitHub: qué se publicó y qué falló' },
  { name: 'Lecturas para revisar', href: `${SITE.repo}/issues`, about: 'GitHub: catálogo de investigación y otros avisos' },
  {
    name: 'Cuentas de lectores',
    href: 'https://console.firebase.google.com/project/tramasalud-uy/authentication/users',
    about: 'Firebase',
  },
  { name: 'Visitas', href: 'https://analytics.google.com/', about: 'Google Analytics' },
  { name: 'Uso de las páginas', href: 'https://clarity.microsoft.com/projects', about: 'Microsoft Clarity' },
  { name: 'Búsquedas', href: 'https://search.google.com/search-console', about: 'Google Search Console' },
  { name: 'Errores del servidor', href: 'https://sentry.io/issues/', about: 'Sentry' },
  { name: 'Correos enviados', href: 'https://resend.com/emails', about: 'Resend' },
  { name: 'Dominio y correo que llega', href: 'https://dash.cloudflare.com/', about: 'Cloudflare' },
];

const When = ({ at }: { at: string | null }) => (at ? <Day day={dayOf(at)} long /> : 'nunca');

function Hub() {
  const { waiting, ...site } = health();
  const subscribers = subscriberCounts();
  const waits = [
    { href: '/revision#frenadas', name: 'Notas frenadas', n: waiting.held },
    { href: '/revision#mensajes', name: 'Mensajes sin atender', n: waiting.messages },
    { href: '/revision#ofertas', name: 'Ofertas de trabajo para revisar', n: waitingJobs().length },
    { href: '/revision#avisos-frenados', name: 'Avisos de trabajo frenados', n: heldNotices().length },
    { href: '/revision#conversaciones', name: 'Conversaciones con la IA sin leer', n: copiesWaiting() },
    { href: '/revision#opiniones', name: 'Opiniones por leer', n: opinionsToCheck().length },
    { href: '/revision#sin-revisar', name: 'Notas publicadas sin revisar', n: unreviewed() },
  ];
  return (
    <Columns
      aside={
        <Section id="otros" title="Otros paneles">
          <Small muted>Cada uno pide su propia sesión.</Small>
          <ul>
            {OUTSIDE.map(({ name, href, about }) => (
              <Row key={href} compact>
                <Outside href={href}>{name}</Outside>
                <Small muted>{about}</Small>
              </Row>
            ))}
          </ul>
        </Section>
      }
    >
      <Section id="espera" title="Para revisar">
        <Entries two>
          {waits.map(({ href, name, n }) => (
            <Entry key={href}>
              <Cover href={href} prefetch={false}>
                {name}: {n}
              </Cover>
            </Entry>
          ))}
        </Entries>
      </Section>
      <Section id="estado" title="Cómo está el sitio">
        <Bullets
          items={[
            <>
              Última lectura de las fuentes: <When at={site.lastRead} />.{' '}
              {plural(site.failingSources, 'fuente no responde', 'fuentes no responden')}.
            </>,
            <>
              Noticias publicadas: {site.stories}. Último cambio: <When at={site.lastStory} />.
            </>,
            <>
              Páginas de Temas: {site.articles}. Última lectura: <When at={site.lastArticles} />. Con errores: {waiting.articles}.
            </>,
            `Sin clasificar hace más de un día: ${waiting.unsorted}. Notas que no se pudieron escribir: ${waiting.unwritten}.`,
            `Suscriptores confirmados: ${subscribers.map(({ edition, n }) => `${edition} ${n}`).join(', ') || 'ninguno'}. Boletines sin enviar: ${waiting.unsent}.`,
            `Versión publicada: ${site.commit.slice(0, 7) || 'sin datos'}.`,
          ]}
        />
      </Section>
    </Columns>
  );
}

export default async function AdminPage({ searchParams }: { searchParams: Search }) {
  const { estado } = await searchParams;
  const inside = await isReviewer();
  return (
    <>
      <Heading title="Administración" alone>
        <p>Lo que espera a una persona y cómo está el sitio.</p>
      </Heading>
      {inside ? (
        <Hub />
      ) : (
        <Body>
          <PanelDoor back="/admin" error={textFor(DOOR_ERRORS, one(estado))} />
        </Body>
      )}
    </>
  );
}
