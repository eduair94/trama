import { Bars } from '@/components/bars';
import { LineTerms } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { StoryList } from '@/components/story';
import { SymbolTile } from '@/components/symbols';
import {
  Band,
  Box,
  Columns,
  Cover,
  Day,
  Entries,
  Entry,
  Inside,
  JsonLd,
  Page,
  Phone,
  Section,
  Small,
  StatusMark,
  TitleLink,
} from '@/components/ui';
import { NATIONAL_LINE } from '@/content/help';
import { PROCESSES } from '@/content/processes';
import { SUICIDE_DEATHS } from '@/content/series';
import { addDays, today } from '@/lib/dates';
import { staticMetadata } from '@/lib/metadata';
import { deadlines, processStatus } from '@/lib/processes';
import { findStories, leadStory } from '@/lib/stories';
import { websiteData } from '@/lib/structured';

export const metadata = staticMetadata('/');

/** For whoever comes looking for help and not for news. */
const DOORS = [
  { href: '/adicciones', name: 'Adicciones y videojuegos', symbol: 'escalera' },
  { href: '/trastornos', name: 'Ansiedad, depresión y otros trastornos', symbol: 'persona' },
  { href: '/beneficios', name: 'Boletos, subsidios y otros beneficios', symbol: 'carta' },
  { href: '/beneficios/con-tu-psiquiatra', name: 'Empezar un trámite con tu psiquiatra', symbol: 'libro' },
  { href: '/servicios?tipo=apoyo', name: 'Grupos de apoyo', symbol: 'barco' },
  { href: '/servicios', name: 'Dónde atenderse', symbol: 'casa' },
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
      <Band tone="blue">
        <Page className="grid gap-8 py-8 max-lg:pb-12 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:items-center md:gap-14 md:py-16">
          <section className="stack">
            {lead ? (
              <>
                <h1 className="text-h1">{lead.title}</h1>
                <p className="max-w-text text-lead">{lead.summary}</p>
                <Small>
                  <Day day={lead.happened_on} long />
                </Small>
                <p className="mt-5">
                  <Inside href={`/noticias/${lead.slug}`} alone className="action-cream">
                    Leer la nota
                  </Inside>
                </p>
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
          {/* Before the news on a phone, where most of the people who need it are. */}
          <Box tone="yellow" title="Si necesitás hablar ahora" className="max-md:order-first md:p-7">
            <Phone strong number={NATIONAL_LINE.number} className="text-h1" />
            <Small className="mt-4">
              <LineTerms />
            </Small>
            <p className="mt-3">
              <Inside href="/ayuda" alone>
                Más formas de pedir ayuda
              </Inside>
            </p>
          </Box>
        </Page>
      </Band>
      <Page className="pt-10 md:pt-14">
        <Section id="ayuda-por-tema" title="Encontrá ayuda por tema">
          <Entries className="sm:grid-cols-2 lg:grid-cols-3">
            {DOORS.map(({ href, name, symbol }) => (
              <Entry key={href} className="flex items-center gap-4 before:top-[calc(50%-0.5625rem)]">
                <SymbolTile name={symbol} />
                <div className="mt-0 min-w-0">
                  <Cover href={href}>{name}</Cover>
                </div>
              </Entry>
            ))}
          </Entries>
        </Section>
      </Page>
      <Columns
        aside={
          <>
            <Section id="plazos" title="Próximos plazos" className="rounded-card bg-red p-5 text-cream field">
              <ul>
                {next.map(({ process, milestone }) => (
                  <li key={`${process.slug}-${milestone.title}`} className="border-t border-hair py-3">
                    <Day day={milestone.date} className="block font-bold" />
                    <Inside href={`/seguimiento/${process.slug}`}>{milestone.title}</Inside>
                    {milestone.estimated && '. Fecha estimada'}
                  </li>
                ))}
              </ul>
            </Section>
            <Section id="en-seguimiento" title="En seguimiento">
              <Entries>
                {PROCESSES.map((process) => (
                  <Entry key={process.slug}>
                    <TitleLink href={`/seguimiento/${process.slug}`} level={3}>
                      {process.title}
                    </TitleLink>
                    <p>{process.summary}</p>
                    <StatusMark status={processStatus(process, day)} />
                  </Entry>
                ))}
              </Entries>
            </Section>
          </>
        }
      >
        <Section id="lo-ultimo" title="Lo último">
          {latest.length ? (
            <StoryList stories={latest} level={3} />
          ) : (
            <p>Todavía no hay notas publicadas. Las fuentes se leen cada media hora.</p>
          )}
          <p className="mt-5">
            <Inside href="/noticias" alone strong>
              Ver todas las noticias
            </Inside>
          </p>
        </Section>
      </Columns>
      <Band tone="black" strip>
        <Page className="grid gap-7 py-10 max-md:pb-12 md:grid-cols-2 md:items-center md:gap-14 md:py-14">
          <Section
            id="muertes"
            title={`Las muertes por suicidio ${last.deaths < before.deaths ? 'bajaron' : 'no bajaron'} en ${last.year}`}
          >
            <p>
              Fueron {last.deaths}, {Math.abs(before.deaths - last.deaths)} {last.deaths < before.deaths ? 'menos' : 'más'} que en{' '}
              {before.year}.
            </p>
            <p className="mt-4">
              <Inside href="/datos" alone>
                Cómo leer este dato
              </Inside>
            </p>
          </Section>
          <Bars rows={series} />
        </Page>
      </Band>
      <Subscribe />
    </>
  );
}
