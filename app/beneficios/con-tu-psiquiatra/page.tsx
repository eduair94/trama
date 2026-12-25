import { HelpBox, PageIndex, Part, Report } from '@/components/blocks';
import { Box, Columns, Day, Heading, Inside, Section, Sources } from '@/components/ui';
import { CHECKED_ON, PARTS, SOURCES } from '@/content/benefits/psychiatrist';
import { benefitBySlug } from '@/lib/benefits';
import { staticMetadata } from '@/lib/metadata';

const PATH = '/beneficios/con-tu-psiquiatra';
const TITLE = 'Cómo empezar un trámite con tu psiquiatra';
export const metadata = staticMetadata(PATH);

export default function WithPsychiatrist() {
  return (
    <>
      <Heading title={TITLE} trail={{ section: '/beneficios', label: 'Beneficios', path: PATH }}>
        <p>
          Licencia médica, pensión, jubilación por incapacidad o ayudas: qué pedir en la consulta, qué presentar, cómo es el examen y qué
          hacer si te lo niegan.
        </p>
      </Heading>
      <Columns
        first={<PageIndex sections={Object.fromEntries(PARTS.map((part) => [part.id, part.title]))} />}
        aside={
          <>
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
              <p key={slug}>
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
