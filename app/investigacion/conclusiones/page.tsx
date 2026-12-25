import type { ReactNode } from 'react';
import { HelpBox, Report } from '@/components/blocks';
import { Table, type Cell } from '@/components/table';
import { Box, Bullets, Columns, Day, Footnote, Heading, Inside, JsonLd, Outside, Section, Small, Sources } from '@/components/ui';
import { ACCESS, CONCLUSIONS, CONCLUSIONS_CHECKED_ON, DEPRESSION_STUDIES, type Access, type Conclusion } from '@/content/conclusions';
import { GAPS } from '@/content/research-gaps';
import { attemptsPerDeath, departmentsNoise, drop, rise } from '@/lib/conclusions';
import { staticMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';
import { trailData } from '@/lib/structured';
import { thousands } from '@/lib/text';

export const metadata = staticMetadata('/investigacion/conclusiones');

const oneDecimal = (value: number): Cell => ({ show: value.toFixed(1).replace('.', ','), value });
const share = (value: number | null): Cell => ({
  show: value === null ? 'No se informa' : `${value.toFixed(1).replace('.', ',')} %`,
  value,
});
const change = (value: number): Cell => {
  const points = Math.round(value * 100);
  return { show: points > 0 ? `Sube ${points} %` : points < 0 ? `Baja ${-points} %` : 'Igual', value };
};

/** The rows behind a conclusion, when a reader may want to check them. */
const TABLES: Record<string, ReactNode> = {
  'varones-mayores': (
    <Table
      caption="Intentos registrados por cada muerte por suicidio"
      columns={[{ label: 'Edad' }, { label: 'Mujeres' }, { label: 'Varones' }]}
      rows={attemptsPerDeath
        .filter((row) => row.sex === 'women')
        .map((row, order) => [
          { show: row.age, value: order },
          oneDecimal(row.ratio),
          oneDecimal(attemptsPerDeath.find((other) => other.sex === 'men' && other.age === row.age)!.ratio),
        ])}
    />
  ),
  'quien-explica-la-suba': (
    <Table
      caption="Muertes por suicidio por año cada 100.000 personas de cada edad"
      columns={[{ label: 'Edad' }, { label: '1997-2001' }, { label: '2021-2025' }, { label: 'Cambio' }]}
      rows={rise.bands.map((band, order) => [
        { show: band.label, value: order },
        oneDecimal(band.before),
        oneDecimal(band.now),
        change(band.now / band.before - 1),
      ])}
    />
  ),
  'baja-2025': (
    <Table
      caption="Muertes por suicidio por año cada 100.000 personas de cada edad"
      columns={[{ label: 'Edad' }, { label: '2021-2024' }, { label: '2025' }, { label: 'Cambio' }]}
      rows={drop.bands.map((band, order) => [
        { show: band.label, value: order },
        oneDecimal(band.before),
        oneDecimal(band.now),
        change(band.change),
      ])}
    />
  ),
  'ranking-de-departamentos': (
    <Table
      caption="Tasa de suicidio cada 100.000 habitantes, 2019 a 2024"
      sortable="tabla-departamentos"
      columns={[
        { label: 'Departamento', text: true },
        { label: 'Promedio' },
        { label: 'Año más bajo' },
        { label: 'Año más alto' },
        { label: 'Veces entre los tres primeros' },
      ]}
      rows={departmentsNoise.rows.map((row) => [
        row.name,
        oneDecimal(row.average),
        oneDecimal(row.lowest),
        oneDecimal(row.highest),
        row.timesInTopThree,
      ])}
    />
  ),
  'depresion-segun-la-escala': (
    <Table
      caption="Estudios uruguayos que midieron síntomas de depresión en un grupo"
      columns={[
        { label: 'A quiénes', text: true },
        { label: 'Escala', text: true },
        { label: 'Personas' },
        { label: 'Desde el puntaje más bajo' },
        { label: 'Desde uno más alto' },
      ]}
      rows={DEPRESSION_STUDIES.map((study) => [
        {
          show: (
            <>
              {study.who}. <Outside href={study.source.url}>{study.source.name}</Outside>
            </>
          ),
          value: study.who,
        },
        study.scale,
        { show: thousands(study.people), value: study.people },
        share(study.any),
        share(study.strict),
      ])}
    />
  ),
};

const Entry = ({ conclusion }: { conclusion: Conclusion }) => {
  const { id, title, finding, sources, known, limits, study } = conclusion;
  const gap = GAPS.find((one) => one.id === conclusion.gap);
  return (
    <Section id={id} title={title} className="border-t-3 border-line pt-5">
      <div className="stack max-w-text">
        {finding.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      {TABLES[id]}
      <Sources sources={sources} />
      <div className="mt-5 max-w-text space-y-4">
        <div className="stack">
          <h3 className="font-bold">Qué estaba publicado</h3>
          <p>{known.text}</p>
          <Sources sources={known.sources} />
        </div>
        <div className="stack">
          <h3 className="font-bold">Por qué puede estar mal</h3>
          <Bullets items={limits} />
        </div>
        <Box title="Una tesis posible" tone="wash" level={3}>
          <p>
            <strong>{study.question}</strong>
          </p>
          <p>{study.design}</p>
          <p>
            <strong>Quién tiene los datos:</strong> {study.data}
          </p>
          <p>
            <strong>Tamaño:</strong> {study.size}.
          </p>
        </Box>
        {gap && (
          <p>
            Relacionado: <Inside href={`/investigacion/que-falta#${gap.id}`}>{gap.title}</Inside>.
          </p>
        )}
      </div>
    </Section>
  );
};

export default function Conclusions() {
  return (
    <>
      <JsonLd data={trailData('/investigacion', 'Investigación', '/investigacion/conclusiones', 'Lo que aparece al cruzar los datos')} />
      <Heading title="Lo que aparece al cruzar los datos" tone="black">
        <p>
          Pusimos juntos estudios y cifras oficiales que estaban por separado. Salieron {CONCLUSIONS.length} conclusiones que no encontramos
          publicadas, y de cada una, una tesis posible.
        </p>
        <p>Son hipótesis: las calculó una inteligencia artificial y ningún especialista las revisó.</p>
      </Heading>
      <Columns
        aside={
          <>
            <HelpBox />
            <Box title="Qué valor tienen" tone="wash">
              <p>
                <strong>Son hipótesis para revisar y no resultados.</strong> Las cuentas y los textos los hizo una inteligencia artificial.
                Ningún especialista los revisó, y no pasaron por una revista científica.
              </p>
              <p>
                <strong>«No lo encontramos» no es «no existe».</strong> Buscamos en Google Académico, OpenAlex, PubMed y{' '}
                <Inside href="/investigacion/trabajos">nuestro catálogo</Inside>, y leímos los trabajos más cercanos, algunos sólo en
                resumen. No es una revisión sistemática. Si ya está publicado, <Report about="/investigacion/conclusiones">avisanos</Report>{' '}
                y lo ponemos.
              </p>
              <p>
                <strong>Nada de esto dice por qué muere una persona.</strong> El suicidio no tiene una sola causa, y se puede prevenir.
              </p>
            </Box>
            <Box title="Rehacer las cuentas">
              <p>
                Los datos de partida están en <Outside href={`${SITE.repo}/blob/main/content/series.ts`}>un archivo público</Outside> y las
                cuentas en <Outside href={`${SITE.repo}/blob/main/lib/conclusions.ts`}>otro</Outside>. Se pueden usar citando a Trama y a la
                fuente oficial.
              </p>
            </Box>
          </>
        }
      >
        <Section title="Las conclusiones">
          <Bullets
            items={CONCLUSIONS.map(({ id, title }) => (
              <Inside key={id} href={`#${id}`}>
                {title}
              </Inside>
            ))}
          />
        </Section>
        {CONCLUSIONS.map((conclusion) => (
          <Entry key={conclusion.id} conclusion={conclusion} />
        ))}
        <Section id="temas-de-tesis" title="Temas de tesis, según lo que hace falta" className="border-t-3 border-line pt-5">
          <div className="max-w-text space-y-5">
            {(Object.keys(ACCESS) as Access[]).map((access) => (
              <Section key={access} title={ACCESS[access]} level={3}>
                <Bullets
                  items={CONCLUSIONS.filter(({ study }) => study.access === access).map(({ id, study }) => (
                    <>
                      <Inside href={`#${id}`}>{study.topic}</Inside>. {study.size}.
                    </>
                  ))}
                />
              </Section>
            ))}
            <p>
              Hay {GAPS.length} temas más, elegidos por lo que falta en la investigación y en los datos oficiales, en{' '}
              <Inside href="/investigacion/que-falta">Qué falta saber</Inside>.
            </p>
            <Small muted>El tamaño es una estimación nuestra. Lo decide quien dirige la tesis.</Small>
          </div>
        </Section>
        <Footnote>
          Fuentes leídas el <Day day={CONCLUSIONS_CHECKED_ON} long />. Las cuentas usan la población del INE recalculada después del censo
          de 2023.
        </Footnote>
      </Columns>
    </>
  );
}
