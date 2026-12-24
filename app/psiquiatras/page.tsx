import type { Metadata } from 'next';
import Link from 'next/link';
import { Box, Button, Choices, Columns, Day, Field, Heading, HelpBox, input, Outside } from '@/components/ui';
import { CEILINGS, institution, INSTITUTIONS, PRICES_CHECKED_ON, type InstitutionKey } from '@/content/institutions';
import {
  addressOf,
  CARES,
  caresOf,
  DEPARTMENTS,
  departmentsOf,
  DIRECTORY,
  filtersFrom,
  findPsychiatrists,
  KINDS,
  onlyTeaches,
  PSYCHIATRISTS,
  REGISTER,
  type Care,
  type Filters,
  type Kind,
  type Psychiatrist,
} from '@/lib/psychiatrists';
import { decimal, plural } from '@/lib/text';

type Search = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const filtered = Object.keys(filtersFrom(await searchParams)).length > 0;
  return {
    title: 'Psiquiatras en Uruguay',
    description: `${PSYCHIATRISTS.length} psiquiatras con título registrado en el MSP: dónde trabajan, en qué horarios y cuánto cuesta la consulta cuando es público.`,
    alternates: { canonical: '/psiquiatras' },
    ...(filtered && { robots: { index: false } }),
  };
}

const worksAt = (person: Psychiatrist) =>
  [
    ...person.practices.map((practice) => institution(practice.institution).name),
    ...person.own.map((own) => own.clinic ?? 'Consulta particular'),
  ].join(', ');

/** Department and who they see, or what the pages leave unsaid. */
const detailOf = (person: Psychiatrist) => {
  if (onlyTeaches(person)) return 'Docencia. No sabemos dónde atiende.';
  const online = person.own.some((own) => own.online);
  const where = departmentsOf(person).join(', ') || (online ? 'En línea' : 'Lugar sin publicar');
  const sees = caresOf(person);
  const cares = sees.filter((care) => care !== 'adolescentes' || !sees.includes('ninos')).map((care) => CARES[care]);
  return `${where}. ${cares.length ? `${cares.join(' y ')}.` : ''}`;
};

/** One row of links per question; choosing one keeps the others. */
const Filter = <Key extends 'donde' | 'edad' | 'depto'>({
  title,
  name,
  filters,
  options,
}: {
  title: string;
  name: Key;
  filters: Filters;
  options: [string, string][];
}) => (
  <div>
    <h3 className="mb-2 text-h3">{title}</h3>
    <Choices
      label={title}
      options={[['', 'Todo'], ...options].map(([value = '', label = '']) => ({
        href: addressOf({ ...filters, [name]: value }),
        label,
        current: (filters[name] ?? '') === value,
      }))}
    />
  </div>
);

