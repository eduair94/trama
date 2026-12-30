import { Brain, HandCoins, HeartHandshake, Hospital, LifeBuoy, Stethoscope, Unlink, UsersRound } from 'lucide-react';
import { AskLink } from '@/components/ask-link';
import { LineTerms, Needs, type Need } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { PageTools } from '@/components/page-tools';
import { SiteSearch } from '@/components/site-search';
import { StoryList } from '@/components/story';
import {
  Band,
  Body,
  Box,
  Columns,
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
  TitleLink,
} from '@/components/ui';
import { NATIONAL_LINE } from '@/content/help';
import { PROCESSES } from '@/content/processes';
import { addDays, today } from '@/lib/dates';
import { staticMetadata } from '@/lib/metadata';
import { deadlines } from '@/lib/processes';
import { findStories, leadStory } from '@/lib/stories';
import { websiteData } from '@/lib/structured';
import { pageData } from '@/lib/trail';

export const metadata = staticMetadata('/');
const TITLE = 'Encontrá ayuda de salud mental en Uruguay';

/** What people come for, in the words they would use and in the order of how much it can wait. */
const NEEDS: readonly Need[] = [
  ['/que-hacer', LifeBuoy, 'Estoy en una crisis', 'O alguien cercano: qué hacer'],
  ['/servicios', Hospital, 'Dónde atenderse', 'Centros, clínicas y hospitales'],
  ['/psiquiatras', Stethoscope, 'Buscar psiquiatra', 'Dónde trabaja cada uno'],
  ['/trastornos', Brain, 'Ansiedad, depresión y más', 'Por dónde empezar'],
  ['/adicciones', Unlink, 'Alcohol, drogas y juego', 'Quién te puede ayudar'],
  ['/familias', HeartHandshake, 'Ayudar a un familiar', 'Cómo acompañar'],
  ['/servicios?tipo=apoyo', UsersRound, 'Grupos de apoyo', 'Gente que pasó por lo mismo'],
  ['/beneficios', HandCoins, 'Boletos y pensiones', 'Qué podés pedir'],
];

export default function Home() {
  const day = today();
  const lead = leadStory(addDays(day, -5));
  const latest = findStories({ size: 5 })
    .stories.filter((story) => story.id !== lead?.id)
    .slice(0, 4);
  const next = deadlines(PROCESSES, day)
    .filter((entry) => entry.status !== 'late')
    .slice(0, 3);
  return (
    <>
      <JsonLd data={websiteData()} />
      <JsonLd data={pageData({ path: '/', title: TITLE })} />
      <Band tone="blue">
        <Page className="grid grid-cols-1 gap-5 py-5 max-lg:pb-6 md:py-7 beside:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] beside:items-center beside:gap-x-14">
          <section className="stack">
            <h1 className="enters text-h1">{TITLE}</h1>
            <p className="enters max-w-text text-lead [--after:1]">
              Te decimos a dónde ir, a quién llamar y qué podés pedir. Es gratis y no hace falta registrarse.
            </p>
          </section>
          <Box tone="yellow" title="¿Necesitás hablar ahora?">
            <Phone strong number={NATIONAL_LINE.number} className="text-h1" />
            <Small>
              <LineTerms />
            </Small>
            <p>
              <Inside href="/ayuda" alone>
                Más teléfonos de ayuda
              </Inside>
            </p>
          </Box>
        </Page>
      </Band>
      <Body className="enters [--after:2]">
        <Section id="que-necesitas" title="¿Qué necesitás?">
          <Needs needs={NEEDS} />
        </Section>
      </Body>
      <Body>
        <Section id="buscar" title="¿No lo encontrás?">
          <SiteSearch />
          <p>
            <AskLink>Preguntale a la IA de Trama</AskLink>
          </p>
        </Section>
      </Body>
      <Columns
        aside={
          <>
            <Section id="plazos" title="Próximas fechas" className="rounded-card bg-red p-5 text-cream field">
              <p>Lo que se prometió, y para cuándo.</p>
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
              <p>
                <Inside href="/seguimiento" alone>
                  Ver todo lo prometido
                </Inside>
              </p>
            </Section>
            <Box title="¿Te cuesta leer la pantalla?">
              <p>Podés escuchar la página o agrandar la letra.</p>
              <PageTools />
            </Box>
          </>
        }
      >
        <Section id="lo-ultimo" title="Últimas noticias">
          {lead && (
            <Entries>
              <Entry>
                <TitleLink href={`/noticias/${lead.slug}`} level={3}>
                  {lead.title}
                </TitleLink>
                <p className="max-w-text">{lead.summary}</p>
                <Small muted>
                  <Day day={lead.happened_on} long />
                </Small>
              </Entry>
            </Entries>
          )}
          {latest.length ? (
            <StoryList stories={latest} level={3} brief />
          ) : (
            <p>Todavía no hay notas publicadas. Las fuentes se leen cada media hora.</p>
          )}
          <p>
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
