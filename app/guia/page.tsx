import { HelpBox, PageIndex, Report, StepList } from '@/components/blocks';
import { Box, Columns, Day, Heading, Inside, Section } from '@/components/ui';
import { AUDIENCES, CHECKED_ON, GUIDE, type Audience } from '@/content/guide';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/guia');

export default function Guide() {
  return (
    <>
      <Heading title="Derechos y trámites en salud mental">
        <p>
          Qué dice la norma y dónde se hace cada trámite, para la persona, su familia y quienes trabajan en salud. Con enlace al texto
          oficial.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <PageIndex sections={AUDIENCES} />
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
            <Box title="También puede servirte">
              <p>
                <Inside href="/ley-de-salud-mental">Qué dice la Ley de Salud Mental</Inside>
              </p>
              <p>
                <Inside href="/ayuda#atenderte">Cómo atenderte con tu prestador</Inside>
              </p>
              <p>
                <Inside href="/consulta">Qué contar y preguntar en la consulta</Inside>
              </p>
              <p>
                <Inside href="/familias">Guía para familiares</Inside>
              </p>
              <p>
                <Inside href="/ayuda#acompanar">Cómo acompañar a alguien</Inside>
              </p>
              <p>
                <Inside href="/ayuda#reclamar">Cómo reclamar</Inside>
              </p>
              <p>
                <Inside href="/beneficios">Boletos, subsidios y otros beneficios</Inside>
              </p>
              <p>
                <Inside href="/beneficios/con-tu-psiquiatra">Cómo empezar un trámite con tu psiquiatra</Inside>
              </p>
              <p>
                <Inside href="/servicios">Servicios y centros de rehabilitación</Inside>
              </p>
            </Box>
          </>
        }
      >
        {(Object.keys(AUDIENCES) as Audience[]).map((audience) => (
          <Section key={audience} id={audience} title={AUDIENCES[audience]}>
            <StepList steps={GUIDE[audience]} />
          </Section>
        ))}
      </Columns>
    </>
  );
}