export default async function Psychiatrists({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const people = findPsychiatrists(filters);
  const teachers = PSYCHIATRISTS.filter(onlyTeaches).length;
  const priced = (Object.keys(INSTITUTIONS) as InstitutionKey[]).map(institution).filter((place) => place.ceiling);
  return (
    <>
      <Heading title="Psiquiatras en Uruguay">
        <p>
          Dónde atienden {PSYCHIATRISTS.length - teachers} psiquiatras, y otros {teachers} de quienes sólo sabemos que enseñan en la
          universidad. Sale de lo que publican las instituciones o cada profesional. Todas las personas de la lista tienen su título
          registrado en el Ministerio de Salud Pública.
        </p>
        <p className="flex flex-wrap gap-x-6 font-sans text-small">
          <a href="#costos" className="inline-flex min-h-11 items-center link">
            Cuánto cuesta la consulta
          </a>
          <a href="#que-es" className="inline-flex min-h-11 items-center link">
            Quiénes faltan en la lista
          </a>
        </p>
      </Heading>
      <Columns
        aside={
          <div className="space-y-8">
            <HelpBox />
            <div id="costos" className="scroll-mt-4">
              <Box title="Cuánto cuesta">
                <h3 className="font-sans font-bold">Mutualistas</h3>
                <p>Lo máximo que pueden cobrar por una consulta con especialista en el consultorio, sin IVA ni timbres:</p>
                <dl className="font-sans text-small">
                  {priced.map((place) => (
                    <div key={place.name} className="flex justify-between gap-4 border-t border-hair py-2">
                      <dt>{place.name}</dt>
                      <dd className="font-bold whitespace-nowrap">$ {decimal(place.ceiling!)}</dd>
                    </div>
                  ))}
                </dl>
                <p className="font-sans text-small">
                  <Outside href={CEILINGS.url}>{CEILINGS.name}</Outside>, leído el <Day day={PRICES_CHECKED_ON} long />. La planilla no
                  nombra a la psiquiatría: usamos «otras especialidades». También tiene filas de «consulta salud mental», de hasta unos $
                  532, que entendemos que son para psicoterapia. Preguntá cuál te corresponde. Con FONASA o un convenio podés pagar menos.
                </p>
                <h3 className="font-sans font-bold">ASSE</h3>
                <p>
                  No se pagan órdenes ni tickets. <Outside href="https://www.gub.uy/tramites/afiliacion-asse">ASSE, afiliación</Outside>
                </p>
                <h3 className="font-sans font-bold">Particulares y seguros</h3>
                <p>Ninguna de las páginas que leímos publica el precio de la consulta. Preguntalo antes de agendar.</p>
              </Box>
            </div>
            <div id="que-es" className="scroll-mt-4">
              <Box title="Qué es esta lista" tone="wash">
                <p>No es una recomendación. Está en orden alfabético y nadie paga por figurar.</p>
                <p>
                  No están todos. Faltan ASSE y varias mutualistas, que no publican sus médicos o no nos dejan leerlos. Que alguien no
                  figure no dice nada sobre su habilitación.
                </p>
                <p>
                  Leemos la mayoría de las páginas cada semana. Cada ficha dice qué día leímos cada una. El{' '}
                  <Outside href={REGISTER.url}>registro del MSP</Outside> tiene datos al <Day day={DIRECTORY.registerOn} long />.
                </p>
                <p>
                  <Link href="/contacto?sobre=/psiquiatras" className="inline-flex min-h-11 items-center link">
                    Pedir que te agreguemos o te quitemos
                  </Link>
                </p>
              </Box>
            </div>
          </div>
        }
      >
        <section aria-labelledby="buscar" className="space-y-5">
          <h2 id="buscar" className="text-h2">
            Buscar
          </h2>
          <form action="/psiquiatras" className="flex flex-wrap items-end gap-3">
            <div className="min-w-0 grow">
              <Field label="Nombre o apellido">
                {(ids) => <input {...ids} type="search" name="q" defaultValue={filters.q} maxLength={80} className={input} />}
              </Field>
            </div>
            {(['donde', 'edad', 'depto'] as const).map(
              (name) => filters[name] && <input key={name} type="hidden" name={name} value={filters[name]} />,
            )}
            <Button strong className="min-h-12">
              Buscar
            </Button>
          </form>
          <Filter title="Dónde trabaja" name="donde" filters={filters} options={Object.entries(KINDS) as [Kind, string][]} />
          <Filter title="A quién atiende" name="edad" filters={filters} options={Object.entries(CARES) as [Care, string][]} />
          <Filter title="Departamento" name="depto" filters={filters} options={DEPARTMENTS.map((name) => [name, name])} />
        </section>
        <section aria-labelledby="lista" className="mt-9">
          <h2 id="lista" className="text-h2">
            {people.length ? plural(people.length, 'psiquiatra', 'psiquiatras') : 'Nadie con esos filtros'}
          </h2>
          {people.length ? (
            <ul className="mt-3">
              {people.map((person) => (
                <li key={person.slug} className="border-t border-hair py-3">
                  <h3 className="text-h3">
                    <Link href={`/psiquiatras/${person.slug}`} className="inline-flex min-h-11 items-center link">
                      {person.name}
                    </Link>
                  </h3>
                  <p>{worksAt(person)}</p>
                  <p className="font-sans text-small text-muted">{detailOf(person)}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3">
              Probá con menos filtros o{' '}
              <Link href="/psiquiatras" className="link">
                mirá la lista completa
              </Link>
              .
            </p>
          )}
        </section>
      </Columns>
    </>
  );
}
