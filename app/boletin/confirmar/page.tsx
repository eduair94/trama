import type { Metadata } from 'next';
import { Body, Button, Heading } from '@/components/ui';

export const metadata: Metadata = { title: 'Confirmá tu suscripción', robots: { index: false } };

export default async function Confirm({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t = '' } = await searchParams;
  return (
    <>
      <Heading title="Confirmá tu suscripción">
        <p>Falta un paso para que el boletín te llegue los viernes.</p>
      </Heading>
      <Body>
        <form action="/api/confirmar" method="post">
          <input type="hidden" name="t" value={t} />
          <Button strong>Confirmar</Button>
        </form>
      </Body>
    </>
  );
}
