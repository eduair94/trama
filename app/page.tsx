import Link from 'next/link';
import { Bars } from '@/components/bars';
import { Subscribe } from '@/components/chrome';
import { StoryList } from '@/components/story';
import { Wall } from '@/components/symbols';
import { Columns, Day, Page, Phone, StatusMark } from '@/components/ui';
import { NATIONAL_LINE } from '@/content/help';
import { PROCESSES } from '@/content/processes';
import { SUICIDE_DEATHS } from '@/content/series';
import { addDays, today } from '@/lib/dates';
import { deadlines, processStatus } from '@/lib/processes';
import { SITE } from '@/lib/site';
import { findStories, leadStory } from '@/lib/stories';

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
      <Page className="border-hair py-2.5 max-md:border-t">
        <p className="font-sans text-small">{SITE.description}</p>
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
              <p className="font-sans text-small">
                <Day day={lead.happened_on} long />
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
        <div className="relative order-first min-h-28 md:order-none md:col-span-5">
          <Wall className="absolute inset-0 block size-full" />
        </div>
        <section className="bg-red py-6 pr-5 pl-5 text-cream md:col-span-5 md:bleed-left">
          <h2 className="text-h2">Próximos plazos</h2>
          <ul className="mt-3">
            {next.map(({ process, milestone }) => (
              <li
                key={`${process.slug}-${milestone.title}`}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3.5 border-t border-cream/40 py-2.5"
              >
                <Day day={milestone.date} className="font-sans font-bold" />
                <span>
                  <Link href={`/seguimiento/${process.slug}`} className="link-plain">
                    {milestone.title}
                  </Link>
                  {milestone.estimated && '. Fecha estimada'}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="order-first bg-yellow px-5 py-6 text-night md:order-none md:col-span-3">
          <h2 className="text-h2">Si necesitás hablar ahora</h2>
          <Phone number={NATIONAL_LINE.number} className="mt-2 text-h1" />
          <p className="font-sans text-small">
            Desde el celular, <Phone inline number={NATIONAL_LINE.mobile} />. {NATIONAL_LINE.terms}
          </p>
          <p className="mt-2 font-sans text-small max-md:hidden">
            <Link href="/ayuda" className="link-plain">
              Más formas de pedir ayuda
            </Link>
          </p>
        </section>
        <section className="bg-black px-5 py-6 text-cream md:col-span-4">
          <h2 className="text-h2">
            {last.deaths < before.deaths ? 'Las muertes por suicidio bajaron' : 'Las muertes por suicidio no bajaron'} en {last.year}
          </h2>
          <Bars rows={series} className="my-3.5" />
          <p className="font-sans text-small">
            Fueron {last.deaths}, {Math.abs(before.deaths - last.deaths)} {last.deaths < before.deaths ? 'menos' : 'más'} que en{' '}
            {before.year}.{' '}
            <Link href="/datos" className="link-plain">
              Cómo leer este dato
            </Link>
          </p>
        </section>
      </div>
      <Columns
        aside={
          <section aria-labelledby="en-seguimiento">
            <h2 id="en-seguimiento" className="mb-3.5 text-h2">
              En seguimiento
            </h2>
            <ul>
              {PROCESSES.map((process) => (
                <li key={process.slug} className="border-t border-hair py-3.5">
                  <h3 className="text-h3">
                    <Link href={`/seguimiento/${process.slug}`} className="hover:underline">
                      {process.title}
                    </Link>
                  </h3>
                  <p className="my-1">{process.summary}</p>
                  <StatusMark status={processStatus(process, day)} />
                </li>
              ))}
            </ul>
          </section>
        }
      >
        <section aria-labelledby="lo-ultimo">
          <h2 id="lo-ultimo" className="mb-3.5 text-h2">
            Lo último
          </h2>
          {latest.length ? (
            <StoryList stories={latest} level={3} />
          ) : (
            <p>Todavía no hay notas publicadas. Las fuentes se leen cada media hora.</p>
          )}
          <p className="mt-4 border-t border-hair pt-4">
            <Link href="/noticias" className="inline-flex min-h-11 items-center font-sans font-bold link">
              Ver todas las noticias
            </Link>
          </p>
        </section>
      </Columns>
      <Subscribe />
    </>
  );
}
