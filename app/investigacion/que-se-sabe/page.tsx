import { HelpBox, Report } from '@/components/blocks';
import { Box, Columns, Entries, Entry, Footnote, Heading, Inside, Small, TitleLink } from '@/components/ui';
import { SYNTHESES } from '@/content/syntheses';
import { staticMetadata } from '@/lib/metadata';
import { KNOWN, synthesisPath, worksOf, yearsOf } from '@/lib/syntheses';

export const metadata = staticMetadata(KNOWN);

export default function Known() {
  return (
    <>
      <Heading
        title="Qué dicen juntas las investigaciones de Uruguay"
        trail={{ section: '/investigacion', label: 'Investigación', path: KNOWN }}
        tone="black"
        symbol="libro"
      >
        <p>
          Leímos juntos trabajos que se publicaron por separado. Salieron {SYNTHESES.length} conclusiones que ninguno dice solo. Cada una
          tiene su ficha, con lo que encontró cada trabajo y por qué puede estar mal.
        </p>
      </Heading>
      <Columns
        first={<HelpBox />}
        aside={
          <>
            <Box title="Qué valor tienen" tone="wash">
              <p>
                <strong>Son lecturas nuestras y no resultados.</strong> Las escribió una inteligencia artificial a partir de lo que cuenta
                la página de cada trabajo, que sale del documento completo cuando está abierto y de su resumen cuando no. Ningún
                especialista las revisó.
              </p>
              <p>
                Los trabajos usaron métodos, años y grupos distintos. Por eso no sumamos ni promediamos sus cifras. No es una revisión
                sistemática: puede faltar un trabajo que diga otra cosa.
              </p>
              <p>
                Si conocés uno, o leímos mal tu trabajo, <Report about={KNOWN}>avisanos</Report>.
              </p>
            </Box>
            <Box title="Seguir leyendo">
              <p>
                <Inside href="/investigacion/en-la-practica" alone>
                  Qué se puede hacer con lo investigado
                </Inside>
              </p>
              <p>
                <Inside href="/investigacion/conclusiones" alone>
                  Lo que aparece al cruzar cifras oficiales
                </Inside>
              </p>
              <p>
                <Inside href="/investigacion/que-falta" alone>
                  Qué falta saber
                </Inside>
              </p>
            </Box>
          </>
        }
      >
        <Entries two>
          {SYNTHESES.map((synthesis) => {
            const works = worksOf(synthesis);
            return (
              // The mark is where links to this list pointed when all of them were on one page.
              <Entry key={synthesis.id} id={synthesis.id}>
                <TitleLink href={synthesisPath(synthesis)} prefetch={false}>
                  {synthesis.title}
                </TitleLink>
                <Small muted>
                  {works.length} trabajos, de {yearsOf(works)}
                </Small>
              </Entry>
            );
          })}
        </Entries>
        <Footnote>«No encontramos» quiere decir eso: puede haber algo que no vimos.</Footnote>
      </Columns>
    </>
  );
}
