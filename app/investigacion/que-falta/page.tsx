import { MoreToRead } from '@/components/articles/list';
import { Told } from '@/components/medicine';
import { HelpBox, PageIndex, Report } from '@/components/blocks';
import { CatalogBox, GapLinks, WorkList } from '@/components/research';
import { Box, Bullets, Columns, Day, Footnote, Heading, Inside, Section, Small, Sources } from '@/components/ui';
import { GAPS, GAPS_CHECKED_ON, type Gap } from '@/content/research-gaps';
import { THEMES } from '@/content/research-vocabulary';
import { articlesAbout } from '@/lib/articles';
import { staticMetadata } from '@/lib/metadata';
import { findWorks, themeAddress, worksAddress, worksWith } from '@/lib/research';
import { synthesesFor, synthesisPath } from '@/lib/syntheses';

export const metadata = staticMetadata('/investigacion/que-falta');

const dated = GAPS.filter((gap) => gap.decision);
const undated = GAPS.filter((gap) => !gap.decision);

const PARTS = {
  pronto: 'Lo que se decide pronto',
  'sin-plazo': 'Sin plazo, y pesan igual',
  'una-por-una': 'Una por una',
  'en-todas': 'Lo que se repite en todas',
};

const Entry = ({ gap }: { gap: Gap }) => (
  <Section id={gap.id} title={gap.title} level={3} className="border-t-3 border-line pt-5 [&+section]:mt-6">
    <div className="max-w-text space-y-4">
      {gap.why.map((fact) => (
        <div key={fact.text} className="stack">
          <p>
            <Told>{fact.text}</Told>
          </p>
          <Sources sources={[fact.source]} />
        </div>
      ))}
      <div className="stack">
        <h4 className="font-bold">Qué encontramos</h4>
        <Bullets
          items={gap.counts.map(({ label, filters }) => {
            const count = findWorks(filters).length;
            return count ? (
              <Inside href={worksAddress(filters)}>
                Trabajos {label}: {count}
              </Inside>
            ) : (
              <>Trabajos {label}: ninguno</>
            );
          })}
        />
        <p>
          <Told>{gap.found}</Told>
        </p>
      </div>
      <div className="stack">
        <h4 className="font-bold">Qué falta</h4>
        <p>{gap.missing}</p>
      </div>
      {gap.decision && (
        <div className="stack">
          <h4 className="font-bold">Para qué decisión sirve, hasta {gap.decision.by}</h4>
          <p>{gap.decision.text}</p>
          <Sources sources={[gap.decision.source]} />
        </div>
      )}
      <Box title="Un estudio posible" tone="wash" level={4}>
        <p>
          <strong>{gap.question}</strong>
        </p>
        <p>{gap.design}</p>
        <p>
          <strong>Quién tiene los datos:</strong> {gap.data}
        </p>
      </Box>
    </div>
    <h4 className="font-bold">Los trabajos más cercanos</h4>
    <WorkList works={worksWith(gap.works)} level={5} bare />
    <Small className="flex flex-wrap gap-3">
      {synthesesFor(gap.id).map((synthesis) => (
        <Inside key={synthesis.id} href={synthesisPath(synthesis)} alone strong>
          Qué dicen juntos los que hay: «{synthesis.title}»
        </Inside>
      ))}
      {gap.themes.map((theme) => (
        <Inside key={theme} href={themeAddress(theme)} alone>
          Todo sobre {THEMES[theme].label.toLowerCase()}
        </Inside>
      ))}
    </Small>
  </Section>
);

export default function Missing() {
  return (
    <>
      <Heading
        title="Qué falta saber sobre salud mental en Uruguay"
        trail={{ section: '/investigacion', label: 'Investigación', path: '/investigacion/que-falta' }}
        tone="black"
      >
        <p>
          {GAPS.length} preguntas sin respuesta local que un psiquiatra, un equipo o un posgrado podrían tomar. Cada una dice por qué
          importa, qué se encontró, qué estudio la respondería y quién tiene los datos.
        </p>
      </Heading>
      <Columns
        first={
          <>
            <HelpBox />
            <PageIndex sections={PARTS} />
          </>
        }
        aside={
          <>
            <Box title="Cómo elegimos">
              <Bullets
                items={[
                  'El problema es grande según un documento oficial, o el propio Estado dice que no tiene el dato.',
                  'En el catálogo hay pocos trabajos sobre Uruguay, o ninguno que responda la pregunta.',
                  'Hay una decisión en camino que ese dato ayudaría a tomar. Van primero las que tienen un plazo más cercano.',
                ]}
              />
            </Box>
            <Box title="Qué no es" tone="wash">
              <p>
                <strong>Ningún psiquiatra revisó todavía este análisis.</strong> Lo escribió una inteligencia artificial a partir del
                catálogo y de los documentos enlazados. Las preguntas y los diseños son propuestas de Trama, no una agenda oficial. No
                encontramos una agenda oficial de investigación en salud mental.
              </p>
              <p>
                Si trabajás en uno de estos temas y falta un estudio, <Report about="/investigacion/que-falta">contanos</Report>. Lo
                sumamos.
              </p>
            </Box>
            <CatalogBox />
          </>
        }
      >
        <Section id="pronto" title={PARTS.pronto}>
          <p className="max-w-text">
            La Estrategia de Salud Mental 2025-2030 puso año a estas decisiones. En varias eligió un indicador sin decir de qué número se
            parte.
          </p>
          <GapLinks gaps={dated} />
        </Section>
        <Section id="sin-plazo" title={PARTS['sin-plazo']}>
          <GapLinks gaps={undated} />
        </Section>
        <Section id="una-por-una" title={PARTS['una-por-una']}>
          {[...dated, ...undated].map((gap) => (
            <Entry key={gap.id} gap={gap} />
          ))}
        </Section>
        <Section id="en-todas" title={PARTS['en-todas']}>
          <Bullets
            items={[
              'Casi todo describe un momento. Faltan estudios que sigan a las mismas personas.',
              'Muchos datos ya existen en historias clínicas, farmacias y agendas, y no se publican.',
              'La mayoría de los estudios que dicen dónde se hicieron son de Montevideo.',
              'Muchos resultados quedan en jornadas y monografías que no llegan a un catálogo abierto. Publicarlos también llena un hueco.',
            ]}
          />
          <p className="flex flex-wrap gap-3">
            <Inside href="/investigacion/cruces" alone strong>
              Ver las cifras por edad, departamento y tema
            </Inside>{' '}
            <Inside href="/investigacion/conclusiones" alone>
              Lo que aparece al cruzar los datos
            </Inside>
          </p>
        </Section>
        <MoreToRead articles={articlesAbout('/investigacion/que-falta')} />
        <Footnote>
          Fuentes leídas el <Day day={GAPS_CHECKED_ON} long />. Los números de trabajos se cuentan solos y llevan a la lista. «No
          encontramos» quiere decir eso: puede haber algo que no vimos.
        </Footnote>
      </Columns>
    </>
  );
}
