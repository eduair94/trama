import Link from 'next/link';
import { Bars } from '@/components/bars';
import { LineTerms } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { StoryList } from '@/components/story';
import { Wall } from '@/components/symbols';
import { Choices, Columns, Day, Inside, JsonLd, Page, Phone, Row, Section, Small, StatusMark, TitleLink } from '@/components/ui';
import { NATIONAL_LINE } from '@/content/help';
import { PROCESSES } from '@/content/processes';
import { SUICIDE_DEATHS } from '@/content/series';
import { addDays, today } from '@/lib/dates';
import { staticMetadata } from '@/lib/metadata';
import { deadlines, processStatus } from '@/lib/processes';
import { SITE } from '@/lib/site';
import { findStories, leadStory } from '@/lib/stories';
import { websiteData } from '@/lib/structured';

export const metadata = staticMetadata('/');

/** For whoever comes looking for help and not for news. */
const DOORS = [
  ['/adicciones', 'Adicciones y videojuegos'],
  ['/trastornos', 'Ansiedad, depresión y otros trastornos'],
  ['/beneficios', 'Boletos, subsidios y otros beneficios'],
  ['/beneficios/con-tu-psiquiatra', 'Empezar un trámite con tu psiquiatra'],
  ['/servicios?tipo=apoyo', 'Grupos de apoyo'],
  ['/servicios', 'Dónde atenderse'],
] as const;

export default function Home() {
  const day = today();
  const lead = leadStory(addDays(day, -5));
  const latest = findStories({ size: 9 })
    .stories.filter((story) => story.id !== lead?.id)
    .slice(0, 8);
  const next = deadlines(PROCESSES, day)
    .filter((entry) => entry.status !== 'late')
    .slice(0, 3);
  const series = SUICIDE_DEATHS.slice(-7);
  const [before, last] = series.slice(-2) as [(typeof series)[number], (typeof series)[number]];
  return (
    <>
      <JsonLd data={websiteData()} />
      <Page className="border-hair py-2.5 max-md:border-t">
        <Small>{SITE.description}</Small>
      </Page>
      <div className="flex flex-col gap-[3px] border-y-3 border-line bg-line md:grid md:grid-cols-12">
        <section className="flex flex-col justify-end gap-3.5 bg-blue py-6 pr-5 pl-5 text-cream md:col-span-7 md:min-h-68 md:pr-7 md:bleed-left">
          {lead ? (
            <>
              <h1 className="text-h1">
                <Link href={`/noticias/${lead.slug}`} className="hover:underline">
                  {lead.title}
                </Link>
              </h1>
              <p className="max-w-text text-lead">{lead.summary}</p>
              <Small>
                <Day day={lead.happened_on} long />
              </Small>
            </>
          ) : (
            <>
              <h1 className="text-h1">Qué pasa con la salud mental en Uruguay</h1>
              <p className="max-w-text text-lead">
                Noticias con sus fuentes, y seguimiento de lo que se prometió: quién, qué y para cuándo.
              </p>
            </>
          )}
        </section>
        <div className="relative order-first min-h-28 md:order-none md:col-span-5">
          <Wall className="absolute inset-0 block size-full" />
        </div>
        <Section title="Próximos plazos" className="bg-red py-6 pr-5 pl-5 text-cream md:col-span-5 md:bleed-left">
          <ul>
            {next.map(({ process, milestone }) => (
              <li
                key={`${process.slug}-${milestone.title}`}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3.5 border-t border-cream/40 py-2.5"
              >
                <Day day={milestone.date} className="font-sans font-bold" />
                <span>
                  <Inside plain href={`/seguimiento/${process.slug}`}>
                    {milestone.title}
                  </Inside>
                  {milestone.estimated && '. Fecha estimada'}
                </span>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Si necesitás hablar ahora" className="order-first bg-yellow px-5 py-6 text-night md:order-none md:col-span-3">
          <Phone number={NATIONAL_LINE.number} className="text-h1" />
          <Small>
            <LineTerms />
          </Small>
          <Small className="mt-2 max-md:hidden">
            <Inside plain href="/ayuda">
              Más formas de pedir ayuda
            </Inside>
          </Small>
        </Section>
        <Section
          title={`Las muertes por suicidio ${last.deaths < before.deaths ? 'bajaron' : 'no bajaron'} en ${last.year}`}
          className="bg-black px-5 py-6 text-cream md:col-span-4"
        >
          <Bars rows={series} className="mb-3" />
          <Small>
            Fueron {last.deaths}, {Math.abs(before.deaths - last.deaths)} {last.deaths < before.deaths ? 'menos' : 'más'} que en{' '}
            {before.year}.{' '}
            <Inside plain href="/datos">
              Cómo leer este dato
            </Inside>
          </Small>
        </Section>
      </div>
      <Page className="pt-8 md:pt-11">
        <Section id="ayuda-por-tema" title="Encontrá ayuda por tema">
          <Choices label="Encontrá ayuda por tema" options={DOORS.map(([href, label]) => ({ href, label, current: false }))} />
        </Section>
      </Page>
      <Columns
        aside={
          <Section id="en-seguimiento" title="En seguimiento">
            <ul>
              {PROCESSES.map((process) => (
                <Row key={process.slug} compact>
                  <TitleLink href={`/seguimiento/${process.slug}`} level={3}>
                    {process.title}
                  </TitleLink>
                  <p className="my-1">{process.summary}</p>
                  <StatusMark status={processStatus(process, day)} />
                </Row>
              ))}
            </ul>
          </Section>
        }
      >
        <Section id="lo-ultimo" title="Lo último">
          {latest.length ? (
            <StoryList stories={latest} level={3} />
          ) : (
            <p>Todavía no hay notas publicadas. Las fuentes se leen cada media hora.</p>
          )}
          <p className="mt-4 border-t border-hair pt-4">
            <Inside href="/noticias" alone strong>
              Ver todas las noticias
            </Inside>
          </p>
        </Section>
      </Columns>
      <Subscribe />
    </>
  );
}
