import { HelpBox, Report } from '@/components/blocks';
import { Table } from '@/components/table';
import { Box, Bullets, Columns, Day, Footnote, Heading, Inside, JsonLd, Outside, Section, Small, Sources } from '@/components/ui';
import {
  BURNOUT,
  BURNOUT_IS,
  CHECKED_ON,
  DISTRESS,
  LINKED_TO,
  NARCISSISM,
  PSYCHIATRISTS_2019,
  SMALL_STUDIES,
  SUPPORT,
  SURVEY_2026,
  type Finding,
} from '@/content/health-workers';
import { staticMetadata } from '@/lib/metadata';
import { themeAddress } from '@/lib/research';
import { trailData } from '@/lib/structured';
import { thousands } from '@/lib/text';

const PATH = '/profesionales/salud-mental';
const TITLE = 'La salud mental de quienes trabajan en salud';

export const metadata = staticMetadata(PATH);

const Findings = ({ items }: { items: Finding[] }) => (
  <div className="max-w-text space-y-4">
    {items.map((item) => (
      <div key={item.text}>
        <p>{item.text}</p>
        <Sources sources={item.sources} className="mt-1" />
      </div>
    ))}
  </div>
);

export default function HealthWorkers() {
  return (
    <>
      <JsonLd data={trailData('/profesionales', 'Para profesionales', PATH, TITLE)} />
      <Heading title={TITLE} tone="black">
        <p>
          En Uruguay está medido el desgaste, sobre todo en médicos. No encontramos estudios que muestren más narcisismo que en el resto de
          la gente.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <HelpBox />
            <Box title="Si trabajás en salud">
              <p>{SUPPORT.text}</p>
              <p>
                Correo:{' '}
                <a href={`mailto:${SUPPORT.mail}`} className="wrap-anywhere link">
                  {SUPPORT.mail}
                </a>
              </p>
              <Sources sources={SUPPORT.sources} />
              <p>
                Para enfermería, psicología y otros trabajos de la salud no encontramos un programa parecido. Si conocés uno,{' '}
                <Report about={PATH}>avisanos</Report>.
              </p>
            </Box>
            <Box title="Cómo leer estos datos" tone="wash">
              <p>
                <strong>Son cuestionarios, no diagnósticos.</strong> Muestran cómo se sentía quien respondió.
              </p>
              <p>
                <strong>Respondió quien quiso.</strong> Puede haber contestado más la gente que la estaba pasando mal, o menos.
              </p>
              <p>
                <strong>No hablan de una persona.</strong> Ningún porcentaje dice cómo está ni cómo trabaja quien te atiende.
              </p>
            </Box>
          </>
        }
      >
        <Section title="Desgaste laboral en Uruguay">
          <Findings items={[BURNOUT_IS]} />
          <Table
            caption="Personas con desgaste laboral en cada estudio"
            columns={[
              { label: 'Quiénes', text: true },
              { label: 'Con desgaste' },
              { label: 'Respondieron' },
              { label: 'Estudio', text: true },
            ]}
            rows={BURNOUT.map(({ group, when, share, answers, source }) => [
              { show: `${group}, ${when}`, value: group },
              { show: `${String(share).replace('.', ',')}%`, value: share },
              { show: thousands(answers), value: answers },
              { show: <Outside href={source.url}>{source.name}</Outside>, value: source.name },
            ])}
          />
          <p className="mt-4 max-w-text">
            No sirven para armar un ranking: preguntaron a grupos distintos, en años distintos y con pocas respuestas. En la encuesta más
            grande contestó el 7,4% de los médicos colegiados, y sus autores avisan que la muestra no fue al azar.
          </p>
          <Small muted className="mt-3 max-w-text">
            Dejamos afuera dos estudios muy chicos, donde una persona cambia mucho el porcentaje.
          </Small>
          <Sources sources={SMALL_STUDIES} className="mt-1 max-w-text" />
        </Section>
        <Section title="Con qué se relaciona">
          <Findings items={LINKED_TO} />
          <p className="mt-4 max-w-text">Que dos cosas aparezcan juntas no prueba que una cause la otra.</p>
        </Section>
        <Section title="Ansiedad, depresión y psicofármacos">
          <Findings items={DISTRESS} />
        </Section>
        <Section id="narcisismo" title="¿Hay más narcisismo entre los profesionales de la salud?">
          <p className="mb-4 max-w-text">
            Es una idea que se repite, y no encontramos datos que la sostengan. Tampoco encontramos un estudio que diga cuántos
            profesionales de la salud tienen un trastorno de la personalidad, en Uruguay ni en otro país.
          </p>
          <Findings items={NARCISSISM} />
          <p className="mt-4 max-w-text">
            Tener rasgos narcisistas no es tener un trastorno. El diagnóstico lo hace un profesional que evalúa a la persona, no quien la
            trata en una consulta o en el trabajo.
          </p>
          <p className="mt-4 max-w-text">
            Si alguien te trató mal, no hace falta ponerle un diagnóstico para reclamar. Acá está{' '}
            <Inside href="/ayuda#reclamar">dónde y cómo hacerlo</Inside>.
          </p>
        </Section>
        <Section title="Lo que no se sabe">
          <Bullets
            items={[
              'Cuántos profesionales de la salud tienen un diagnóstico de salud mental en Uruguay.',
              'Cómo están hoy enfermería, psicología, auxiliares y administrativos: lo que encontramos es viejo, chico o de una sola institución.',
              <>
                Cómo cambió con los años. El Colegio Médico hizo una <Outside href={SURVEY_2026.url}>encuesta nacional en 2026</Outside> y
                todavía no encontramos los resultados.
              </>,
              <>
                Qué pasa con quienes atienden salud mental. Hay un{' '}
                <Outside href={PSYCHIATRISTS_2019.url}>{PSYCHIATRISTS_2019.name}</Outside> que no pudimos abrir, y por eso no damos su
                cifra.
              </>,
            ]}
          />
          <Inside href={themeAddress('trabajo')} alone strong className="mt-3">
            Todos los trabajos que juntamos sobre trabajo y desgaste
          </Inside>
        </Section>
        <Footnote>
          Cómo lo hicimos: una inteligencia artificial buscó estudios publicados y leyó cada cifra en el estudio o en su resumen el{' '}
          <Day day={CHECKED_ON} long />. No hicimos una encuesta propia. No es una revisión sistemática: puede faltar algún trabajo. Ningún
          profesional de la salud revisó esta página. Si ves un error, <Report about={PATH}>avisanos</Report>.
        </Footnote>
      </Columns>
    </>
  );
}
