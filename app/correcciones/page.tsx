import { Body, Day, Entries, Entry, Heading, Inside, Small, TitleLink } from '@/components/ui';
import { CORRECTIONS } from '@/content/corrections';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/correcciones');

export default function Corrections() {
  return (
    <>
      <Heading title="Correcciones">
        <p>Cuando un dato publicado estaba mal, lo arreglamos y lo contamos acá.</p>
      </Heading>
      <Body>
        {CORRECTIONS.length ? (
          <Entries className="max-w-text">
            {CORRECTIONS.map((correction) => (
              <Entry key={`${correction.day}-${correction.page}`}>
                <TitleLink href={correction.page}>{correction.title}</TitleLink>
                <p>{correction.detail}</p>
                <Small muted>
                  <Day day={correction.day} long />
                </Small>
              </Entry>
            ))}
          </Entries>
        ) : (
          <p>Todavía no hubo correcciones.</p>
        )}
        <p className="mt-6">
          <Inside href="/contacto">Avisar un error</Inside>
        </p>
      </Body>
    </>
  );
}
