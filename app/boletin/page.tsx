import type { Metadata } from 'next';
import Link from 'next/link';
import { Subscribe } from '@/components/chrome';
import { Choices, Day, Heading, Notice, Page } from '@/components/ui';
import { EDITIONS, isEdition, issues } from '@/lib/newsletter';

const DONE: Record<string, string> = {
  pendiente: 'Te mandamos un correo. Abrilo y confirmá para empezar a recibir el boletín.',
  confirmada: 'Listo, tu suscripción quedó confirmada. El próximo viernes te llega el boletín.',
  baja: 'Listo, te diste de baja y borramos tu correo.',
};
const FAILED: Record<string, string> = {
  correo: 'revisá la dirección, por ejemplo nombre@correo.com.',
  limite: 'hubo demasiados intentos seguidos. Probá de nuevo en diez minutos.',
  envio: 'no pudimos mandar el correo de confirmación. Probá de nuevo en un rato.',
  'sin-correo': 'el envío por correo todavía no está activo.',
  vencida: 'ese enlace ya no sirve. Volvé a suscribirte y te mandamos otro.',
};
type Search = Promise<{ estado?: string; edicion?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const { estado = '' } = await searchParams;
  return {
    title: estado in FAILED ? 'Error: Boletín' : 'Boletín',
    description: 'Lo importante de la semana sobre salud mental en Uruguay, los viernes, en dos ediciones.',
    alternates: { canonical: '/boletin' },
  };
}

export default async function Newsletter({ searchParams }: { searchParams: Search }) {
  const { estado = '', edicion } = await searchParams;
  const edition = isEdition(edicion) ? edicion : 'general';
  const past = issues(edition);
  return (
    <>
      <Heading title="El boletín del viernes">
        <p>Una sola lectura por semana, en dos ediciones: una para cualquier persona y otra para profesionales de la salud.</p>
      </Heading>
      <Page className="space-y-6 py-8">
        {DONE[estado] && <Notice>{DONE[estado]}</Notice>}
        <Choices
          label="Edición"
          options={Object.entries(EDITIONS).map(([key, label]) => ({
            href: key === 'general' ? '/boletin' : `/boletin?edicion=${key}`,
            label,
            current: key === edition,
          }))}
        />
        {past.length ? (
          <ul>
            {past.map((issue) => (
              <li key={issue.id} className="border-t border-hair py-4">
                <h2 className="text-h3">
                  <Link href={`/boletin/${issue.day}${edition === 'general' ? '' : `?edicion=${edition}`}`} className="hover:underline">
                    {issue.subject}
                  </Link>
                </h2>
                <p className="mt-1 font-sans text-small text-muted">
                  <Day day={issue.day} long />
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p>La primera edición sale el viernes.</p>
        )}
      </Page>
      <Subscribe error={FAILED[estado]} edition={edition} />
    </>
  );
}
