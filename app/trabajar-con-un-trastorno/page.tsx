import { HelpBox, PageIndex, Report, StepList, Unknowns, Ways } from '@/components/blocks';
import { Box, Columns, Day, Heading, Section } from '@/components/ui';
import { CHECKED_ON, PORTALS, RIGHTS, SUPPORTED, UNKNOWN } from '@/content/employment';
import { staticMetadata } from '@/lib/metadata';

const PATH = '/trabajar-con-un-trastorno';
export const metadata = staticMetadata(PATH);

const PARTS = {
  portales: 'Dónde buscar empleo',
  apoyo: 'Quién te acompaña',
  derechos: 'Tu diagnóstico, la pensión y la empresa',
};

export default function Employment() {
  return (
    <>
      <Heading path={PATH} title="Trabajar con un trastorno mental" symbol="persona">
        <p>
          No encontramos en Uruguay un portal de empleo sólo para personas con un trastorno psiquiátrico. Hay uno para personas con
          discapacidad, un filtro en los llamados del Estado y programas que acompañan.
        </p>
      </Heading>
      <Columns
        first={<PageIndex sections={PARTS} />}
        aside={
          <>
            <HelpBox />
            <Ways
              title="También te puede servir"
              ways={[
                ['/beneficios?tema=trabajo', 'Beneficios sobre el trabajo'],
                ['/beneficios/registro-de-personas-con-discapacidad', 'Registro de discapacidad del MIDES'],
                ['/rehabilitacion', 'Centros de rehabilitación y cuánto cuestan'],
                ['/trastornos/estres-laboral-y-burnout', 'Estrés laboral y burnout'],
              ]}
            />
            <Box title="Qué es esta guía" tone="wash">
              <p>
                Resume páginas oficiales y de cada programa, leídas el <Day day={CHECKED_ON} long />. Las ofertas y los cupos cambian:
                confirmá antes de ir.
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
        <Section id="portales" title={PARTS.portales}>
          <StepList steps={PORTALS} />
        </Section>
        <Section id="apoyo" title={PARTS.apoyo}>
          <StepList steps={SUPPORTED} />
        </Section>
        <Section id="derechos" title={PARTS.derechos}>
          <StepList steps={RIGHTS} />
        </Section>
        <Unknowns items={UNKNOWN} />
      </Columns>
    </>
  );
}
