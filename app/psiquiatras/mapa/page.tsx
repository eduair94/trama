import { Bars } from '@/components/bars';
import { HelpBox, Report } from '@/components/blocks';
import { DepartmentMap } from '@/components/department-map';
import { Table } from '@/components/table';
import { Box, Bullets, Columns, Day, Details, Heading, Inside, Outside, Section, Small, Sources } from '@/components/ui';
import { ABROAD, CHECKED_ON, COUNTED, SURVEY } from '@/content/coverage';
import { CENSUS } from '@/content/departments';
import { BY_DEPARTMENT, BY_REGION, COUNTRY_RATE } from '@/lib/coverage';
import { staticMetadata } from '@/lib/metadata';
import { addressOf, departmentsOf, DIRECTORY, hasWork, onlyTeaches, PSYCHIATRISTS } from '@/lib/psychiatrists';
import type { Search } from '@/lib/requests';
import { decimal, thousands } from '@/lib/text';

export const metadata = staticMetadata('/psiquiatras/mapa');

const NO_DATA = { show: 'Sin datos', value: null };
const one = (value: number) => decimal(value, 1);
const rates = BY_REGION.map((region) => region.rate).sort((a, b) => b - a);
const [capital, lowest] = [rates[0]!, rates.at(-1)!];
const SILENT = BY_DEPARTMENT.filter((department) => !department.people);
const ATTENDING = PSYCHIATRISTS.filter((person) => hasWork(person) && !onlyTeaches(person));
/** The page that names them does not say in which department they attend. */
const NOWHERE = ATTENDING.filter((person) => !departmentsOf(person).length).length;
const READ_ON = Object.values(DIRECTORY.readOn).reduce((last, day) => (day > last ? day : last), '');

