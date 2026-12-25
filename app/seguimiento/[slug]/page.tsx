import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Follow } from '@/components/account';
import { HelpBox, ReadingLevel, Report, Unknowns } from '@/components/blocks';
import { GapLinks } from '@/components/research';
import { StoryList } from '@/components/story';
import { Timeline } from '@/components/timeline';
import { Columns, Day, Footnote, Heading, JsonLd, Outside, Row, Section, StatusMark } from '@/components/ui';
import { PROCESSES } from '@/content/processes';
import { GAPS } from '@/content/research-gaps';
import { today } from '@/lib/dates';
import { pageMetadata } from '@/lib/metadata';
import { deadlines, processStatus } from '@/lib/processes';
import { findStories } from '@/lib/stories';
import { trailData } from '@/lib/structured';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ para?: string }>;
}
const find = async (params: Props['params']) => {
  const { slug } = await params;
  return PROCESSES.find((process) => process.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const process = await find(params);
  return process
    ? pageMetadata(`/seguimiento/${process.slug}`, { title: process.searchTitle, description: process.summary })
    : { title: 'No encontramos ese proceso' };
}

export default async function ProcessPage({ params, searchParams }: Props) {
  const process = await find(params);
  if (!process) notFound();
  const path = `/seguimiento/${process.slug}`;
  const forPros = (await searchParams).para === 'profesionales';
  const gaps = GAPS.filter((gap) => gap.processes.includes(process.slug));
  const { stories } = findStories({ process: process.slug, size: 8 });
  const day = today();
  const next = deadlines([process], day)[0];
  return (
    <>
      <JsonLd data={trailData('/seguimiento', 'Seguimiento', path, process.title)} />
      <Heading title={process.title} tone="blue">
        <p>{process.summary}</p>
        <div className="mt-5">
          <StatusMark status={processStatus(process, day)} />
          {next && (
            <p className="font-bold">
              {next.status === 'late' ? 'Pendiente' : 'Próximo'}: {next.milestone.title}, <Day day={next.milestone.date} />
              {next.milestone.estimated && ' (fecha estimada)'}
            </p>
          )}
        </div>
        <Follow kind="proceso" id={process.slug} path={path} onField>
          Seguir este proceso
        </Follow>
      </Heading>
      <Columns
        first={process.sensitive && <HelpBox />}
        aside={
          <>
            {process.positions.length > 0 && (
              <Section title="Qué dice cada parte">
                <ul>
                  {process.positions.map((position) => (
                    <Row key={position.who} compact>
                      <strong>{position.who}.</strong> {position.says} <Outside href={position.source.url}>{position.source.name}</Outside>
                    </Row>
                  ))}
                </ul>
              </Section>
            )}
            <Unknowns items={process.unknowns} />
          </>
        }
      >
        <Section title="De qué se trata">
          <ReadingLevel path={path} forPros={forPros} />
          <div className="prose mt-4">
            {(forPros ? process.pro : process.plain).map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Section>
        <Section title="Qué se comprometió y para cuándo">
          <Timeline process={process} day={day} />
          <Footnote>
            Revisado contra las fuentes el <Day day={process.checkedOn} long />. Un plazo figura vencido cuando pasó la fecha y no
            encontramos un documento público que pruebe que se cumplió. <Report about={path}>¿Tenés un dato que falta?</Report>
          </Footnote>
        </Section>
        {gaps.length > 0 && (
          <Section title="Lo que todavía no se investigó">
            <p className="max-w-text">
              Preguntas sin respuesta local que ayudarían a decidir esto, con lo que encontramos y qué estudio las respondería.
            </p>
            <GapLinks gaps={gaps} />
          </Section>
        )}
        {stories.length > 0 && (
          <Section title="Noticias de este proceso">
            <StoryList stories={stories} level={3} />
          </Section>
        )}
      </Columns>
    </>
  );
}
