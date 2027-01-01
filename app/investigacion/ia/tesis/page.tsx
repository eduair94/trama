import type { ReactNode } from 'react';
import { AI_TRAIL, AiPages, SaidList } from '@/components/ai';
import { HelpBox, Numbered, PageIndex, Report, Unknowns } from '@/components/blocks';
import { Table } from '@/components/table';
import { Box, Bullets, Columns, Day, Details, Footnote, Heading, Inside, Outside, Row, Section, Small, Sources } from '@/components/ui';
import { READING_IDS, SHELVES, type Reading } from '@/content/ai-bibliography';
import { ADVICE, AVOID, PROPOSALS, STEPS } from '@/content/ai-thesis';
import { DATASETS, FUND_NOTES, FUNDS, NOT_FOUND, PERMITS, PLACES_TO_STUDY, TOOLS } from '@/content/ai-thesis-uruguay';
import { AI_CHECKED_ON } from '@/content/ai-uses';
import { EVIDENCE, sourcesOf } from '@/lib/ai-evidence';
import { placeIn, REFERENCES, signedBy } from '@/lib/ai-references';
import { staticMetadata } from '@/lib/metadata';
import { invited, peopleFor } from '@/lib/screening';
import { thousands } from '@/lib/text';

export const metadata = staticMetadata('/investigacion/ia/tesis');

const SECTIONS = {
  'que-tesis': 'Qué tesis haríamos',
  pasos: 'Cómo llevarla a cabo',
  personas: 'Cuántas personas hacen falta',
  permisos: 'Qué permisos pedir en Uruguay',
  dinero: 'Dónde estudiar y con qué dinero',
  datos: 'Qué datos y programas ya existen',
  evitar: 'Qué no haríamos',
  bibliografia: 'Bibliografía comentada',
} as const;
/** The sum for a test that finds 80 of every 100. */
const EXPECTED = 80;
const MARGINS = [5, 10, 15] as const;
const FREQUENCIES = [30, 10, 2] as const;

interface Item {
  name: string;
  from: string;
  about: string;
  facts: Record<string, ReactNode>;
}
/** Things with a name and a page of their own. In a table of four columns their words had room for two of them in a line. */
const Items = ({ items }: { items: Item[] }) => (
  <ul>
    {items.map(({ name, from, about, facts }) => (
      <Row key={name} compact>
        <p className="max-w-text">
          <strong>
            <Outside href={EVIDENCE[from]!.url}>{name}</Outside>
          </strong>
          . {about}.
        </p>
        <p className="max-w-text">
          {Object.entries(facts).map(([label, text]) => (
            <span key={label} className="block">
              <strong>{label}:</strong> {text}.
            </span>
          ))}
        </p>
      </Row>
    ))}
  </ul>
);

const ReadingRow = ({ reading: { id, why } }: { reading: Reading }) => {
  const work = REFERENCES[id]!;
  const place = placeIn(work);
  return (
    <Row compact>
      <p className="max-w-text">
        <span lang={work.lang}>
          <Outside href={work.url}>{work.title}</Outside>
        </span>
      </p>
      <p className="max-w-text">{why}</p>
      <Small muted>
        {signedBy(work)} ({work.year}). {work.venue}
        {place && `, ${place}`}. {work.read === 'completo' ? 'Lo leímos entero' : 'Leímos el resumen'}.
      </Small>
    </Row>
  );
};

