import type { ReactNode } from 'react';
import { Bars } from '@/components/bars';
import { HelpBox } from '@/components/blocks';
import { Box, Bullets, Columns, Details, Heading, Inside, JsonLd, Outside, Section } from '@/components/ui';
import { ATTEMPTS, SUICIDE_BY_AGE_2025, SUICIDE_DEATHS, VITAL_STATISTICS } from '@/content/series';
import { staticMetadata } from '@/lib/metadata';
import { datasetData } from '@/lib/structured';
import { decimal, thousands } from '@/lib/text';

const first = SUICIDE_DEATHS[0]!;
const last = SUICIDE_DEATHS.at(-1)!;
const before = SUICIDE_DEATHS.at(-2)!;
const highest = SUICIDE_DEATHS.reduce((top, row) => (row.rate > top.rate ? row : top));

const FILE = '/datos/muertes-por-suicidio.csv';

export const metadata = staticMetadata('/datos');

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

const Table = ({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) => (
  <table className="mt-4 w-full table-fixed border-collapse font-sans text-small md:text-body">
    <caption className="mb-2 text-left font-bold">{caption}</caption>
    <thead>
      <tr className="border-b-3 border-line">
        {head.map((name, index) => (
          <th key={name} scope="col" className={index ? 'py-2 pl-2 text-right align-bottom' : 'py-2 text-left align-bottom'}>
            {name}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([name, ...cells], row) => (
        <tr key={row} className="border-b border-hair">
          <th scope="row" className="py-1.5 text-left font-bold">
            {name}
          </th>
          {cells.map((cell, index) => (
            <td key={index} className="py-1.5 pl-2 text-right tabular-nums">
              {cell}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export default function Data() {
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
          <Details className="mt-5" summary={`Ver la tabla completa, ${first.year}-${last.year}`}>
            <Table
              caption="Muertes por suicidio y tasa cada 100.000 habitantes"
              head={['Año', 'Muertes', 'Tasa', 'Tasa en varones', 'Tasa en mujeres']}
              rows={SUICIDE_DEATHS.toReversed().map((row) => [
                row.year,
                row.deaths,
                decimal(row.rate),
                decimal(row.menRate),
                decimal(row.womenRate),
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
            Son cantidades, no tasas: no encontramos publicadas las tasas de {last.year} por edad. Un grupo con más gente puede tener más
            muertes sin tener más riesgo.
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
            head={['Año', 'Registros', 'Fuente']}
            rows={ATTEMPTS.map((row) => [
              row.year,
              thousands(row.records),
              <>
                <Outside href={row.source.url}>{row.source.name}</Outside>
                {row.note && ` ${row.note}`}
              </>,
            ])}
          />
        </Section>
        <Section title="Lo que no se publica">
          <Bullets
            items={[
              'Intentos de años completos anteriores a 2023.',
              'Una serie anual de consultas en salud mental o de tiempos de espera.',
              'Cuántos profesionales de salud mental trabajan en cada departamento.',
            ]}
          />
        </Section>
      </Columns>
    </>
  );
}
