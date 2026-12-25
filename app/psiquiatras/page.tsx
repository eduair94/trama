import type { Metadata } from 'next';
import { HelpBox, Report } from '@/components/blocks';
import { SearchForm } from '@/components/forms';
import { Box, Choices, Columns, Day, Heading, Inside, Outside, Row, Section, Small, TitleLink } from '@/components/ui';
import { CEILINGS, institution, INSTITUTIONS, PRICES_CHECKED_ON, type InstitutionKey } from '@/content/institutions';
import { pageMetadata } from '@/lib/metadata';
import {
  addressOf,
  CARES,
  caresOf,
  DEPARTMENT_PAGES,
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
import type { Search } from '@/lib/requests';
import { decimal, plural } from '@/lib/text';

/** The department when it is the only filter: the page is then about that place. */
const onlyDepartment = (filters: Filters) => (Object.keys(filters).length === 1 ? filters.depto : undefined);

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const filters = filtersFrom(await searchParams);
  const depto = onlyDepartment(filters);
  if (!depto) return pageMetadata('/psiquiatras', { index: !Object.keys(filters).length });
  return pageMetadata('/psiquiatras', {
    canonical: addressOf(filters),
    index: DEPARTMENT_PAGES.includes(depto),
    title: `Psiquiatras en ${depto}`,
    description: `${plural(findPsychiatrists(filters).length, 'psiquiatra', 'psiquiatras')} con título registrado en el MSP que trabajan en ${depto}: lugares, horarios y cuánto cuesta la consulta cuando es público.`,
  });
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
  const depto = onlyDepartment(filters);
  const teachers = PSYCHIATRISTS.filter(onlyTeaches).length;
  const priced = (Object.keys(INSTITUTIONS) as InstitutionKey[]).map(institution).filter((place) => place.ceiling);
  return (
    <>
      <Heading title={`Psiquiatras en ${depto ?? 'Uruguay'}`}>
        <p>
          {depto
            ? `Dónde trabajan ${plural(people.length, 'psiquiatra', 'psiquiatras')} en ${depto}.`
            : `Dónde atienden ${PSYCHIATRISTS.length - teachers} psiquiatras, y otros ${teachers} de quienes sólo sabemos que enseñan en la universidad.`}{' '}
          Sale de lo que publican las instituciones o cada profesional. Todas las personas de la lista tienen su título registrado en el
          Ministerio de Salud Pública.
        </p>
        <Small className="flex flex-wrap gap-x-6">
          <Inside href="#costos" alone>
            Cuánto cuesta la consulta
          </Inside>
          <Inside href="#que-es" alone>
            Quiénes faltan en la lista
          </Inside>
        </Small>
      </Heading>
      <Columns
        aside={
          <>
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
                <Small>
                  <Outside href={CEILINGS.url}>{CEILINGS.name}</Outside>, leído el <Day day={PRICES_CHECKED_ON} long />. La planilla no
                  nombra a la psiquiatría: usamos «otras especialidades». También tiene filas de «consulta salud mental», de hasta unos $
                  532, que entendemos que son para psicoterapia. Preguntá cuál te corresponde. Con FONASA o un convenio podés pagar menos.
                </Small>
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
                  <Report about="/psiquiatras" alone>
                    Pedir que te agreguemos o te quitemos
                  </Report>
                </p>
              </Box>
            </div>
          </>
        }
      >
        <Section id="buscar" title="Buscar">
          <SearchForm
            action="/psiquiatras"
            label="Nombre o apellido"
            words={filters.q}
            keep={{ donde: filters.donde, edad: filters.edad, depto: filters.depto }}
          />
          <div className="space-y-5">
            <Filter title="Dónde trabaja" name="donde" filters={filters} options={Object.entries(KINDS) as [Kind, string][]} />
            <Filter title="A quién atiende" name="edad" filters={filters} options={Object.entries(CARES) as [Care, string][]} />
            <Filter title="Departamento" name="depto" filters={filters} options={DEPARTMENTS.map((name) => [name, name])} />
          </div>
        </Section>
        <Section id="lista" title={people.length ? plural(people.length, 'psiquiatra', 'psiquiatras') : 'Nadie con esos filtros'}>
          {people.length ? (
            <ul>
              {people.map((person) => (
                <Row key={person.slug} compact>
                  <TitleLink href={`/psiquiatras/${person.slug}`} level={3}>
                    {person.name}
                  </TitleLink>
                  <p className="mt-1">{worksAt(person)}</p>
                  <Small muted>{detailOf(person)}</Small>
                </Row>
              ))}
            </ul>
          ) : (
            <p>
              Probá con menos filtros o <Inside href="/psiquiatras">mirá la lista completa</Inside>.
            </p>
          )}
        </Section>
      </Columns>
    </>
  );
}
