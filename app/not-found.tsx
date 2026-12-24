import type { Metadata } from 'next';
import Link from 'next/link';
import { Heading, Page } from '@/components/ui';

export const metadata: Metadata = { title: 'No encontramos esa página' };

export default function NotFound() {
  return (
    <>
      <Heading title="No encontramos esa página">
        <p>Puede que el enlace esté mal escrito, o que hayamos retirado la nota.</p>
      </Heading>
      <Page className="py-8">
        <ul className="font-sans font-bold">
          {[
            ['/noticias', 'Buscar en las noticias'],
            ['/seguimiento', 'Ver los procesos que seguimos'],
            ['/ayuda', 'Pedir ayuda'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href!} className="inline-flex min-h-11 items-center link">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Page>
    </>
  );
}
