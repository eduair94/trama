import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EditionChoices, HelpBox } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { Columns, Day, Entries, Entry, Heading, Inside, Row, Section, Small, StatusMark, TitleLink } from '@/components/ui';
import { longDate } from '@/lib/dates';
import { pageMetadata } from '@/lib/metadata';
import { EDITIONS, isEdition, issueOf, issuePath, itemPath } from '@/lib/newsletter';

interface Props {
  params: Promise<{ dia: string }>;
  searchParams: Promise<{ edicion?: string }>;
}
async function find({ params, searchParams }: Props) {
  const [{ dia }, { edicion }] = await Promise.all([params, searchParams]);
  return issueOf(dia, isEdition(edicion) ? edicion : 'general');
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const issue = await find(props);
  if (!issue) return { title: 'No encontramos ese boletín' };
  const path = issuePath(issue.edition, issue.day);
  return pageMetadata(path, {
    title: `Boletín del ${longDate(issue.day)}, ${EDITIONS[issue.edition].toLowerCase()}`,
    description: `${issue.subject}. Lo importante de la semana sobre salud mental en Uruguay.`,
    card: `/boletin/${issue.day}${issue.edition === 'general' ? '' : `/${issue.edition}`}`,
  });
}

export default async function IssuePage(props: Props) {
  const issue = await find(props);
  if (!issue) notFound();
  const { sections, deadlines } = issue.content;
  return (
    <>
      <Heading
        title={issue.subject}
        trail={{ section: '/boletin', label: 'Boletín', path: issuePath(issue.edition, issue.day) }}
        tone="blue"
      >
        <Small>
          Boletín del <Day day={issue.day} long />. {EDITIONS[issue.edition]}
        </Small>
      </Heading>
      <Columns aside={<HelpBox />}>
        <div className="space-y-5">
          <EditionChoices day={issue.day} current={issue.edition} />
          {sections.map((section) => (
            <Section key={section.title} title={section.title}>
              <Entries>
                {section.stories.map((story) => (
                  <Entry key={story.slug}>
                    <TitleLink href={itemPath(story)} level={3}>
                      {story.title}
                    </TitleLink>
                    <p>{story.summary}</p>
                  </Entry>
                ))}
              </Entries>
            </Section>
          ))}
          {deadlines.length > 0 && (
            <Section title="Plazos que miramos">
              <ul>
                {deadlines.map((entry) => (
                  <Row key={entry.title}>
                    <Day day={entry.date} className="font-bold" />
                    {entry.estimated && ' (fecha estimada)'}: <Inside href={`/seguimiento/${entry.process}`}>{entry.title}</Inside>
                    <br />
                    <StatusMark status={entry.status} />
                  </Row>
                ))}
              </ul>
            </Section>
          )}
        </div>
      </Columns>
      <Subscribe edition={issue.edition} />
    </>
  );
}
