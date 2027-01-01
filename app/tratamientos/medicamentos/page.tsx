import type { Metadata } from 'next';
import { Bars } from '@/components/bars';
import { Report } from '@/components/blocks';
import { Filters } from '@/components/filters';
import { NotAdvice } from '@/components/story';
import { Table, type Cell } from '@/components/table';
import { Box, Bullets, Columns, Day, Footnote, Heading, Inside, Outside, Section, Small, Sources } from '@/components/ui';
import { CHECKED_ON, FORMULARY, LIST, LOCAL_USE, MEDICINES, NO_COUNT, TWO_COUNTS, USE } from '@/content/medicines';
import { MEANINGS } from '@/content/treatments';
import { choicesOf } from '@/lib/filters';
import {
  addressOf,
  filtersFrom,
  findMedicines,
  groupKeys,
  GROUPS,
  LEVELS,
  medicineBySlug,
  MEDICINES_PATH,
  mostUsed,
  SITUATIONS,
  type Medicine,
} from '@/lib/medicines';
import { pageMetadata } from '@/lib/metadata';
import { newsOf, noveltyPath } from '@/lib/novelties';
import type { Search } from '@/lib/requests';
import { workPath, worksWith } from '@/lib/research';
import { plural } from '@/lib/text';

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  return pageMetadata(MEDICINES_PATH, { index: !Object.keys(filtersFrom(await searchParams)).length });
}

const COLUMNS = [
  { label: 'Medicamento', text: true },
  { label: 'Registros en la lista' },
  { label: 'Formulario', text: true },
  { label: 'Dosis declaradas en 2018' },
];
const inSpanish = (value: number) => value.toLocaleString('es-UY');

/** Its name and what its columns do not say. */
function Named({ medicine: { slug, name, note } }: { medicine: Medicine }) {
  const [news] = newsOf(slug);
  return (
    <>
      {name}
      {note && (
        <span className="block text-small font-normal">
          {note.text} <Outside href={note.source.url}>{note.source.name}</Outside>
        </span>
      )}
      {news && (
        <span className="block text-small font-normal">
          Novedad: <Inside href={noveltyPath(news)}>{news.title}</Inside>
        </span>
      )}
    </>
  );
}
const rowOf = (medicine: Medicine): Cell[] => [
  { show: <Named medicine={medicine} />, value: medicine.name },
  medicine.registers || { show: medicine.unlaunched ? 'Aprobado, pero no figura' : 'No figura', value: 0 },
  {
    show: medicine.formulary ? LEVELS[medicine.formulary] : 'No lo encontramos',
    value: medicine.formulary ? LEVELS[medicine.formulary] : null,
  },
  { show: medicine.used === undefined ? 'Sin dato' : inSpanish(medicine.used), value: medicine.used ?? null },
];

const HowToRead = () => (
  <Box title="Cómo leer la tabla">
    <dl className="space-y-3">
      <div>
        <dt className="font-bold">Registros en la lista</dt>
        <dd>
          Cuántos tiene en la lista que el MSP entregó el <Day day={LIST.day} long />. Cada concentración lleva el suyo: no cuenta marcas ni
          dice cuánto se usa.
        </dd>
      </div>
      <div>
        <dt className="font-bold">No figura</dt>
        <dd>No está en esa lista. Eso no prueba que no esté registrado: le falta la lisdexanfetamina, que ya estaba aprobada.</dd>
      </div>
      <div>
        <dt className="font-bold">Formulario</dt>
        <dd>La lista que los prestadores tienen que cubrir. Dice quién puede indicar cada medicamento fuera de una internación.</dd>
      </div>
      <div>
        <dt className="font-bold">Dosis declaradas en 2018</dt>
        <dd>Dosis diarias por cada 1.000 habitantes. Sólo se conoce para 17 medicamentos.</dd>
      </div>
    </dl>
    <Sources sources={[LIST, ...FORMULARY, ...MEANINGS.cobertura.sources, USE]} />
  </Box>
);

const BENZODIAZEPINES = new Set(['flunitrazepam', 'alprazolam', 'diazepam', 'clonazepam', 'lorazepam', 'bromazepam', 'midazolam']);
/** The report says that these add up to 90% of the doses. */
const NINE_IN_TEN = 17;