export default function Thesis() {
  const [first, ...rest] = SHELVES;
  return (
    <>
      <Heading
        title="Hacer una tesis sobre IA y salud mental en Uruguay"
        trail={{ ...AI_TRAIL, path: '/investigacion/ia/tesis' }}
        tone="black"
      >
        <p>
          Qué preguntas están abiertas, cómo responder una paso a paso y {READING_IDS.length} lecturas elegidas. Las recomendaciones salen
          de los errores que vimos en los estudios.
        </p>
        <p>Las escribió una inteligencia artificial. Tu tutor y el comité de ética tienen la última palabra.</p>
      </Heading>
      <Columns
        first={<PageIndex sections={SECTIONS} />}
        aside={
          <>
            <Box title="Llevate la bibliografía">
              <p>
                <Inside href="/investigacion/ia/bibliografia.bib" alone download>
                  Para Zotero, Mendeley o LaTeX (.bib)
                </Inside>
              </p>
              <p>
                <Inside href="/investigacion/ia/bibliografia.ris" alone download>
                  Para EndNote y otros (.ris)
                </Inside>
              </p>
              <p>Trae todos los autores y el DOI. Compará cada cita con el original antes de entregar.</p>
            </Box>
            <HelpBox />
            <AiPages current="/investigacion/ia/tesis" />
          </>
        }
      >
        <Section id="que-tesis" title={SECTIONS['que-tesis']}>
          <Bullets items={ADVICE} />
          <ul className="space-y-2">
            {PROPOSALS.map(({ id, level, title, question, how, suits, risk }) => (
              <li key={id}>
                <Details
                  id={id}
                  summary={
                    <span>
                      <h3 className="text-h3">{title}</h3>
                      <span className="mt-1 block font-normal">
                        {level}. {question}
                      </span>
                    </span>
                  }
                >
                  <p>
                    <strong>Cómo:</strong> {how}
                  </p>
                  <p>
                    <strong>Por qué se puede acá:</strong> {suits}
                  </p>
                  <p>
                    <strong>Qué la puede frenar:</strong> {risk}
                  </p>
                </Details>
              </li>
            ))}
          </ul>
          <p className="max-w-text">
            Cada una de <Inside href="/investigacion/ia/conclusiones">nuestras hipótesis</Inside> trae otra tesis posible.
          </p>
        </Section>
        <Section id="pasos" title={SECTIONS.pasos}>
          <Numbered
            joined
            items={STEPS.map(({ title, steps, why }) => ({
              key: title,
              body: (
                <div className="stack">
                  <h3 className="text-h3">{title}</h3>
                  <Bullets items={steps} />
                  {why && (
                    <>
                      <p className="max-w-text">
                        <strong>Por qué:</strong> {why.text}
                      </p>
                      <Sources sources={sourcesOf(why.from)} />
                    </>
                  )}
                </div>
              ),
            }))}
          />
        </Section>
        <Section id="personas" title={SECTIONS.personas}>
          <p className="max-w-text">
            Supongamos una prueba que detecta a {EXPECTED} de cada 100 personas con el problema. La tabla dice cuántas personas hacen falta
            para estar seguro de esa cifra, con más o menos margen.
          </p>
          <Table
            caption="Personas que necesita un estudio, según el margen"
            columns={[
              { label: 'Margen', text: true },
              { label: 'Con el problema' },
              ...FREQUENCIES.map((value) => ({ label: `A invitar si lo tiene el ${value} %` })),
            ]}
            rows={MARGINS.map((margin) => {
              const people = peopleFor(EXPECTED, margin);
              return [
                `${margin} puntos para cada lado`,
                { show: thousands(people), value: people },
                ...FREQUENCIES.map((value) => {
                  const all = invited(people, value);
                  return { show: thousands(all), value: all };
                }),
              ];
            })}
          />
          <p className="max-w-text">
            Es una cuenta nuestra, con la fórmula común para una proporción y 95 % de confianza. Sirve para medir una prueba que ya existe.
            Entrenar un modelo nuevo pide muchas más personas. Sumá a quienes van a abandonar.
          </p>
        </Section>
        <Section id="permisos" title={SECTIONS.permisos}>
          <p className="max-w-text">Empezá temprano. Estos permisos van antes de juntar el primer dato.</p>
          <Numbered
            joined
            items={PERMITS.map(({ title, steps, from }) => ({
              key: title,
              body: (
                <div className="stack">
                  <h3 className="text-h3">{title}</h3>
                  <Bullets items={steps} />
                  <Sources sources={sourcesOf(from)} />
                </div>
              ),
            }))}
          />
        </Section>
        <Section id="dinero" title={SECTIONS.dinero}>
          <p className="max-w-text">
            El <Day day={AI_CHECKED_ON} long /> no encontramos un llamado abierto para una tesis hecha en Uruguay. La lista dice cuándo fue
            el último de cada uno.
          </p>
          <Items
            items={FUNDS.map(({ name, who, last, gives, from, call }) => ({
              name,
              from,
              about: who,
              facts: { 'Último llamado': call ? <Outside href={EVIDENCE[call]!.url}>{last}</Outside> : last, 'Qué da': gives },
            }))}
          />
          <SaidList said={FUND_NOTES} />
          <h3 className="text-h3">Programas donde entra este tema</h3>
          <SaidList said={PLACES_TO_STUDY} />
        </Section>
        <Section id="datos" title={SECTIONS.datos}>
          <Box title="No uses las fotos de niños autistas de Kaggle" tone="wash" level={3}>
            <p>Nadie comprobó el diagnóstico ni el permiso de las familias. Las revistas retiran los estudios que las usan.</p>
            <Sources sources={sourcesOf(['plos-retraction-2025', 'transmitter-2025'])} />
          </Box>
          <h3 className="text-h3">Bases de datos que podrías usar</h3>
          <Items
            items={DATASETS.map(({ name, has, access, flaw, from }) => ({
              name,
              from,
              about: has,
              facts: { Acceso: access, Defecto: flaw },
            }))}
          />
          <h3 className="text-h3">Programas sin costo</h3>
          <Items items={TOOLS.map(({ name, does, terms, from }) => ({ name, from, about: does, facts: { Permiso: terms } }))} />
          <p className="max-w-text">Que un programa se pueda usar no prueba que sirva para diagnosticar.</p>
        </Section>
        <Section id="evitar" title={SECTIONS.evitar}>
          <ul>
            {AVOID.map(({ text, from }) => (
              <Row key={text} compact>
                <p className="max-w-text">{text}</p>
                <Sources sources={sourcesOf(from)} />
              </Row>
            ))}
          </ul>
        </Section>
        <Section id="bibliografia" title={SECTIONS.bibliografia}>
          <p className="max-w-text">
            Cada lectura dice para qué te sirve. Empezá por las primeras {first!.readings.length}. Después abrí sólo el tema de tu pregunta.
          </p>
          <Details id={first!.id} summary={`${first!.title} (${first!.readings.length})`} open>
            <p className="max-w-text">{first!.about}</p>
            <ul>
              {first!.readings.map((reading) => (
                <ReadingRow key={reading.id} reading={reading} />
              ))}
            </ul>
          </Details>
          {rest.map(({ id, title, about, readings }) => (
            <Details key={id} id={id} summary={`${title} (${readings.length})`}>
              <p className="max-w-text">{about}</p>
              <ul>
                {readings.map((reading) => (
                  <ReadingRow key={reading.id} reading={reading} />
                ))}
              </ul>
            </Details>
          ))}
          <p className="max-w-text">
            Para buscar más, está <Inside href="/investigacion/ia/estudios">nuestro buscador</Inside>. Para lo que se hizo en Uruguay sobre
            salud mental, <Inside href="/investigacion/trabajos">el catálogo</Inside>.
          </p>
        </Section>
        <Unknowns items={NOT_FOUND} />
        <Footnote>
          Leímos estas fuentes el <Day day={AI_CHECKED_ON} long />. No es una lista completa: elegimos las que más ayudan a no repetir un
          error. Ningún docente la revisó. Si dirigís tesis y cambiarías algo, <Report about="/investigacion/ia/tesis">escribinos</Report>.
        </Footnote>
      </Columns>
    </>
  );
}
