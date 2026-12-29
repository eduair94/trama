import type { Metadata } from 'next';
import { Body, Bullets, Button, Heading, Inside } from '@/components/ui';
import { wantsOf } from '@/lib/job-alerts';
import { JOB_KINDS, PROFESSIONS } from '@/lib/jobs';
import { one, type Search } from '@/lib/requests';

export const metadata: Metadata = { title: 'Confirmá tus avisos de trabajo', robots: { index: false } };

export default async function Confirm({ searchParams }: { searchParams: Search }) {
  const t = one((await searchParams).t).slice(0, 64);
  const wants = wantsOf(t);
  return (
    <>
      <Heading title="Confirmá tus avisos de trabajo">
        <p>{wants ? 'Falta un paso. Vas a recibir ofertas con esto que elegiste:' : 'Ese enlace ya no sirve.'}</p>
      </Heading>
      <Body className="space-y-6">
        {wants ? (
          <>
            <Bullets
              items={[
                `Profesión: ${wants.professions.map((key) => PROFESSIONS[key]).join(', ')}.`,
                `Tipo de trabajo: ${wants.kinds.map((key) => JOB_KINDS[key]).join(', ') || 'cualquiera'}.`,
                `Dónde: ${wants.departments.join(', ') || 'todo el país'}.`,
              ]}
            />
            <form action="/api/trabajo/confirmar" method="post">
              <input type="hidden" name="t" value={t} />
              <Button strong>Confirmar</Button>
            </form>
            <p>
              ¿No es esto? <Inside href="/trabajo#avisos">Volvé a elegir</Inside> y te mandamos otro correo.
            </p>
          </>
        ) : (
          <p>
            <Inside href="/trabajo#avisos">Pedí los avisos otra vez</Inside> y te mandamos otro.
          </p>
        )}
      </Body>
    </>
  );
}
