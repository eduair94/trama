import { HelpBox, PageIndex, Report, StepList, TalkLists } from '@/components/blocks';
import { Box, Bullets, Columns, Day, Heading, Inside, Phone, Section } from '@/components/ui';
import { CHECKED_ON } from '@/content/care-sources';
import { NATIONAL_LINE } from '@/content/help';
import { AFTER, ASK, BEFORE, DURING, SHEET, TELL } from '@/content/visit';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/consulta');

const SECTIONS = {
  antes: 'Antes de ir',
  durante: 'Qué esperar de la consulta',
  contar: 'Qué contarle',
  preguntar: 'Qué preguntarle',
  despues: 'Después de la consulta',
  hoja: 'Una hoja para llevar',
};

export default function Visit() {
  return (
    <>
      <Heading title="Tu consulta con el psiquiatra">
        <p>
          Qué esperar, qué contarle y qué preguntarle. Cuanto mejor sepa lo que te pasa, mejor puede orientar el diagnóstico y el
          tratamiento.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <PageIndex sections={SECTIONS} />
            <HelpBox />
            <Box title="Qué es esta guía" tone="wash">
              <p>
                Resume leyes uruguayas y guías de organismos de salud de Estados Unidos y el Reino Unido, leídas el{' '}
                <Day day={CHECKED_ON} long />. No la revisó un profesional de la salud y no reemplaza lo que te diga quien te atiende.
              </p>
              <p>
                <Report about="/consulta" alone>
                  Avisar un error o sugerir algo
                </Report>
              </p>
            </Box>
            <Box title="También puede servirte">
              <p>
                <Inside href="/ayuda#atenderte">Cómo pedir la consulta y en cuánto tiempo</Inside>
              </p>
              <p>
                <Inside href="/psiquiatras">Lista de psiquiatras</Inside>
              </p>
              <p>
                <Inside href="/guia#persona">Tus derechos y trámites</Inside>
              </p>
              <p>
                <Inside href="/familias">Guía para familiares</Inside>
              </p>
              <p>
                <Inside href="/apps">Apps para llevar un registro</Inside>
              </p>
            </Box>
          </>
        }
      >
        <Section id="antes" title={SECTIONS.antes}>
          <StepList steps={BEFORE} />
        </Section>
        <Section id="durante" title={SECTIONS.durante}>
          <StepList steps={DURING} />
        </Section>
        <Section id="contar" title={SECTIONS.contar}>
          <p className="max-w-text">
            No tenés que contar todo el primer día. Si pensaste en morir o en hacerte daño, decilo primero, y si es ahora llamá al{' '}
            <Phone inline number={NATIONAL_LINE.number} />.
          </p>
          <TalkLists lists={TELL} />
        </Section>
        <Section id="preguntar" title={SECTIONS.preguntar}>
          <p className="max-w-text">
            Elegí las que más te importan. Si no entendés la respuesta, volvé a preguntar. Las listas las armamos con las fuentes que
            figuran en cada una.
          </p>
          <TalkLists lists={ASK} />
        </Section>
        <Section id="despues" title={SECTIONS.despues}>
          <StepList steps={AFTER} />
        </Section>
        <Section id="hoja" title={SECTIONS.hoja}>
          <p className="max-w-text">Copiala en un papel o en el teléfono y completala antes de ir. Este sitio no guarda nada tuyo.</p>
          <Bullets items={SHEET} />
        </Section>
      </Columns>
    </>
  );
}
