import type { Metadata } from 'next';
import { Body, Button, Heading } from '@/components/ui';
import { one, type Search } from '@/lib/requests';

export const metadata: Metadata = { title: 'Dejar los avisos de trabajo', robots: { index: false } };

export default async function Leave({ searchParams }: { searchParams: Search }) {
  const t = one((await searchParams).t).slice(0, 64);
  return (
    <>
      <Heading title="Dejar los avisos de trabajo">
        <p>Dejás de recibir ofertas y borramos tu correo de esta lista. Si recibís el boletín, sigue igual.</p>
      </Heading>
      <Body>
        <form action={`/api/trabajo/baja?t=${encodeURIComponent(t)}`} method="post">
          <Button strong>Darme de baja</Button>
        </form>
      </Body>
    </>
  );
}
