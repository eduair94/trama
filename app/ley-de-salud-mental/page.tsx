import { HelpBox, PageIndex, Report, StepText } from '@/components/blocks';
import { Box, Bullets, Columns, Day, Heading, Inside, JsonLd, Outside, Row, Section, Small, Sources } from '@/components/ui';
import { CHECKED_ON, LAW, LAW_HISTORY, LAW_PARTS, NOT_IN_LAW, type LawPart } from '@/content/law';
import { staticMetadata } from '@/lib/metadata';
import { trailData } from '@/lib/structured';

export const metadata = staticMetadata('/ley-de-salud-mental');

const TITLE = 'Ley de Salud Mental (19.529)';
const parts = Object.keys(LAW_PARTS) as LawPart[];
const SECTIONS = {
  ...Object.fromEntries(parts.map((part) => [part, LAW_PARTS[part].title])),
  'no-dice': 'Qué no dice',
  cambios: 'Cómo cambió',
};

export default function Law() {
  return (
    <>
      <JsonLd data={trailData('/guia', 'Derechos y trámites', '/ley-de-salud-mental', TITLE)} />
      <Heading title={TITLE}>
        <p>
          Es la ley que protege los derechos de quienes usan servicios de salud mental en Uruguay. Qué dice, en palabras simples y con el
          enlace a cada artículo.
        </p>
        <Small className="mt-2">
          <Outside href={LAW.url}>Texto oficial completo</Outside>
        </Small>
      </Heading>
      <Columns
        aside={
          <>
            <PageIndex sections={SECTIONS} />
            <HelpBox />
            <Box title="Para usarla" tone="wash">
              <p>
                <Inside href="/guia">Derechos y trámites, paso a paso</Inside>
              </p>
              <p>
                <Inside href="/ayuda#atenderte">Cómo pedir atención y en qué plazos</Inside>
              </p>
              <p>
                <Inside href="/ayuda#reclamar">Cómo reclamar</Inside>
              </p>
            </Box>
            <Box title="Qué es esta página" tone="wash">
              <p>
                Un resumen nuestro. Leímos la ley y sus decretos el <Day day={CHECKED_ON} long />. No reemplaza el texto oficial ni el
                consejo de un abogado.
              </p>
              <p>
                <Report about="/ley-de-salud-mental" alone>
                  Avisar que algo cambió
                </Report>
              </p>
            </Box>
          </>
        }
      >
        {parts.map((part) => (
          <Section key={part} id={part} title={LAW_PARTS[part].title}>
            <ul>
              {LAW_PARTS[part].steps.map((step) => (
                <Row key={step.title}>
                  <StepText step={step} />
                </Row>
              ))}
            </ul>
            {part === 'cierre' && (
              <p className="mt-3 max-w-text">
                Hasta 2025 la ley también prohibía internar en los asilos existentes. En diciembre de 2026 el Parlamento aprobó volver a
                poner esa prohibición en el artículo 38, pero todavía no encontramos su promulgación.{' '}
                <Inside href="/seguimiento/vilardebo">El detalle, y qué pasa con el Hospital Vilardebó</Inside>.
              </p>
            )}
          </Section>
        ))}
        <Section id="no-dice" title={SECTIONS['no-dice']}>
          <Bullets items={NOT_IN_LAW} />
          <p className="mt-3 max-w-text">
            Los plazos y lo que tiene que cubrir tu prestador están en <Inside href="/ayuda#atenderte">Pedir ayuda</Inside>.
          </p>
        </Section>
        <Section id="cambios" title={SECTIONS.cambios}>
          <ul>
            {LAW_HISTORY.map(({ day, text, sources }) => (
              <Row key={day}>
                <h3 className="text-h3">
                  <Day day={day} long />
                </h3>
                <p className="mt-1 max-w-text">{text}</p>
                <Sources sources={sources} className="mt-1" />
              </Row>
            ))}
          </ul>
        </Section>
      </Columns>
    </>
  );
}
