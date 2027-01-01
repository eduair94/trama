import { AI_TRAIL, AiPages } from '@/components/ai';
import { Numbered, PageIndex, Report } from '@/components/blocks';
import { Table } from '@/components/table';
import { Box, Bullets, Columns, Day, Footnote, Heading, Inside, Outside, Section, Sources } from '@/components/ui';
import { CHECKS, MY_QUESTIONS, RULES } from '@/content/ai-checks';
import { AI_CHECKED_ON } from '@/content/ai-uses';
import { EVIDENCE, sourcesOf } from '@/lib/ai-evidence';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/investigacion/ia/antes-de-usar');

const SECTIONS = {
  preguntas: 'Las diez preguntas',
  normas: 'Qué piden las normas de Uruguay',
  consulta: 'Si te atienden con una IA',
} as const;

export default function BeforeUsing() {
  return (
    <>
      <Heading title="Antes de usar una IA con pacientes" trail={{ ...AI_TRAIL, path: '/investigacion/ia/antes-de-usar' }} tone="black">
        <p>{CHECKS.length} preguntas para hacerle a quien vende o propone una herramienta. Cada una sale de un problema que ya ocurrió.</p>
        <p>Si no hay respuesta para una, todavía no la uses con pacientes.</p>
      </Heading>
      <Columns
        first={<PageIndex sections={SECTIONS} />}
        aside={
          <>
            <Box title="Hacé la cuenta" tone="wash">
              <p>Una prueba que acierta mucho puede dar muchas falsas alarmas.</p>
              <p>
                <Inside href="/investigacion/ia/resultado-positivo" alone strong>
                  Abrir la calculadora
                </Inside>
              </p>
            </Box>
            <AiPages current="/investigacion/ia/antes-de-usar" />
          </>
        }
      >
        <Section id="preguntas" title={SECTIONS.preguntas}>
          <Numbered
            items={CHECKS.map(({ ask, why, good }) => ({
              key: ask,
              body: (
                <>
                  <h3 className="text-h3">{ask}</h3>
                  <p className="max-w-text">{why.text}</p>
                  <p className="max-w-text">
                    <strong>Una buena respuesta:</strong> {good}
                  </p>
                  <Sources sources={sourcesOf(why.from)} />
                </>
              ),
            }))}
          />
        </Section>
        <Section id="normas" title={SECTIONS.normas}>
          <p className="max-w-text">
            No encontramos en Uruguay una ley general sobre inteligencia artificial. Estas normas ya alcanzan a muchas herramientas.
          </p>
          <Table
            caption="Normas uruguayas que pueden aplicarse"
            columns={[
              { label: 'Norma', text: true },
              { label: 'Qué dice', text: true },
            ]}
            rows={RULES.map(({ name, asks, from }) => [{ show: <Outside href={EVIDENCE[from]!.url}>{name}</Outside>, value: name }, asks])}
          />
          <Box title="Consultá a un abogado" tone="wash" level={3}>
            <p>
              Este resumen no es un consejo legal. No encontramos una norma uruguaya que diga cómo se aplica todo esto a un chatbot o a una
              cámara en una sala. Pedí esa respuesta por escrito antes de empezar.
            </p>
          </Box>
        </Section>
        <Section id="consulta" title={SECTIONS.consulta}>
          <p className="max-w-text">Podés preguntar y podés decir que no. Estas preguntas sirven en cualquier consulta:</p>
          <Bullets items={MY_QUESTIONS} />
          <p className="max-w-text">
            Cómo prepararte para una consulta está en <Inside href="/consulta">La consulta</Inside>.
          </p>
        </Section>
        <Footnote>
          Leímos las normas y los estudios el <Day day={AI_CHECKED_ON} long />. Una inteligencia artificial escribió la página. Ningún
          especialista la revisó. Si algo cambió, <Report about="/investigacion/ia/antes-de-usar">avisanos</Report>.
        </Footnote>
      </Columns>
    </>
  );
}
