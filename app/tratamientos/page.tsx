import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Report } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { Filters } from '@/components/filters';
import { NotAdvice, StoryList } from '@/components/story';
import { Bullets, Columns, Day, Heading, Inside, Outside, Pager, Section, Small, Sources } from '@/components/ui';
import { CHECKED_ON, MEANINGS, REGISTER, REGISTER_COPY } from '@/content/treatments';
import { THEMES } from '@/content/research-vocabulary';
import { dayOf } from '@/lib/dates';
import { get } from '@/lib/db';
import { choicesOf, chosenFrom, given, listOf, lone, withFilters, type Question } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';
import { pageOf, type Search } from '@/lib/requests';
import { themeAddress } from '@/lib/research';
import { treatmentKeys, TREATMENTS } from '@/lib/site';
import { findStories } from '@/lib/stories';
import { plural } from '@/lib/text';

const RESEARCHED = ['medicacion', 'psicoterapia', 'otros-tratamientos'] as const;
const KIND_QUESTION: Question = {
  name: 'tipo',
  title: 'Tipo de decisión',
  none: 'Todas las decisiones',
  groups: [{ options: choicesOf(TREATMENTS) }],
};
const filtersFrom = ({ tipo }: Awaited<Search>) => given({ tipo: chosenFrom(tipo, treatmentKeys) });
const addressOf = (filters: ReturnType<typeof filtersFrom>, page = 1) => withFilters('/tratamientos', filters, page);
const wantedOf = ({ tipo }: ReturnType<typeof filtersFrom>) => (tipo ? listOf(tipo) : true);

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const search = await searchParams;
  const filters = filtersFrom(search);
  const kind = lone(filters.tipo);
  if (filters.tipo && !kind) return pageMetadata('/tratamientos', { index: false });
  const page = pageOf(search.pagina);
  const title = kind ? `Tratamientos de salud mental: ${TREATMENTS[kind].toLowerCase()}` : PAGES['/tratamientos'].title;
  return pageMetadata('/tratamientos', {
    canonical: addressOf(filters, page),
    title: page > 1 ? `${title}, página ${page}` : title,
    index: findStories({ treatment: wantedOf(filters), size: 1 }).total > 0,
  });
}

export default async function Treatments({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const filters = filtersFrom(search);
  const page = pageOf(search.pagina);
  const { stories, total, pages } = findStories({ treatment: wantedOf(filters), page });
  // Not `notFound()`: from here it sends an empty document, blank without JavaScript.
  if (page > pages) redirect(addressOf(filters, pages));
  const readAt = get<{ ok_at: string | null }>("SELECT ok_at FROM sources WHERE id = 'msp-normativa'")?.ok_at;
  return (
    <>
      <Heading path={addressOf(filters, page)} title="Tratamientos aprobados en Uruguay">
        <p>
          Decisiones oficiales sobre tratamientos de salud mental: qué se autoriza, qué tienen que cubrir los prestadores y cómo se indica.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <NotAdvice />
            <Section title="Medicamento por medicamento">
              <p>Cuáles figuran en la lista del MSP, cuáles están en el formulario y cuáles se usaban más.</p>
              <Inside href="/tratamientos/medicamentos" alone strong>
                Ver los medicamentos
              </Inside>
            </Section>
            <Section title="Qué se investigó acá">
              <p>Trabajos sobre Uruguay: qué se usa, en quiénes y qué falta estudiar.</p>
              <Bullets
                items={RESEARCHED.map((theme) => (
                  <Inside key={theme} href={themeAddress(theme)}>
                    {THEMES[theme].label}
                  </Inside>
                ))}
              />
            </Section>
          </>
        }
      >
        <Filters action="/tratamientos" filters={filters} addressOf={addressOf} questions={[KIND_QUESTION]} />
        <Small muted role="status" className="my-4">
          {plural(total, 'decisión', 'decisiones')}
          {readAt && (
            <>
              . Última lectura de la normativa del MSP: <Day day={dayOf(readAt)} />
            </>
          )}
        </Small>
        <Small muted className="mb-4 max-w-text">
          Una norma lleva el día en que se firmó. Un registro lleva el día en que el MSP publicó la respuesta que lo informa: puede ser de
          bastante antes.
        </Small>
        {stories.length ? (
          <StoryList stories={stories} />
        ) : (
          <p className="max-w-text">
            Todavía no encontramos decisiones de este tipo en las fuentes que leemos. Puede haber alguna que no vimos: si la conocés,{' '}
            <Report about="/tratamientos">avisanos</Report>.
          </p>
        )}
        <Pager page={page} pages={pages} href={(to) => addressOf(filters, to)} />
        <Section className="mt-6 md:mt-8" title="Qué quiere decir «aprobado»">
          <dl>
            {treatmentKeys.map((key) => (
              <div key={key} className="stack border-t border-hair py-3">
                <dt className="font-bold">
                  <Inside href={addressOf({ tipo: key })}>{TREATMENTS[key]}</Inside>
                </dt>
                <dd>
                  {MEANINGS[key].means}
                  <Sources sources={MEANINGS[key].sources} className="mt-2" />
                </dd>
              </div>
            ))}
          </dl>
          <Small muted className="mt-0 border-t border-hair pt-3">
            Consultado el <Day day={CHECKED_ON} />. Para saber si un medicamento está registrado:{' '}
            <Outside href={REGISTER.url}>{REGISTER.name}</Outside>. Si no abre, está la{' '}
            <Outside href={REGISTER_COPY.url}>{REGISTER_COPY.name}</Outside>, del <Day day={REGISTER_COPY.day} />.
          </Small>
        </Section>
      </Columns>
      <Subscribe />
    </>
  );
}
