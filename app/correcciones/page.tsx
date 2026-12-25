import { Body, Day, Heading, Inside, Row, Small, TitleLink } from '@/components/ui';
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
          <ul className="max-w-text">
            {CORRECTIONS.map((correction) => (
              <Row key={`${correction.day}-${correction.page}`}>
                <TitleLink href={correction.page}>{correction.title}</TitleLink>
                <p className="mt-1.5">{correction.detail}</p>
                <Small muted className="mt-1">
                  <Day day={correction.day} long />
                </Small>
              </Row>
            ))}
          </ul>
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
