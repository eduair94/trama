import { HelpBox, PageIndex, Report } from '@/components/blocks';
import { WorkList } from '@/components/research';
import { Together } from '@/components/synthesis';
import { Box, Bullets, Columns, Day, Details, Footnote, Heading, Inside, Section } from '@/components/ui';
import { GAPS } from '@/content/research-gaps';
import { SYNTHESES, SYNTHESES_CHECKED_ON, type Synthesis } from '@/content/syntheses';
import { staticMetadata } from '@/lib/metadata';
import { worksOf, yearsOf } from '@/lib/syntheses';

export const metadata = staticMetadata('/investigacion/que-se-sabe');

const Entry = ({ synthesis }: { synthesis: Synthesis }) => {
  const { id, title, shows, so, limits, use } = synthesis;
  const works = worksOf(synthesis);
  const gap = GAPS.find((one) => one.id === synthesis.gap);
  return (
    <Section id={id} title={title} className="border-t-3 border-line pt-5">
      <Together shows={shows} so={so} />
      <div className="max-w-text space-y-4">
        <div className="stack">
          <h3 className="font-bold">Para qué sirve</h3>
          <p>{use}</p>
        </div>
        <div className="stack">
          <h3 className="font-bold">Por qué puede estar mal</h3>
          <Bullets items={limits} />
        </div>
        {gap && (
          <p>
            Qué falta: <Inside href={`/investigacion/que-falta#${gap.id}`}>{gap.title}</Inside>.
          </p>
        )}
      </div>
      <Details summary={`Los ${works.length} trabajos, de ${yearsOf(works)}`}>
        <WorkList works={works} bare />
      </Details>
    </Section>
  );
};

export default function Known() {
  return (
    <>
      <Heading
        title="Qué dicen juntas las investigaciones de Uruguay"
        trail={{ section: '/investigacion', label: 'Investigación', path: '/investigacion/que-se-sabe' }}
        tone="black"
        symbol="libro"
      >
        <p>
          Leímos juntos trabajos que se publicaron por separado. Salieron {SYNTHESES.length} conclusiones que ninguno dice solo. Cada una
          muestra qué encontró cada trabajo y por qué puede estar mal.
        </p>
      </Heading>
      <Columns
        first={
          <>
            <HelpBox />
            <PageIndex sections={Object.fromEntries(SYNTHESES.map(({ id, title }) => [id, title]))} />
          </>
        }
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
                Si conocés uno, o leímos mal tu trabajo, <Report about="/investigacion/que-se-sabe">avisanos</Report>.
              </p>
            </Box>
            <Box title="Seguir leyendo">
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
        {SYNTHESES.map((synthesis) => (
          <Entry key={synthesis.id} synthesis={synthesis} />
        ))}
        <Footnote>
          Trabajos leídos el <Day day={SYNTHESES_CHECKED_ON} long />. «No encontramos» quiere decir eso: puede haber algo que no vimos.
        </Footnote>
      </Columns>
    </>
  );
}
