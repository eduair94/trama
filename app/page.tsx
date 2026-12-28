import { AskLink } from '@/components/ask-link';
import { Bars } from '@/components/bars';
import { Doors, LineTerms } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { PageTools } from '@/components/page-tools';
import { SiteSearch } from '@/components/site-search';
import { StoryList } from '@/components/story';
import {
  Band,
  Box,
  Columns,
  cx,
  Day,
  Entries,
  Entry,
  Inside,
  JsonLd,
  Page,
  Phone,
  Row,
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
import { pageData } from '@/lib/trail';

export const metadata = staticMetadata('/');
const TITLE = 'Qué pasa con la salud mental en Uruguay';

/** For whoever comes looking for help and not for news. */
const DOORS = [
  ['/trastornos', 'Ansiedad, depresión y otros trastornos', 'Por dónde empezar en cada tema, con o sin diagnóstico.'],
  ['/adicciones', 'Adicciones y videojuegos', 'Alcohol, drogas, apuestas y pantallas: quién atiende.'],
  ['/servicios', 'Dónde atenderse', 'Atención pública, clínicas, psicoterapia y rehabilitación.'],
  ['/servicios?tipo=apoyo', 'Grupos de apoyo', 'Para hablar con gente que pasó por lo mismo.'],
  ['/beneficios', 'Boletos, subsidios y otros beneficios', 'Quién los puede pedir, con qué papeles y dónde.'],
  ['/beneficios/con-tu-psiquiatra', 'Empezar un trámite con tu psiquiatra', 'Qué pedirle y qué tiene que decir el informe.'],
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
      <JsonLd data={pageData({ path: '/', title: TITLE })} />
      <Band tone="blue">
        <Page
          className={cx(
            'grid grid-cols-1 gap-7 py-8 md:py-14 beside:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] beside:items-center beside:gap-14',
            lead ? 'max-md:pb-24 md:pb-32' : 'max-lg:pb-12',
          )}
        >
          <section className="stack">
            <h1 className="enters text-h1">{TITLE}</h1>
            <p className="enters max-w-text text-lead [--after:1]">
              Dónde pedir ayuda, noticias con sus fuentes y seguimiento de lo que se prometió: quién, qué y para cuándo.
            </p>
            <PageTools />
          </section>
          <Box tone="yellow" title="Si necesitás hablar ahora" className="md:p-7">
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
      {/* The news of the day, a sheet laid over the edge of the field. */}
      {lead && (
        <Page className="enters relative -mt-16 [--after:2] md:-mt-20">
          <Entries>
            <Entry className="md:p-8 md:before:top-9.5 md:before:right-8">
              <TitleLink href={`/noticias/${lead.slug}`} big>
                {lead.title}
              </TitleLink>
              <p className="max-w-text text-lead">{lead.summary}</p>
              <Small muted>
                <Day day={lead.happened_on} long />
              </Small>
            </Entry>
          </Entries>
        </Page>
      )}
      <Page className="enters pt-10 [--after:3] md:pt-14">
        <Section id="ayuda-por-tema" title="Encontrá ayuda por tema">
          <SiteSearch />
          <p>
            <AskLink>O preguntale a la IA de Trama con tus palabras</AskLink>
          </p>
          <Doors
            doors={[
              [
                '/que-hacer',
                'Qué hacer, paso a paso',
                'Una crisis de enojo, ideas de morir, consumo, un trastorno. Elegí si te pasa a vos o a alguien cercano: cada paso dice por qué sirve.',
              ],
            ]}
          />
          <Doors doors={DOORS} className="sm:grid-cols-2 lg:grid-cols-3" />
        </Section>
      </Page>
      <Columns
        aside={
          <>
            <Section id="plazos" title="Próximos plazos" className="rounded-card bg-red p-5 text-cream field">
              <ul>
                {next.map(({ process, milestone }) => (
                  <Row key={`${process.slug}-${milestone.title}`} compact>
                    <Day day={milestone.date} className="block font-bold" />
                    <Inside href={`/seguimiento/${process.slug}`} way className="-ml-3">
                      {milestone.title}
                      {milestone.estimated && '. Fecha estimada'}
                    </Inside>
                  </Row>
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
        <Page className="grid grid-cols-1 gap-7 py-10 max-md:pb-12 md:grid-cols-2 md:items-center md:gap-14 md:py-14">
          <Section
            id="muertes"
            title={`Las muertes por suicidio ${last.deaths < before.deaths ? 'bajaron' : 'no bajaron'} en ${last.year}`}
          >
            <p>
              Fueron {last.deaths}, {Math.abs(before.deaths - last.deaths)} {last.deaths < before.deaths ? 'menos' : 'más'} que en{' '}
              {before.year}.
            </p>
            <p>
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
