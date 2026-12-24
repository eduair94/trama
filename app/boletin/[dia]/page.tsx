import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Subscribe } from '@/components/chrome';
import { Choices, Day, Heading, HelpBox, Page, StatusMark } from '@/components/ui';
import { longDate } from '@/lib/dates';
import { EDITIONS, isEdition, issueOf } from '@/lib/newsletter';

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
  const query = issue.edition === 'general' ? '' : `?edicion=${issue.edition}`;
  return {
    title: `Boletín del ${longDate(issue.day)}, ${EDITIONS[issue.edition].toLowerCase()}`,
    description: issue.subject,
    alternates: { canonical: `/boletin/${issue.day}${query}` },
  };
}

export default async function IssuePage(props: Props) {
  const issue = await find(props);
  if (!issue) notFound();
  const { sections, deadlines } = issue.content;
  return (
    <>
      <Heading title={issue.subject} tone="blue">
        <p className="font-sans text-small">
          Boletín del <Day day={issue.day} long />. {EDITIONS[issue.edition]}
        </p>
      </Heading>
      <Page className="space-y-9 py-8">
        <Choices
          label="Edición"
          options={Object.entries(EDITIONS).map(([key, label]) => ({
            href: `/boletin/${issue.day}${key === 'general' ? '' : `?edicion=${key}`}`,
            label,
            current: key === issue.edition,
          }))}
        />
        {sections.map((section) => (
          <section key={section.title} className="max-w-text">
            <h2 className="text-h2">{section.title}</h2>
            <ul>
              {section.stories.map((story) => (
                <li key={story.slug} className="mt-3 border-t border-hair pt-3">
                  <h3 className="text-h3">
                    <Link href={`/noticias/${story.slug}`} className="link">
                      {story.title}
                    </Link>
                  </h3>
                  <p className="mt-1">{story.summary}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {deadlines.length > 0 && (
          <section className="max-w-text">
            <h2 className="text-h2">Plazos que miramos</h2>
            <ul>
              {deadlines.map((entry) => (
                <li key={entry.title} className="mt-3 border-t border-hair pt-3">
                  <Day day={entry.date} className="font-sans font-bold" />
                  {entry.estimated && ' (fecha estimada)'}:{' '}
                  <Link href={`/seguimiento/${entry.process}`} className="link">
                    {entry.title}
                  </Link>
                  <br />
                  <StatusMark status={entry.status} />
                </li>
              ))}
            </ul>
          </section>
        )}
        <HelpBox className="max-w-text" />
      </Page>
      <Subscribe edition={issue.edition} />
    </>
  );
}
