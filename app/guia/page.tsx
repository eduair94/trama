import { HelpBox, PageIndex, Report, StepList, Ways } from '@/components/blocks';
import { Box, Columns, Day, Heading, Section } from '@/components/ui';
import { AUDIENCES, CHECKED_ON, GUIDE, type Audience } from '@/content/guide';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/guia');

export default function Guide() {
  return (
    <>
      <Heading path="/guia" title="Derechos y trámites en salud mental" symbol="ley">
        <p>
          Qué dice la norma y dónde se hace cada trámite, para la persona, su familia y quienes trabajan en salud. Con enlace al texto
          oficial.
        </p>
      </Heading>
      <Columns
        first={<PageIndex sections={AUDIENCES} />}
        aside={
          <>
            <HelpBox />
            <Box title="Qué es esta guía" tone="wash">
              <p>
                Resume textos oficiales que leímos el <Day day={CHECKED_ON} long />. No reemplaza el consejo de un abogado ni el de tu
                equipo de salud.
              </p>
              <p>
                <Report about="/guia" alone>
                  Avisar que algo cambió
                </Report>
              </p>
            </Box>
            <Ways
              title="También puede servirte"
              ways={[
                ['/ley-de-salud-mental', 'Qué dice la Ley de Salud Mental'],
                ['/ayuda#atenderte', 'Cómo atenderte con tu prestador'],
                ['/consulta', 'Qué contar y preguntar en la consulta'],
                ['/familias', 'Guía para familiares'],
                ['/ayuda#acompanar', 'Cómo acompañar a alguien'],
                ['/ayuda#reclamar', 'Cómo reclamar'],
                ['/beneficios', 'Boletos, subsidios y otros beneficios'],
                ['/beneficios/con-tu-psiquiatra', 'Cómo empezar un trámite con tu psiquiatra'],
                ['/servicios', 'Servicios y centros de rehabilitación'],
              ]}
            />
          </>
        }
      >
        {(Object.keys(AUDIENCES) as Audience[]).map((audience) => (
          <Section key={audience} id={audience} title={AUDIENCES[audience]}>
            <StepList steps={GUIDE[audience]} medicines />
          </Section>
        ))}
      </Columns>
    </>
  );
}