export default async function PsychiatristsMap({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  return (
    <>
      <Heading title="¿Alcanzan los psiquiatras en Uruguay?" tone="black">
        <p>
          En {SURVEY.year} trabajaban en Uruguay {Math.round(COUNTRY_RATE)} psiquiatras cada 100.000 habitantes: más que el promedio de las
          Américas y la mitad que en la mayoría de los países que releva la oficina europea de estadística. Lo muy desigual es el reparto:{' '}
          {Math.round(capital)} en Montevideo y {Math.round(lowest)} en la región con menos. Si eso alcanza para atender a tiempo no se
          puede saber: no encontramos publicado cuántas horas atienden en total ni cuánto se espera.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <Box title="Lo que te corresponde" tone="wash">
              <p>
                El comité de recepción en salud mental de tu prestador te tiene que recibir en 15 días como máximo. Si te derivan a un
                especialista, la fecha no puede pasar de 30 días.
              </p>
              <p>
                El segundo plazo habla de especialidades médicas en general: entendemos que incluye a la psiquiatría. Los dos valen en todo
                el país y se pueden reclamar.
              </p>
              <p>
                <Inside href="/ayuda" alone>
                  Cómo pedirlo y cómo reclamar
                </Inside>
              </p>
            </Box>
            <Box title="Buscar psiquiatra">
              <p>
                <Inside href="/psiquiatras" alone>
                  Ver las {PSYCHIATRISTS.length} personas del registro
                </Inside>
              </p>
            </Box>
            <HelpBox />
          </>
        }
      >
        <Section id="mapa" title="Dónde encontramos quién atiende">
          <p className="mb-5 max-w-text">
            Este mapa muestra lo que se publica, no todo lo que hay. Sale de las páginas de {Object.keys(DIRECTORY.readOn).length}{' '}
            instituciones y de consultorios particulares, donde encontramos a {ATTENDING.length} psiquiatras que atienden. ASSE no publica
            los suyos, y varias mutualistas del interior tampoco.
          </p>
          <DepartmentMap departments={BY_DEPARTMENT} />
          {SILENT.length > 0 && (
            <p className="mt-5 max-w-text">
              En {SILENT.length} departamentos no encontramos ninguna página que diga quién atiende:{' '}
              {SILENT.map((department) => department.name).join(', ')}. No quiere decir que no haya psiquiatras, sino que no encontramos
              dónde lo dicen.
            </p>
          )}
          <Details className="mt-5" open={'orden-tabla-departamentos' in search} summary="Ver la tabla por departamento">
            <Table
              caption="Psiquiatras que encontramos atendiendo"
              sortable="tabla-departamentos"
              columns={[{ label: 'Lugar', text: true }, { label: 'Personas' }, { label: 'Cada 100.000' }, { label: 'Páginas' }]}
              rows={BY_DEPARTMENT.map(({ name, people, rate, publishers }) =>
                people
                  ? [
                      {
                        show: (
                          <Inside href={addressOf({ depto: name })} alone>
                            {name}
                          </Inside>
                        ),
                        value: name,
                      },
                      people,
                      { show: one(rate), value: rate },
                      publishers,
                    ]
                  : [name, NO_DATA, NO_DATA, NO_DATA],
              )}
            />
          </Details>
          <Small muted className="mt-3">
            Leído hasta el <Day day={READ_ON} long />. Quien trabaja en dos departamentos cuenta en los dos. «Páginas» es cuántas
            instituciones o consultorios publican a alguien ahí: con una sola, la cifra dice poco.
          </Small>
        </Section>
        <Section id="reparto" title="Cómo se reparten">
          <p className="max-w-text">
            El conteo más completo que encontramos es de {SURVEY.year} y lo hizo la Sociedad de Psiquiatría, cruzando registros, páginas de
            los prestadores y respuestas de colegas. Cuenta dónde trabajan, aunque vivan en otro lado.
          </p>
          <p className="mt-5 font-sans font-bold">Psiquiatras que trabajan en cada región, cada 100.000 habitantes</p>
          <Bars
            wide
            format={one}
            rows={BY_REGION.map((region) => ({ label: region.name, value: region.rate, strong: region.name === 'Montevideo' }))}
            className="mt-3"
          />
          <Details className="mt-5" summary="Ver personas y departamentos de cada región">
            <Table
              caption={`Psiquiatras que trabajan en cada región, ${SURVEY.year}`}
              columns={[{ label: 'Región', text: true }, { label: 'Personas' }, { label: 'Cada 100.000' }]}
              rows={BY_REGION.map((region) => [
                {
                  show: (
                    <>
                      {region.name}
                      {region.departments.length > 1 && <span className="block font-normal">{region.departments.join(', ')}</span>}
                    </>
                  ),
                  value: region.name,
                },
                region.working,
                { show: one(region.rate), value: region.rate },
              ])}
            />
          </Details>
          <p className="mt-4 max-w-text">
            No se pueden sumar: al menos {COUNTED.several} trabajan en más de un departamento, y algunos en cinco. También había unas{' '}
            {COUNTED.inTraining} personas en formación que ya cumplían esa función.
          </p>
          <Sources sources={[SURVEY, CENSUS]} className="mt-3" />
        </Section>
        <Section id="otros-paises" title="Comparado con otros países">
          <p className="max-w-text">
            Con {COUNTED.active} psiquiatras en actividad, Uruguay tenía {one(COUNTRY_RATE)} cada 100.000 habitantes. Es más que el promedio
            de las Américas, parecido al de Europa que calcula la OMS y la mitad de lo que tiene la mayoría de los países que releva
            Eurostat.
          </p>
          <Bars
            wide
            format={(value) => (Number.isInteger(value) ? `cerca de ${value}` : one(value))}
            rows={[...ABROAD, { label: `Uruguay, ${SURVEY.year}`, value: COUNTRY_RATE, strong: true }].sort((a, b) => b.value - a.value)}
            className="mt-5"
          />
          <p className="mt-4 max-w-text">
            Sirve para tener una idea y no más que eso: cada fuente cuenta a su manera y son de años distintos. No encontramos un número
            oficial de psiquiatras que Uruguay debería tener.
          </p>
          <Sources sources={[SURVEY]} className="mt-3" />
        </Section>
        <Section id="falta" title="Lo que falta para saber si alcanza">
          <Bullets
            items={[
              'Cuántas horas por semana atiende cada psiquiatra sumando todos sus trabajos: algunas instituciones publican horarios y otras no. Dos personas con pocas horas no son lo mismo que dos con jornada completa.',
              'Cuánto se espera para una consulta de psiquiatría en cada prestador y en cada departamento. El plazo es obligatorio; no encontramos publicado si se cumple.',
              'Cuántos psiquiatras tiene ASSE en cada departamento.',
              'Cuántas personas necesitan atención y no la consiguen.',
            ]}
          />
        </Section>
        <Section id="cuentas" title="Cómo hicimos las cuentas">
          <Bullets
            items={[
              `El registro del MSP dice quién tiene el título, no quién trabaja. En ${SURVEY.year} había ${COUNTED.registered} personas registradas y ${COUNTED.active} en actividad. Hoy el registro tiene ${thousands(DIRECTORY.registered)}.`,
              <>
                Todas las tasas usan la población del <Outside href={CENSUS.url}>Censo 2023</Outside>. La editorial de la Sociedad de
                Psiquiatría publica otras, calculadas sobre las personas de 15 años o más que viven en cada región; usamos sus cantidades de
                personas y no sus tasas.
              </>,
              `En el mapa contamos a quien figura atendiendo. Quien sólo da clase en la universidad no cuenta, y tampoco ${NOWHERE} personas de páginas que no dicen en qué departamento atienden.`,
              <>
                Leímos las fuentes el <Day day={CHECKED_ON} long />. <Report about="/psiquiatras/mapa">Avisar un error</Report>
              </>,
            ]}
          />
        </Section>
      </Columns>
    </>
  );
}
