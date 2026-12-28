import { Box, Columns, Day, Entries, Entry, Heading, Inside, Small, TitleLink } from '@/components/ui';
import { CORRECTIONS } from '@/content/corrections';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/correcciones');

export default function Corrections() {
  return (
    <>
      <Heading path="/correcciones" title="Correcciones">
        <p>Cuando un dato publicado estaba mal, lo arreglamos y lo contamos acá.</p>
      </Heading>
      <Columns
        aside={
          <Box title="¿Viste algo mal?">
            <p>Decinos qué página es y qué dice mal. Si tenés la fuente, mejor.</p>
            <p>
              <Inside href="/contacto" alone strong>
                Avisar un error
              </Inside>
            </p>
          </Box>
        }
      >
        {CORRECTIONS.length ? (
          <Entries>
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
      </Columns>
    </>
  );
}
