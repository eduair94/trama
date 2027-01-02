import type { Metadata } from 'next';
import { Report } from '@/components/blocks';
import { Subscribe } from '@/components/chrome';
import { Filters } from '@/components/filters';
import { MedicineLink, tellingMedicines } from '@/components/medicine';
import { NotAdvice } from '@/components/story';
import { Box, Card, Columns, Day, Footnote, Heading, Inside, Small, Sources } from '@/components/ui';
import { CHECKED_ON, LOCAL_WORKS, NOVELTIES, SINCE } from '@/content/novelties';
import { MEANINGS } from '@/content/treatments';
import { choicesOf } from '@/lib/filters';
import { medlineOf } from '@/lib/medicine-pages';
import { pageMetadata } from '@/lib/metadata';
import { addressOf, filtersFrom, findNovelties, inUruguay, NOVELTIES_PATH, NOVELTY_KINDS, WHERE, type Novelty } from '@/lib/novelties';
import type { Search } from '@/lib/requests';
import { workPath, worksWith } from '@/lib/research';
import { plural } from '@/lib/text';

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  return pageMetadata(NOVELTIES_PATH, { index: !Object.keys(filtersFrom(await searchParams)).length });
}

const Sheet = ({ novelty }: { novelty: Novelty }) => {
  const here = inUruguay(novelty);
  const { tell } = tellingMedicines([novelty.what, novelty.care ?? '', here ?? '']);
  const page = novelty.medline ?? (novelty.medicine && medlineOf(novelty.medicine));
  return (
    <Card id={novelty.slug}>
      <Small muted>
        {NOVELTY_KINDS[novelty.kind]}. {WHERE[novelty.where]}. <Day day={novelty.date} />
      </Small>
      <h2 className="text-h3">{novelty.title}</h2>
      <p>{tell(novelty.what)}</p>
      {novelty.care && (
        <p>
          <strong>A tener en cuenta.</strong> {tell(novelty.care)}
        </p>
      )}
      {here && (
        <p>
          <strong>En Uruguay.</strong> {tell(here)}
        </p>
      )}
      <Sources sources={novelty.sources} />
      {page && (
        <p className="mt-auto pt-1">
          <MedicineLink slug={novelty.medicine!} page={page} alone>
            Leer en MedlinePlus: {page.title}
          </MedicineLink>
        </p>
      )}
    </Card>
  );
};

/** How many are shown to whoever chose something that has none. */
const LAST = 4;

export default async function Novelties({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const found = findNovelties(filters);
  return (
    <>
      <Heading
        title="Tratamientos nuevos en salud mental"
        trail={{ section: '/profesionales', label: 'Para profesionales', path: NOVELTIES_PATH }}
      >
        <p>
          Medicamentos, equipos, apps con receta y normas, desde <Day day={SINCE} long />. Cada ficha dice qué se decidió, sus límites y
          cómo está en Uruguay.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <NotAdvice />
            <Box title="Quién aprueba">
              <p>
                La FDA autoriza medicamentos y equipos en Estados Unidos. La EMA evalúa medicamentos para la Unión Europea. En Uruguay lo
                hace el MSP.
              </p>
              <p>Lo que se aprueba afuera no se puede vender acá hasta que el MSP lo registre.</p>
              <Sources sources={MEANINGS.autorizacion.sources} />
              <Inside href="/tratamientos/medicamentos" alone strong>
                Qué medicamentos hay en Uruguay
              </Inside>
            </Box>
            <Box title="Lo que se estudia en Uruguay">
              <p>
                En ClinicalTrials.gov no encontramos ningún ensayo de un psicofármaco nuevo con un centro en Uruguay. Estos trabajos miran
                otras formas de tratar:
              </p>
              <ul className="space-y-3">
                {worksWith(LOCAL_WORKS.map(({ id }) => id)).map((work) => (
                  <li key={work.id}>
                    {LOCAL_WORKS.find(({ id }) => id === work.id)!.did} <Inside href={workPath(work)}>{work.title}</Inside>, {work.year}
                  </li>
                ))}
              </ul>
            </Box>
          </>
        }
      >
        <Filters
          action={NOVELTIES_PATH}
          filters={filters}
          addressOf={addressOf}
          questions={[
            { name: 'tipo', title: 'Tipo', none: 'Todo', groups: [{ options: choicesOf(NOVELTY_KINDS) }] },
            { name: 'donde', title: 'Dónde', none: 'Todos los lugares', groups: [{ options: choicesOf(WHERE) }] },
          ]}
        />
        <Small muted role="status" className="my-4">
          {plural(found.length, 'novedad', 'novedades')} de {NOVELTIES.length}. Última revisión: <Day day={CHECKED_ON} />
        </Small>
        {!found.length && (
          <p className="mb-4">
            Ninguna con esos filtros. Estas son las últimas de <Inside href={NOVELTIES_PATH}>la lista completa</Inside>:
          </p>
        )}
        <ul className="space-y-4">
          {(found.length ? found : findNovelties({}).slice(0, LAST)).map((novelty) => (
            <Sheet key={novelty.slug} novelty={novelty} />
          ))}
        </ul>
        <Footnote>
          Elegimos lo que puede cambiar un tratamiento: no es una lista de todo lo aprobado. Nadie paga por estar. Si falta algo,{' '}
          <Report about={NOVELTIES_PATH}>avisanos</Report>.
        </Footnote>
      </Columns>
      <Subscribe edition="profesional" />
    </>
  );
}
