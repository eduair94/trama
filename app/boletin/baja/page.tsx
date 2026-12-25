import type { Metadata } from 'next';
import { Body, Button, Heading } from '@/components/ui';

export const metadata: Metadata = { title: 'Darte de baja', robots: { index: false } };

export default async function Leave({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t = '' } = await searchParams;
  return (
    <>
      <Heading title="Darte de baja">
        <p>Dejás de recibir el boletín y borramos tu correo.</p>
      </Heading>
      <Body>
        <form action={`/api/baja?t=${encodeURIComponent(t)}`} method="post">
          <Button strong>Darme de baja</Button>
        </form>
      </Body>
    </>
  );
}
