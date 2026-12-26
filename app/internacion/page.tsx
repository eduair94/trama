import { Emergency, HelpBox, Report, StepList } from '@/components/blocks';
import { CentreCards } from '@/components/centre';
import { Filters as Narrow } from '@/components/filters';
import { Table } from '@/components/table';
import { Body, Box, Bullets, Columns, Day, Details, Heading, Inside, Outside, Row, Section, Small } from '@/components/ui';
import { ADMISSION, ASK, CHECKED_ON, OWN_WARDS } from '@/content/inpatient';
import { choicesOf, namesOf } from '@/lib/filters';
import {
  addressOf,
  AGES,
  ANSWERS,
  criteria,
  CRITERIA,
  filtersFrom,
  findCentres,
  HALFWAY,
  isOpen,
  LISTED,
  PENALTY,
  PLACES,
  PROVIDERS,
} from '@/lib/inpatient';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import { plural } from '@/lib/text';

export const generateMetadata = async ({ searchParams }: { searchParams: Search }) =>
  pageMetadata('/internacion', { index: !Object.keys(filtersFrom(await searchParams)).length });

export default async function Inpatient({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const { found, unsure, mayTake } = findCentres(filters);
  const chosen = Object.keys(filters).length > 0;
  const agreements = LISTED.flatMap((centre) => centre.agreements.map((agreement) => ({ ...agreement, centre }))).sort(
    (a, b) => a.provider.localeCompare(b.provider, 'es') || b.year - a.year,
  );
  const providers = [...new Set(agreements.map(({ provider }) => provider))];
  return (
    <>
      <Heading title="Clínicas de internación psiquiátrica en Uruguay" symbol="casa">
        <p>Cómo son, qué opina la gente y qué mutualistas internan en cada una.</p>
        <Small className="flex flex-wrap gap-3">
          <Inside href="#convenios" alone>
            Buscar por mutualista
          </Inside>
          <Inside href="#entrar" alone>
            Cómo se entra
          </Inside>
          <Inside href="/ayuda" alone>
            Necesito ayuda ahora
          </Inside>
        </Small>
      </Heading>
      <Body className="space-y-8">
        <Section id="lista" title={chosen ? plural(found.length, 'centro', 'centros') : 'El top, por información y opiniones'}>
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
              Ninguno con esos filtros. Probá con menos o <Inside href="/internacion">mirá la lista completa</Inside>.
            </p>
          )}
        </Section>
        {filters.convenio && mayTake.length > 0 && (
          <Section id="preguntar" title="Otros para preguntar">
            <p className="max-w-text">
              No nombran a tu prestador, pero dicen que reciben a pacientes de muchas mutualistas. Preguntá si tienen convenio con la tuya.
            </p>
            <CentreCards centres={mayTake} />
          </Section>
        )}
        {unsure.length > 0 && (
          <Section id="sin-dato" title="No aclaran qué edades reciben">
            <p className="max-w-text">Coinciden con lo demás que elegiste. Preguntá antes de ir.</p>
            <CentreCards centres={unsure} />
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
                Las fotos son las que publica cada institución, con enlace a su página. Si es la tuya y no querés que estén, las sacamos.
              </p>
              <p>
                <Report about="/internacion" alone>
                  Corregir, agregar o quitar
                </Report>
              </p>
              <Small muted>
                Leído el <Day day={CHECKED_ON} long />.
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
        <Section id="salas-propias" title="Hospitales con sala propia">
          <p className="max-w-text">La ley procura que la internación sea en hospitales generales. Éstos tienen una sala.</p>
          <StepList steps={OWN_WARDS} />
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
