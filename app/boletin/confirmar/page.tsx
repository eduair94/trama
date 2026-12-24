import type { Metadata } from 'next';
import { Button, Heading, Page } from '@/components/ui';

export const metadata: Metadata = { title: 'Confirmá tu suscripción', robots: { index: false } };

export default async function Confirm({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t = '' } = await searchParams;
  return (
    <>
      <Heading title="Confirmá tu suscripción">
        <p>Falta un paso para que el boletín te llegue los viernes.</p>
      </Heading>
      <Page className="py-8">
        <form action="/api/confirmar" method="post">
          <input type="hidden" name="t" value={t} />
          <Button strong>Confirmar</Button>
        </form>
      </Page>
    </>
  );
}
