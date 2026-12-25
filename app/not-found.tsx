import type { Metadata } from 'next';
import { SiteSearch } from '@/components/site-search';
import { Body, Heading, Inside } from '@/components/ui';

export const metadata: Metadata = { title: 'No encontramos esa página' };

const NEXT = { '/noticias': 'Ver las noticias', '/seguimiento': 'Ver los procesos que seguimos', '/ayuda': 'Pedir ayuda' };

export default function NotFound() {
  return (
    <>
      <Heading title="No encontramos esa página" alone>
        <p>Puede que el enlace esté mal escrito, o que hayamos retirado la nota.</p>
        <SiteSearch onField />
      </Heading>
      <Body>
        <ul className="flex flex-wrap gap-3">
          {Object.entries(NEXT).map(([href, label]) => (
            <li key={href}>
              <Inside href={href} alone strong>
                {label}
              </Inside>
            </li>
          ))}
        </ul>
      </Body>
    </>
  );
}
