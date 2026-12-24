import type { Metadata } from 'next';
import Link from 'next/link';
import { Day, Heading, Page } from '@/components/ui';
import { CORRECTIONS } from '@/content/corrections';

export const metadata: Metadata = {
  title: 'Correcciones',
  description: 'Errores que publicamos y corregimos.',
  alternates: { canonical: '/correcciones' },
};

export default function Corrections() {
  return (
    <>
      <Heading title="Correcciones">
        <p>Cuando un dato publicado estaba mal, lo arreglamos y lo contamos acá.</p>
      </Heading>
      <Page className="py-8">
        {CORRECTIONS.length ? (
          <ul className="max-w-text">
            {CORRECTIONS.map((correction) => (
              <li key={`${correction.day}-${correction.page}`} className="border-t border-hair py-4">
                <h2 className="text-h3">
                  <Link href={correction.page} className="link">
                    {correction.title}
                  </Link>
                </h2>
                <p className="mt-1">{correction.detail}</p>
                <p className="mt-1 font-sans text-small text-muted">
                  <Day day={correction.day} long />
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p>Todavía no hubo correcciones.</p>
        )}
        <p className="mt-6">
          <Link href="/contacto" className="link">
            Avisar un error
          </Link>
        </p>
      </Page>
    </>
  );
}
