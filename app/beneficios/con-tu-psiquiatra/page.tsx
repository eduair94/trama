import { HelpBox, PageIndex, Part, Report } from '@/components/blocks';
import { Box, Columns, Day, Heading, Inside, JsonLd, Section, Small, Sources } from '@/components/ui';
import { CHECKED_ON, PARTS, SOURCES } from '@/content/benefits/psychiatrist';
import { benefitBySlug } from '@/lib/benefits';
import { staticMetadata } from '@/lib/metadata';
import { trailData } from '@/lib/structured';

const PATH = '/beneficios/con-tu-psiquiatra';
const TITLE = 'Cómo empezar un trámite con tu psiquiatra';
export const metadata = staticMetadata(PATH);

export default function WithPsychiatrist() {
  return (
    <>
      <JsonLd data={trailData('/beneficios', 'Beneficios', PATH, TITLE)} />
      <Heading title={TITLE}>
        <p>
          Licencia médica, pensión, jubilación por incapacidad o ayudas: qué pedir en la consulta, qué presentar, cómo es el examen y qué
          hacer si te lo niegan.
        </p>
        <Small>
          <Inside href="/beneficios" alone>
            Todos los beneficios
          </Inside>
        </Small>
      </Heading>
      <Columns
        aside={
          <>
            <PageIndex sections={Object.fromEntries(PARTS.map((part) => [part.id, part.title]))} />
            <HelpBox />
            <Box title="Qué es esta guía" tone="wash">
              <p>
                Resume páginas oficiales leídas el <Day day={CHECKED_ON} long />. Tu psiquiatra informa cómo estás. Quien decide el
                beneficio es el organismo.
              </p>
              <p>
                <Report about={PATH} alone>
                  Avisar que algo cambió
                </Report>
              </p>
            </Box>
          </>
        }
      >
        {PARTS.map(({ benefits = [], ...part }) => (
          <Part key={part.id} {...part}>
            {benefits.map((slug) => (
              <p key={slug} className="mt-4">
                <Inside href={`/beneficios/${slug}`} alone strong>
                  Requisitos y papeles: {benefitBySlug(slug)!.name}
                </Inside>
              </p>
            ))}
          </Part>
        ))}
        <Section id="fuentes" title="De dónde sale">
          <Sources sources={SOURCES} />
        </Section>
      </Columns>
    </>
  );
}
