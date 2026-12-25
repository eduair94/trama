import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Report } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { NotAdvice, StoryList } from '@/components/story';
import { Bullets, Choices, Columns, Day, Heading, Inside, Outside, Pager, Section, Small, Sources } from '@/components/ui';
import { CHECKED_ON, MEANINGS, REGISTER, REGISTER_COPY } from '@/content/treatments';
import { THEMES } from '@/content/research-vocabulary';
import { dayOf } from '@/lib/dates';
import { get } from '@/lib/db';
import { pageMetadata } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';
import { one, pageOf, type Search } from '@/lib/requests';
import { themeAddress } from '@/lib/research';
import { treatmentKeys, TREATMENTS, type Treatment } from '@/lib/site';
import { findStories } from '@/lib/stories';
import { plural } from '@/lib/text';

const RESEARCHED = ['medicacion', 'psicoterapia', 'otros-tratamientos'] as const;
const kindIn = (value: string | string[] | undefined) => treatmentKeys.find((key) => key === one(value));
const href = (kind?: Treatment, page = 1) => {
  const query = new URLSearchParams();
  if (kind) query.set('tipo', kind);
  if (page > 1) query.set('pagina', String(page));
  return `/tratamientos${query.size ? `?${query}` : ''}`;
};

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const search = await searchParams;
  const kind = kindIn(search.tipo);
  const page = pageOf(search.pagina);
  const title = kind ? `Tratamientos de salud mental: ${TREATMENTS[kind].toLowerCase()}` : PAGES['/tratamientos'].title;
  return pageMetadata('/tratamientos', {
    canonical: href(kind, page),
    title: page > 1 ? `${title}, página ${page}` : title,
    index: findStories({ treatment: kind ?? true, size: 1 }).total > 0,
  });
}

export default async function Treatments({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const kind = kindIn(search.tipo);
  const page = pageOf(search.pagina);
  const { stories, total, pages } = findStories({ treatment: kind ?? true, page });
  if (page > pages) notFound();
  const readAt = get<{ ok_at: string | null }>("SELECT ok_at FROM sources WHERE id = 'msp-normativa'")?.ok_at;
  return (
    <>
      <Heading title="Tratamientos aprobados en Uruguay">
        <p>
          Decisiones oficiales sobre tratamientos de salud mental: qué se autoriza, qué tienen que cubrir los prestadores y cómo se indica.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <NotAdvice />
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
            <Section title="Qué quiere decir «aprobado»">
              <dl>
                {treatmentKeys.map((key) => (
                  <div key={key} className="border-t border-hair py-3">
                    <dt className="font-bold">{TREATMENTS[key]}</dt>
                    <dd className="mt-1">
                      {MEANINGS[key].means}
                      <Sources sources={MEANINGS[key].sources} className="mt-1" />
                    </dd>
                  </div>
                ))}
              </dl>
              <Small muted className="border-t border-hair pt-3">
                Consultado el <Day day={CHECKED_ON} />. Para saber si un medicamento está registrado:{' '}
                <Outside href={REGISTER.url}>{REGISTER.name}</Outside>. Si no abre, está la{' '}
                <Outside href={REGISTER_COPY.url}>{REGISTER_COPY.name}</Outside>, del <Day day={REGISTER_COPY.day} />.
              </Small>
            </Section>
          </>
        }
      >
        <Choices
          label="Filtrar por tipo de decisión"
          options={[
            { href: href(), label: 'Todo', current: !kind },
            ...treatmentKeys.map((key) => ({ href: href(key), label: TREATMENTS[key], current: kind === key })),
          ]}
        />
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
        <Pager page={page} pages={pages} href={(to) => href(kind, to)} />
      </Columns>
      <Subscribe />
    </>
  );
}