function Use() {
  const used = mostUsed().slice(0, NINE_IN_TEN);
  const studies = worksWith(LOCAL_USE.map(({ id }) => id));
  return (
    <Section id="uso" title="Cuáles declararon más las farmacias" className="mt-6 md:mt-8">
      <p className="max-w-text">
        Estos {NINE_IN_TEN} medicamentos sumaron el 90% de las dosis que las farmacias declararon al MSP entre enero y octubre de 2018. En
        negro, las benzodiacepinas.
      </p>
      <Bars
        wide
        rows={used.map(({ name, used: value, slug }) => ({ label: name, value: value!, strong: BENZODIAZEPINES.has(slug) }))}
        format={inSpanish}
      />
      <Small muted>Dosis diarias por cada 1.000 habitantes.</Small>
      <Sources sources={[USE]} />
      <Section level={3} title="Estas cifras se quedan cortas, y el orden puede estar mal">
        <p className="max-w-text">
          Informó el 49% de las farmacias. Un estudio contó las benzodiacepinas que entregaron siete instituciones ese mismo año, con el 65%
          de la población. Encontró tres veces más, y otro orden.
        </p>
        <Table
          caption="Dosis diarias por cada 1.000 habitantes en 2018, en las dos cuentas"
          columns={[{ label: 'Medicamento', text: true }, { label: 'MSP' }, { label: 'Siete instituciones' }]}
          rows={TWO_COUNTS.map(({ slug, institutions }) => {
            const { name, used: reported } = medicineBySlug(slug)!;
            return [name, { show: inSpanish(reported!), value: reported! }, { show: inSpanish(institutions), value: institutions }];
          })}
        />
        <Bullets
          items={[
            'La cuenta del MSP es sólo de medicamentos controlados: no están el litio, la lamotrigina ni la pregabalina. También deja afuera algunos sin dosis diaria definida, como la eszopiclona.',
            'No encontramos un dato nacional más nuevo. El MSP respondió en 2026 que no lo tiene: las recetas de estos medicamentos son de papel y no hay un registro central.',
            'Que un medicamento se use más no quiere decir que sea mejor ni que sirva para vos.',
          ]}
        />
        <Sources sources={NO_COUNT} />
      </Section>
      <Section level={3} title="Qué contaron los estudios de acá">
        <ul className="max-w-text space-y-3">
          {studies.map((work) => (
            <li key={work.id} className="stack">
              <p>{LOCAL_USE.find(({ id }) => id === work.id)!.adds}</p>
              <Small>
                <Inside href={workPath(work)}>{work.title}</Inside>, {work.year}
              </Small>
            </li>
          ))}
        </ul>
      </Section>
    </Section>
  );
}

export default async function Medicines({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const found = findMedicines(filters);
  return (
    <>
      <Heading
        title="Medicamentos para la salud mental en Uruguay"
        trail={{ section: '/tratamientos', label: 'Tratamientos', path: MEDICINES_PATH }}
      >
        <p>
          {MEDICINES.length} medicamentos: cuáles figuran en la lista del MSP, cuáles están en el formulario, quién los puede indicar y qué
          se sabe de su uso.
        </p>
        <Small className="flex flex-wrap gap-3">
          <Inside href="#uso" alone>
            Cuáles se usan más
          </Inside>
          <Inside href="/profesionales/novedades" alone>
            Tratamientos nuevos
          </Inside>
        </Small>
      </Heading>
      <Columns
        aside={
          <>
            <NotAdvice />
            <HowToRead />
          </>
        }
      >
        <Filters
          action={MEDICINES_PATH}
          filters={filters}
          addressOf={addressOf}
          search={{ label: 'Nombre del medicamento', example: 'Sertralina, litio, quetiapina…' }}
          questions={[
            { name: 'grupo', title: 'Grupo', none: 'Todos los grupos', groups: [{ options: choicesOf(GROUPS) }] },
            { name: 'estado', title: 'Estado', none: 'Cualquier estado', groups: [{ options: choicesOf(SITUATIONS) }] },
          ]}
        />
        <Small muted role="status" className="my-4">
          {plural(found.length, 'medicamento', 'medicamentos')}
        </Small>
        {!found.length && (
          <p className="max-w-text">
            Ninguno con esos filtros. Buscá por el nombre de la sustancia, no por la marca. Si falta uno,{' '}
            <Report about={MEDICINES_PATH}>avisanos</Report>.
          </p>
        )}
        <div className="space-y-5">
          {groupKeys.map((group) => {
            const own = found.filter((medicine) => medicine.group === group);
            return own.length > 0 && <Table key={group} caption={GROUPS[group]} columns={COLUMNS} rows={own.map(rowOf)} sortable />;
          })}
        </div>
        <Use />
        <Footnote>
          Leímos los documentos el <Day day={CHECKED_ON} long />. En 123 filas de la lista del MSP falta la sustancia, así que puede haber
          más registros de los que contamos. El formulario es el texto de 2012 con las ordenanzas posteriores que encontramos. Si ves un
          error, <Report about={MEDICINES_PATH}>avisanos</Report>.
        </Footnote>
      </Columns>
    </>
  );
}
