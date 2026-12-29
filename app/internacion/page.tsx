import { Emergency, HelpBox, Report, StepList } from '@/components/blocks';
import { CentreCards } from '@/components/centre';
import { Filters as Narrow } from '@/components/filters';
import { Table } from '@/components/table';
import { Body, Box, Bullets, Columns, Day, Details, Heading, Inside, Outside, Row, Section, Small } from '@/components/ui';
import { ADMISSION, ASK, CHECKED_ON, OTHERS } from '@/content/inpatient';
import { choicesOf, namesOf } from '@/lib/filters';
import {
  addressOf,
  AGES,
  ANSWERS,
  criteria,
  CRITERIA,
  filtersFrom,
  findAmong,
  findCentres,
  HALFWAY,
  isOpen,
  LISTED,
  PENALTY,
  PLACES,
  PROVIDERS,
  PUBLIC,
} from '@/lib/inpatient';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import { plural } from '@/lib/text';

export const generateMetadata = async ({ searchParams }: { searchParams: Search }) =>
  pageMetadata('/internacion', { index: !Object.keys(filtersFrom(await searchParams)).length });

export default async function Inpatient({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const { found, unsure, mayTake } = findCentres(filters);
  const open = findAmong(PUBLIC, filters);
  const silent = [...unsure, ...open.unsure];
  const chosen = Object.keys(filters).length > 0;
  const agreements = LISTED.flatMap((centre) => centre.agreements.map((agreement) => ({ ...agreement, centre }))).sort(
    (a, b) => a.provider.localeCompare(b.provider, 'es') || b.year - a.year,
  );
  const providers = [...new Set(agreements.map(({ provider }) => provider))];
  return (
    <>
      <Heading path="/internacion" title="Internación psiquiátrica en Uruguay" symbol="casa">
        <p>Clínicas y hospitales: cómo son, qué opina la gente y quién interna en cada uno.</p>
        <Small className="flex flex-wrap gap-3">
          <Inside href="#convenios" alone>
            Buscar por mutualista
          </Inside>
          {open.found.length > 0 && (
            <Inside href="#publicos" alone>
              Hospitales públicos
            </Inside>
          )}
          <Inside href="#entrar" alone>
            Cómo se entra
          </Inside>
          <Inside href="/ayuda" alone>
            Necesito ayuda ahora
          </Inside>
        </Small>
      </Heading>
      <Body className="space-y-5">
        <Section
          id="lista"
          title={chosen ? plural(found.length, 'clínica', 'clínicas') : 'El top de clínicas, por información y opiniones'}
        >
          <p className="max-w-text">
            El orden sale de un puntaje de 0 a 100 con datos que cualquiera puede comprobar.{' '}
            <strong>No mide la calidad de la atención</strong>: no encontramos datos públicos para compararla.{' '}
            <Inside href="#puntaje">Cómo se calcula</Inside>.
          </p>
          <Narrow
            action="/internacion"
            filters={filters}
            addressOf={addressOf}
            questions={[
              {
                name: 'convenio',
                title: 'Tu prestador',
                none: 'Cualquiera',
                groups: [{ options: namesOf(PROVIDERS) }],
                note: 'Sólo los que un documento o una página nombra. Si el tuyo no está, preguntale a dónde interna.',
              },
              { name: 'para', title: 'Edad', none: 'Cualquier edad', groups: [{ options: choicesOf(AGES) }] },
              { name: 'donde', title: 'Dónde', none: 'Todo el país', groups: [{ options: namesOf(PLACES) }] },
            ]}
          />
          {found.length > 0 ? (
            <CentreCards centres={found} first />
          ) : (
            <p>
              Ninguna clínica con esos filtros. {open.found.length > 0 && 'Más abajo hay hospitales públicos. '}Probá con menos o{' '}
              <Inside href="/internacion">mirá la lista completa</Inside>.
            </p>
          )}
        </Section>
        {open.found.length > 0 && (
          <Section id="publicos" title="Hospitales públicos">
            <p className="max-w-text">
              No llevan puntaje porque no se eligen: se entra por la emergencia del hospital y ASSE decide dónde. Hay pocas camas, y en el
              interior suelen estar llenas. <Inside href="/servicios/salas-salud-mental-hospitales">Cómo son estas salas</Inside>.
            </p>
            <p className="max-w-text">
              El Vilardebó y las ex Colonias ya no reciben nuevas internaciones.{' '}
              <Inside href="/seguimiento/vilardebo">Qué se sabe del cierre</Inside>.
            </p>
            <CentreCards centres={open.found} />
          </Section>
        )}
        {filters.convenio && mayTake.length > 0 && (
          <Section id="preguntar" title="Otros para preguntar">
            <p className="max-w-text">
              No nombran a tu prestador, pero dicen que reciben a pacientes de muchas mutualistas. Preguntá si tienen convenio con la tuya.
            </p>
            <CentreCards centres={mayTake} />
          </Section>
        )}
        {silent.length > 0 && (
          <Section id="sin-dato" title="No aclaran qué edades reciben">
            <p className="max-w-text">Coinciden con lo demás que elegiste. Preguntá antes de ir.</p>
            <CentreCards centres={silent} />
          </Section>
        )}
        {!chosen && (
          <Section id="medio-camino" title="Para después de la internación">
            <p className="max-w-text">
              Una casa de medio camino recibe a quien ya está estable y todavía no vuelve a su casa. No atiende crisis, así que queda fuera
              del top.
            </p>
            <CentreCards centres={HALFWAY} />
          </Section>
        )}
      </Body>
      <Columns
        aside={
          <>
            <Emergency />
            <HelpBox />
            <Box title="Qué preguntar antes de internar">
              <Bullets items={ASK} />
            </Box>
            <Box title="Qué es esta lista" tone="wash">
              <p>Nadie paga por figurar ni por subir de puesto. No visitamos los centros ni llamamos a los teléfonos.</p>
              <p>No están todos. Que un lugar no figure no dice nada sobre su calidad ni su habilitación.</p>
              <p>
                Las fotos las publicó cada institución o tienen licencia libre, y cada ficha dice de quién son. Si es la tuya y no querés
                que estén, las sacamos.
              </p>
              <p>
                <Report about="/internacion" alone>
                  Corregir, agregar o quitar
                </Report>
              </p>
              <Small muted>
                Última lectura: <Day day={CHECKED_ON} long />.
              </Small>
            </Box>
          </>
        }
      >
        <Section id="convenios" title="Quién interna en cada centro">
          <p className="max-w-text">
            No hay una lista oficial al día. Esto es lo que dicen documentos y páginas, con su año. Un convenio puede haber cambiado: la
            última palabra la tiene tu prestador.
          </p>
          <ul>
            {providers.map((provider) => (
              <Row key={provider}>
                <h3 className="text-h3">{provider}</h3>
                <ul className="space-y-3">
                  {agreements
                    .filter((agreement) => agreement.provider === provider)
                    .map(({ centre, says, year, source }) => (
                      <li key={source.url} className="max-w-text">
                        <p>
                          <Inside href={`/servicios/${centre.slug}`}>{centre.service.name}</Inside>, {year}
                        </p>
                        <Small>
                          {says} <Outside href={source.url}>{source.name}</Outside>
                        </Small>
                      </li>
                    ))}
                </ul>
              </Row>
            ))}
          </ul>
          <p className="max-w-text">
            De las demás mutualistas y seguros no encontramos ningún documento que diga a dónde internan. Preguntalo en la oficina de
            atención al usuario de la tuya.
          </p>
        </Section>
        <Section id="otros" title="Otros lugares que internan">
          <p className="max-w-text">De éstos hay poco publicado. No alcanza para una ficha.</p>
          <StepList steps={OTHERS} />
        </Section>
        <Section id="entrar" title="Cómo se entra y qué derechos hay">
          <StepList steps={ADMISSION} />
          <p>
            <Inside href="/ley-de-salud-mental" alone strong>
              Qué dice la Ley de Salud Mental
            </Inside>
          </p>
        </Section>
      </Columns>
      <Body>
        <Section id="puntaje" title="Cómo se calcula el puntaje">
          <p className="max-w-text">
            Son cuatro partes que suman 100. Un puntaje bajo puede querer decir que el centro publica poco, no que atienda mal.
          </p>
          <div className="grid grid-cols-1 gap-x-14 gap-y-3 beside:grid-cols-2">
            <Bullets
              items={criteria.map((key) => (
                <>
                  <strong>
                    {CRITERIA[key].label}, hasta {CRITERIA[key].most}.
                  </strong>{' '}
                  {CRITERIA[key].how}
                </>
              ))}
            />
            <div className="stack">
              <p className="max-w-text">
                Las seis respuestas que buscamos en su página:{' '}
                {Object.values(ANSWERS)
                  .map((answer) => answer.toLowerCase())
                  .join('; ')}
                .
              </p>
              <p className="max-w-text">
                Se restan {PENALTY.points} puntos si un juez o un organismo público encontró una falla en su atención en los últimos{' '}
                {PENALTY.years} años.
              </p>
              <p className="max-w-text">
                Un centro con una investigación abierta por un daño grave durante la internación no tiene puesto hasta que se cierre. Lo
                mostramos al final, con el dato a la vista.
              </p>
            </div>
          </div>
          <Details summary="Ver los puntos de cada centro">
            <Table
              sortable
              caption="Puntos de cada centro"
              columns={[
                { label: 'Centro', text: true },
                { label: 'Total' },
                ...criteria.map((key) => ({ label: CRITERIA[key].label })),
                { label: 'Resta' },
              ]}
              rows={LISTED.map((centre) => [
                {
                  value: centre.service.name,
                  show: (
                    <>
                      <Inside href={`/servicios/${centre.slug}`}>{centre.service.name}</Inside>
                      {isOpen(centre) && <span className="block text-small font-normal">investigación abierta, sin puesto</span>}
                    </>
                  ),
                },
                centre.total,
                ...criteria.map((key) => centre.points[key]),
                -centre.penalty || 0,
              ])}
            />
          </Details>
        </Section>
      </Body>
    </>
  );
}
