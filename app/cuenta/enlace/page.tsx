import { notFound } from 'next/navigation';
import { Field, input } from '@/components/forms';
import { PostForm } from '@/components/post-form';
import { Body, Button, Heading, Inside } from '@/components/ui';
import { accountsOpen } from '@/lib/identity';
import { pageMetadata } from '@/lib/metadata';
import { one, type Search } from '@/lib/requests';
import { tripOf } from '@/lib/visitor';

export const metadata = pageMetadata('/cuenta/enlace', {
  title: 'Entrar a Trama',
  description: 'El último paso para entrar.',
  index: false,
});

/** Where the link of the mail leads. Coming in takes a button: mail filters open links on their own, and each works once. */
export default async function MailLink({ searchParams }: { searchParams: Search }) {
  if (!accountsOpen()) notFound();
  const search = await searchParams;
  const code = one(search.oobCode).slice(0, 500);
  const trip = await tripOf();
  return (
    <>
      <Heading title={trip?.forget ? 'Borrar tu cuenta' : 'Entrar a Trama'}>
        <p>{code ? 'Falta un paso.' : 'A este enlace le falta una parte.'}</p>
      </Heading>
      <Body>
        {code ? (
          <PostForm action="/api/cuenta/enlace" className="max-w-text space-y-4">
            <input type="hidden" name="codigo" value={code} />
            {trip?.email ? (
              <p className="wrap-anywhere">Vas a entrar con {trip.email}.</p>
            ) : (
              <Field
                label="Tu correo"
                hint="Escribilo de nuevo: lo pediste en otro navegador."
                error={one(search.estado) === 'correo' ? 'revisá la dirección, por ejemplo nombre@correo.com.' : undefined}
              >
                {(ids) => <input {...ids} type="email" name="correo" required autoComplete="email" className={input} />}
              </Field>
            )}
            <Button strong>{trip?.forget ? 'Borrar de Firebase' : 'Entrar'}</Button>
          </PostForm>
        ) : (
          <p>
            <Inside href="/cuenta" alone>
              Pedir otro enlace
            </Inside>
          </p>
        )}
      </Body>
    </>
  );
}
