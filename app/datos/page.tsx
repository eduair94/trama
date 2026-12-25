import { Bars } from '@/components/bars';
import { HelpBox } from '@/components/blocks';
import { Table } from '@/components/table';
import { Box, Bullets, Columns, Details, Heading, Inside, JsonLd, Outside, Section } from '@/components/ui';
import { ATTEMPTS, SUICIDE_BY_AGE_2025, SUICIDE_DEATHS, VITAL_STATISTICS } from '@/content/series';
import { suicideWorks } from '@/lib/crosses';
import { staticMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import { themeAddress } from '@/lib/research';
import { datasetData } from '@/lib/structured';
import { decimal, thousands } from '@/lib/text';

const first = SUICIDE_DEATHS[0]!;
const last = SUICIDE_DEATHS.at(-1)!;
const before = SUICIDE_DEATHS.at(-2)!;
const highest = SUICIDE_DEATHS.reduce((top, row) => (row.rate > top.rate ? row : top));

const FILE = '/datos/muertes-por-suicidio.csv';

export const metadata = staticMetadata('/datos');

const rate = (value: number) => ({ show: decimal(value), value });

const SERIES = datasetData({
  path: '/datos',
  file: FILE,
  name: `Muertes por suicidio en Uruguay, ${first.year}-${last.year}`,
  description: 'Muertes por suicidio por año en Uruguay y tasa cada 100.000 habitantes, en total, en varones y en mujeres.',
  from: first.year,
  to: last.year,
  creator: 'Ministerio de Salud Pública de Uruguay',
  source: VITAL_STATISTICS.url,
});

export default async function Data({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  return (
    <>
      <JsonLd data={SERIES} />
      <Heading title={`${last.deaths} personas murieron por suicidio en ${last.year}`} tone="black">
        <p>
          Son {before.deaths - last.deaths} menos que en {before.year}. La tasa fue de {decimal(last.rate)} cada 100.000 habitantes. Un año
          no alcanza para hablar de una tendencia: el MSP pidió cautela, porque la baja tiene que mantenerse varios años.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <Box title="Cómo leer estos datos" tone="wash">
              <p>
                <strong>Muertes y tasa no son lo mismo.</strong> La tasa tiene en cuenta cuánta gente vive en el país: sirve para comparar
                años.
              </p>
              <p>
                <strong>Las tasas cambiaron.</strong> Después del censo de 2023 se recalculó la población. Acá todas usan la población
                nueva: por eso 2024 figura con {decimal(before.rate)} y en publicaciones anteriores con 21,35.
              </p>
              <p>
                <strong>No hay una sola causa.</strong> Estas cifras muestran cuántas muertes hubo. No explican por qué.
              </p>
            </Box>
            <Box title="Usar los datos">
              <p>
                <Inside href={FILE} alone download>
                  Descargar la serie {first.year}-{last.year} (CSV)
                </Inside>
              </p>
              <p>
                Fuente: <Outside href={VITAL_STATISTICS.url}>{VITAL_STATISTICS.name}</Outside>.
              </p>
            </Box>
            <HelpBox />
          </>
        }
      >
        <Section title="Año por año">
          <p className="max-w-text">
            La tasa más alta desde {first.year} fue la de {highest.year}: {decimal(highest.rate)} cada 100.000 habitantes, con{' '}
            {highest.deaths} muertes.
          </p>
          <Bars rows={SUICIDE_DEATHS.slice(-10)} className="mt-5" />
          <Details className="mt-5" open={'orden-serie' in search} summary={`Ver la tabla completa, ${first.year}-${last.year}`}>
            <Table
              caption="Muertes por suicidio y tasa cada 100.000 habitantes"
              sortable="serie"
              columns={[
                { label: 'Año' },
                { label: 'Muertes' },
                { label: 'Tasa' },
                { label: 'Tasa en varones' },
                { label: 'Tasa en mujeres' },
              ]}
              rows={SUICIDE_DEATHS.toReversed().map((row) => [
                row.year,
                row.deaths,
                rate(row.rate),
                rate(row.menRate),
                rate(row.womenRate),
              ])}
            />
          </Details>
        </Section>
        <Section title="Varones y mujeres">
          <p className="max-w-text">
            En {last.year} murieron {last.men} varones y {last.women} mujeres. En los intentos registrados es al revés: en 2024, 4.048
            fueron de mujeres y 1.656 de varones.
          </p>
        </Section>
        <Section title={`Por edad, en ${last.year}`}>
          <p className="max-w-text">
            Son cantidades, no tasas. Un grupo con más gente puede tener más muertes sin tener más riesgo. Con la población del INE{' '}
            <Inside href="/investigacion/conclusiones#baja-2025">calculamos las tasas por edad</Inside>.
          </p>
          <Bars rows={SUICIDE_BY_AGE_2025.map((row) => ({ label: row.group, value: row.deaths }))} className="mt-5" />
        </Section>
        <Section title="Intentos registrados">
          <p className="max-w-text">
            Son los que llegaron al sistema de salud. El registro digital empezó en octubre de 2022, así que parte de la suba puede ser que
            se registra más y mejor.
          </p>
          <Table
            caption="Registros de intentos de suicidio por año"
            columns={[{ label: 'Año' }, { label: 'Registros' }, { label: 'Fuente', text: true }]}
            rows={ATTEMPTS.map((row) => [
              row.year,
              { show: thousands(row.records), value: row.records },
              {
                show: (
                  <>
                    <Outside href={row.source.url}>{row.source.name}</Outside>
                    {row.note && ` ${row.note}`}
                  </>
                ),
                value: row.source.name,
              },
            ])}
          />
        </Section>
        <Section title="Qué se investigó">
          <p className="max-w-text">
            Juntamos {suicideWorks.all} trabajos sobre suicidio en Uruguay y los pusimos al lado de estas cifras, por edad y por
            departamento.
          </p>
          <p className="flex flex-wrap gap-x-6">
            <Inside href="/investigacion/cruces" alone strong>
              Dónde se investiga y dónde hace falta
            </Inside>
            <Inside href={themeAddress('suicidio')} alone strong>
              Los trabajos sobre suicidio
            </Inside>
          </p>
        </Section>
        <Section title="Lo que no se publica">
          <Bullets
            items={[
              'Intentos de años completos anteriores a 2023.',
              'Una serie anual de consultas en salud mental o de tiempos de espera.',
              <>
                Una serie de cuántos profesionales de salud mental trabajan en cada departamento. Sobre psiquiatras,{' '}
                <Inside href="/psiquiatras/mapa">juntamos lo que se puede saber en un mapa</Inside>, y el MSP dio en un pedido de
                información <Inside href="/investigacion/cruces#departamentos">las horas por departamento de 2024</Inside>.
              </>,
            ]}
          />
        </Section>
      </Columns>
    </>
  );
}
