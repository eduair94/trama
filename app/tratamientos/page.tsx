import type { Metadata } from 'next';
import Link from 'next/link';
import { Subscribe } from '@/components/chrome';
import { NotAdvice, StoryList } from '@/components/story';
import { Choices, Columns, Day, Heading, Outside, Pager, Sources } from '@/components/ui';
import { CHECKED_ON, MEANINGS, REGISTER, REGISTER_COPY } from '@/content/treatments';
import { dayOf } from '@/lib/dates';
import { get } from '@/lib/db';
import { one, pageOf, type Search } from '@/lib/requests';
import { treatmentKeys, TREATMENTS, type Treatment } from '@/lib/site';
import { findStories } from '@/lib/stories';
import { plural } from '@/lib/text';

const kindIn = (value: string | string[] | undefined) => treatmentKeys.find((key) => key === one(value));
const href = (kind?: Treatment, page = 1) => {
  const query = new URLSearchParams();
  if (kind) query.set('tipo', kind);
  if (page > 1) query.set('pagina', String(page));
  return `/tratamientos${query.size ? `?${query}` : ''}`;
};

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const kind = kindIn((await searchParams).tipo);
  return {
    title: kind ? `Tratamientos: ${TREATMENTS[kind].toLowerCase()}` : 'Tratamientos de salud mental aprobados en Uruguay',
    description:
      'Qué tratamientos de salud mental se autorizan en Uruguay, cuáles tienen que cubrir los prestadores y quién los puede indicar, con la norma oficial.',
    alternates: { canonical: href(kind) },
  };
}

export default async function Treatments({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const kind = kindIn(search.tipo);
  const page = pageOf(search.pagina);
  const { stories, total, pages } = findStories({ treatment: kind ?? true, page });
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
          <div className="space-y-7">
            <NotAdvice />
            <section>
              <h2 className="mb-2 text-h2">Qué quiere decir «aprobado»</h2>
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
              <p className="border-t border-hair pt-3 font-sans text-small text-muted">
                Consultado el <Day day={CHECKED_ON} />. Para saber si un medicamento está registrado:{' '}
                <Outside href={REGISTER.url}>{REGISTER.name}</Outside>. Si no abre, está la{' '}
                <Outside href={REGISTER_COPY.url}>{REGISTER_COPY.name}</Outside>, del <Day day={REGISTER_COPY.day} />.
              </p>
            </section>
          </div>
        }
      >
        <Choices
          label="Filtrar por tipo de decisión"
          options={[
            { href: href(), label: 'Todo', current: !kind },
            ...treatmentKeys.map((key) => ({ href: href(key), label: TREATMENTS[key], current: kind === key })),
          ]}
        />
        <p role="status" className="my-4 font-sans text-small text-muted">
          {plural(total, 'decisión', 'decisiones')}
          {readAt && (
            <>
              . Última lectura de la normativa del MSP: <Day day={dayOf(readAt)} />
            </>
          )}
        </p>
        <p className="mb-4 max-w-text font-sans text-small text-muted">
          Una norma lleva el día en que se firmó. Un registro lleva el día en que el MSP publicó la respuesta que lo informa: puede ser de
          bastante antes.
        </p>
        {stories.length ? (
          <StoryList stories={stories} />
        ) : (
          <p className="max-w-text">
            Todavía no encontramos decisiones de este tipo en las fuentes que leemos. Puede haber alguna que no vimos: si la conocés,{' '}
            <Link href="/contacto?sobre=/tratamientos" className="link">
              avisanos
            </Link>
            .
          </p>
        )}
        <Pager page={page} pages={pages} href={(to) => href(kind, to)} />
      </Columns>
      <Subscribe />
    </>
  );
}
