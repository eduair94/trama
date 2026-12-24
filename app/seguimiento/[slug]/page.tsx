import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { StoryList } from '@/components/story';
import { Timeline } from '@/components/timeline';
import { Choices, Columns, Day, Heading, HelpBox, Outside } from '@/components/ui';
import { PROCESSES } from '@/content/processes';
import { today } from '@/lib/dates';
import { findStories } from '@/lib/stories';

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
    ? { title: process.title, description: process.summary, alternates: { canonical: `/seguimiento/${process.slug}` } }
    : { title: 'No encontramos ese proceso' };
}

export default async function ProcessPage({ params, searchParams }: Props) {
  const process = await find(params);
  if (!process) notFound();
  const path = `/seguimiento/${process.slug}`;
  const forPros = (await searchParams).para === 'profesionales';
  const { stories } = findStories({ process: process.slug, size: 8 });
  return (
    <>
      <Heading title={process.title} tone="blue">
        <p>{process.summary}</p>
      </Heading>
      <Columns
        aside={
          <div className="space-y-8">
            <section>
              <h2 className="mb-3 text-h2">De qué se trata</h2>
              <Choices
                label="Nivel de detalle"
                options={[
                  { href: path, label: 'En claro', current: !forPros },
                  { href: `${path}?para=profesionales`, label: 'Para profesionales', current: forPros },
                ]}
              />
              <div className="prose mt-4">
                {(forPros ? process.pro : process.plain).map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </section>
            {process.positions.length > 0 && (
              <section>
                <h2 className="mb-3 text-h2">Qué dice cada parte</h2>
                <ul className="space-y-3">
                  {process.positions.map((position) => (
                    <li key={position.who} className="border-t border-hair pt-3">
                      <strong className="font-sans">{position.who}.</strong> {position.says}{' '}
                      <Outside href={position.source.url}>{position.source.name}</Outside>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {process.unknowns.length > 0 && (
              <section>
                <h2 className="mb-2 text-h2">Lo que no se sabe</h2>
                <ul className="list-[square] space-y-1.5 pl-5">
                  {process.unknowns.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </section>
            )}
            {process.sensitive && <HelpBox />}
          </div>
        }
      >
        <section>
          <h2 className="text-h2">Qué se comprometió y para cuándo</h2>
          <Timeline process={process} day={today()} />
          <p className="border-t border-hair pt-4 font-sans text-small text-muted">
            Revisado contra las fuentes el <Day day={process.checkedOn} long />. Un plazo figura vencido cuando pasó la fecha y no
            encontramos un documento público que pruebe que se cumplió.{' '}
            <Link href={`/contacto?sobre=${encodeURIComponent(path)}`} className="link">
              ¿Tenés un dato que falta?
            </Link>
          </p>
        </section>
        {stories.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-3 text-h2">Noticias de este proceso</h2>
            <StoryList stories={stories} level={3} />
          </section>
        )}
      </Columns>
    </>
  );
}
