import type { Metadata } from 'next';
import { EditionChoices } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { Body, Day, Entries, Entry, Heading, Notice, Small, TitleLink } from '@/components/ui';
import { pageMetadata } from '@/lib/metadata';
import { isEdition, issuePath, issues } from '@/lib/newsletter';
import { textFor } from '@/lib/requests';

const DONE: Record<string, string> = {
  pendiente: 'Te mandamos un correo. Abrilo y confirmá para empezar a recibir el boletín.',
  confirmada: 'Listo, tu suscripción quedó confirmada. El próximo viernes te llega el boletín.',
  baja: 'Listo, te diste de baja y borramos tu correo.',
};
const FAILED: Record<string, string> = {
  correo: 'revisá la dirección, por ejemplo nombre@correo.com.',
  limite: 'hubo demasiados intentos seguidos. Probá de nuevo en diez minutos.',
  repetido: 'ya pidieron varias veces la confirmación para ese correo. Buscala en correo no deseado o probá mañana.',
  lleno: 'hoy ya mandamos todas las confirmaciones que podemos. Probá mañana.',
  envio: 'no pudimos mandar el correo de confirmación. Probá de nuevo en un rato.',
  'sin-correo': 'el envío por correo todavía no está activo.',
  vencida: 'ese enlace ya no sirve. Volvé a suscribirte y te mandamos otro.',
};
type Search = Promise<{ estado?: string; edicion?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const { estado = '' } = await searchParams;
  return pageMetadata('/boletin', textFor(FAILED, estado) ? { title: 'Error: Boletín' } : {});
}

export default async function Newsletter({ searchParams }: { searchParams: Search }) {
  const { estado = '', edicion } = await searchParams;
  const edition = isEdition(edicion) ? edicion : 'general';
  const past = issues(edition);
  const done = textFor(DONE, estado);
  return (
    <>
      <Heading title="El boletín del viernes" symbol="carta">
        <p>Una sola lectura por semana, en dos ediciones: una para cualquier persona y otra para profesionales de la salud.</p>
      </Heading>
      <Body className="space-y-6">
        {done && <Notice>{done}</Notice>}
        <EditionChoices current={edition} />
        {past.length ? (
          <Entries>
            {past.map((issue) => (
              <Entry key={issue.id}>
                <TitleLink href={issuePath(edition, issue.day)}>{issue.subject}</TitleLink>
                <Small muted>
                  <Day day={issue.day} long />
                </Small>
              </Entry>
            ))}
          </Entries>
        ) : (
          <p>La primera edición sale el viernes.</p>
        )}
      </Body>
      <Subscribe error={textFor(FAILED, estado)} edition={edition} />
    </>
  );
}
