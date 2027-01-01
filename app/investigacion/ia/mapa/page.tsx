import { BarsChart, LinesChart, ShareChart } from '@/components/articles/charts';
import { AI_TRAIL, AiPages } from '@/components/ai';
import { PageIndex, Report } from '@/components/blocks';
import { Table } from '@/components/table';
import { Box, Bullets, Columns, Day, Details, Footnote, Heading, Inside, JsonLd, Outside, Section } from '@/components/ui';
import {
  accuracyByTruth,
  byYear,
  CONDITIONS,
  elsewhere,
  howTested,
  LAST_YEAR,
  latinIn,
  LOOKS,
  MAP,
  peopleIn,
  percentOf,
  rangeOf,
  READINGS,
  SEEN,
  SHOWN,
  sizeAndAccuracy,
  standingPhotos,
  STUDIES,
  studiesAddress,
  tally,
  TRIED,
  TRUTHS,
  withFairness,
  type About,
} from '@/lib/ai-studies';
import { staticMetadata } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';
import { SITE } from '@/lib/site';
import { studiesData } from '@/lib/structured';
import { decimal, thousands } from '@/lib/text';

export const metadata = staticMetadata('/investigacion/ia/mapa');

const DATA = studiesData({
  description: PAGES['/investigacion/ia/mapa'].description,
  from: Math.min(...STUDIES.map(({ year }) => year)),
  to: LAST_YEAR,
  modified: MAP.checkedOn,
});
const SECTIONS = {
  crecimiento: 'Cuánto se publica',
  'que-miran': 'Qué miran los programas',
  condiciones: 'En qué condiciones',
  pruebas: 'Cómo se probaron',
  etiqueta: 'De dónde sale el diagnóstico',
  aumentada: 'Qué pasa con la realidad aumentada',
  retiros: 'Cuánto se retira',
  lugares: 'Desde dónde se investiga',
  metodo: 'Cómo lo hicimos',
} as const;
const FROM = 2015;
const percent = (value: number) => Math.round(value);
const percentage = (value: number) => `${decimal(value, 1)}\u00a0%`;
const ofReadings = (count: number) => `${count} de ${READINGS.length} (${percent(percentOf(count, READINGS.length))}\u00a0%)`;
const clinical = accuracyByTruth.find(({ truth }) => truth === 'clinica')!;
const photos = accuracyByTruth.find(({ truth }) => truth === 'fotos-publicas')!;
const shownTrials = TRIED.shown;
const [low, high] = rangeOf(MAP.faces.retracted.length, MAP.faces.works);
const PUBMED = <Outside href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</Outside>;
const fromMap = (
  <>
    cuenta nuestra sobre {PUBMED}, <Day day={MAP.checkedOn} long />.
  </>
);
const lookedBy = tally(READINGS.map(({ looks }) => looks));
const countIn = (about: About, condition: keyof typeof CONDITIONS) =>
  STUDIES.filter((study) => study.about === about && study.condition.includes(condition)).length;
const aiByYear = Object.entries(MAP.years.ai).map(([year, works]): [number, number] => [Number(year), works]);
const [aiFirst, aiLast] = [aiByYear[0]!, aiByYear.at(-1)!];
const COUNTRIES = new Intl.DisplayNames('es', { type: 'region' });
const each = (key: string) => MAP.retracted[`${key} 2005:2026`]![2];

export default function StudyMap() {
  return (
    <>
      <JsonLd data={DATA} />
      <Heading
        title="Lo que se publicó sobre IA que mira y realidad aumentada"
        trail={{ ...AI_TRAIL, path: '/investigacion/ia/mapa' }}
        tone="black"
      >
        <p>
          Encontramos {thousands(MAP.found)} trabajos en PubMed y leímos {thousands(MAP.read)} resúmenes. Del tema eran{' '}
          {thousands(STUDIES.length)}. En {SEEN.length}, un programa mira a la persona. En {SHOWN.length} se usa realidad aumentada.
        </p>
        <p>Una inteligencia artificial leyó y clasificó. Ningún especialista revisó el resultado.</p>
      </Heading>
      <Columns
        first={<PageIndex sections={SECTIONS} />}
        aside={
          <>
            <AiPages current="/investigacion/ia/mapa" />
            <Box title="Usar los datos">
              <p>
                <Inside href="/investigacion/ia/estudios.csv" alone download>
                  Descargar los {STUDIES.length} trabajos (CSV)
                </Inside>
              </p>
              <p>
                Las cuentas están en <Outside href={`${SITE.repo}/blob/main/lib/ai-studies.ts`}>un archivo público</Outside>. Cualquiera
                puede rehacerlas.
              </p>
            </Box>
          </>
        }
      >
        <Section id="crecimiento" title={SECTIONS.crecimiento}>
          <p className="max-w-text">
            En {aiFirst[0]}, PubMed sumó {thousands(aiFirst[1])} trabajos que nombran salud mental e IA. En {aiLast[0]} sumó{' '}
            {thousands(aiLast[1])}. La IA que mira a la persona es una parte chica de ese total.
          </p>
          <LinesChart
            block={{
              caption: `La IA que mira a la persona creció más que la realidad aumentada, ${FROM} a ${LAST_YEAR}`,
              series: [
                { name: 'Un programa mira a la persona', points: byYear(SEEN, FROM) },
                { name: 'Realidad aumentada o mixta', points: byYear(SHOWN, FROM) },
              ],
            }}
            note="Trabajos por año en nuestro mapa."
            source={fromMap}
          />
        </Section>
        <Section id="que-miran" title={SECTIONS['que-miran']}>
          <p className="max-w-text">
            {READINGS.length} trabajos prueban un programa que lee a una persona. La mayoría mira la cara o la mirada.
          </p>
          <BarsChart
            block={{
              caption: 'Qué mira el programa',
              rows: lookedBy.map(([key, value]) => ({ label: LOOKS[key], value })),
            }}
            note="Un trabajo puede mirar más de una cosa."
            source={fromMap}
          />
        </Section>
        <Section id="condiciones" title={SECTIONS.condiciones}>
          <p className="max-w-text">
            El autismo es la condición más estudiada con cámaras. La ansiedad es la más estudiada con realidad aumentada.
          </p>
          <Table
            caption="Trabajos por condición y tecnología"
            sortable
            columns={[{ label: 'Condición', text: true }, { label: 'IA que mira' }, { label: 'Realidad aumentada' }]}
            rows={tally(STUDIES.map(({ condition }) => condition))
              .filter(([key]) => key !== 'otra')
              .map(([key]) => [
                { show: <Inside href={studiesAddress({ condicion: key })}>{CONDITIONS[key]}</Inside>, value: CONDITIONS[key] },
                countIn('vista', key),
                countIn('aumentada', key),
              ])}
          />
        </Section>
        <Section id="pruebas" title={SECTIONS.pruebas}>
          <p className="max-w-text">
            Un programa puede acertar mucho con los datos que ya vio y fallar en otra clínica. Por eso importa la prueba con personas de
            otro lugar.
          </p>
          <ShareChart
            block={{
              caption: 'Pocos resúmenes cuentan una prueba fuera del lugar de origen',
              parts: [
                { label: 'no dice en el resumen cómo se probó', value: percent(percentOf(howTested.unsaid, READINGS.length)) },
                { label: 'probó con una parte de los mismos datos', value: percent(percentOf(howTested.interna, READINGS.length)) },
                {
                  label: 'probó en otro lugar, en la atención o con personas nuevas',
                  value: percent(percentOf(howTested.externa + howTested.prospectiva, READINGS.length)),
                },
              ],
            }}
            note={`Sobre ${READINGS.length} trabajos que prueban un programa. El texto completo puede decir lo que el resumen calla.`}
            source={fromMap}
          />
          <Bullets
            items={[
              <>
                <Inside href={studiesAddress({ prueba: ['externa', 'prospectiva'] })}>
                  {howTested.externa + howTested.prospectiva} trabajos
                </Inside>{' '}
                cuentan una prueba en otro lugar, en la atención o con personas nuevas.
              </>,
              <>
                <Inside href={studiesAddress({ que: 'vista', tipo: 'modelo', marca: 'equidad' })}>{ofReadings(withFairness)}</Inside> mira
                si el programa acierta igual en varones y mujeres, edades, tonos de piel o culturas.
              </>,
              <>
                La mitad de los trabajos estudió a {peopleIn(READINGS).median} personas o menos. Lo dicen {peopleIn(READINGS).works}{' '}
                resúmenes.
              </>,
            ]}
          />
        </Section>
        <Section id="etiqueta" title={SECTIONS.etiqueta}>
          <p className="max-w-text">
            Un programa aprende de ejemplos con una etiqueta: «tiene depresión» o «no tiene». Esa etiqueta puede venir de un profesional, de
            un cuestionario o de una foto de internet.
          </p>
          <BarsChart
            block={{
              caption: 'El acierto más alto aparece con fotos de internet, sin diagnóstico comprobado',
              rows: accuracyByTruth.map(({ truth, works, median: value }) => ({
                label: `${TRUTHS[truth]} (${works} trabajos)`,
                value: Math.round(value * 10) / 10,
                strong: truth === 'fotos-publicas',
              })),
              unit: ' %',
              digits: 1,
            }}
            note="Acierto del trabajo del medio en cada grupo, según sus autores. No son las mismas personas, así que no dice qué programa es mejor. La barra de fotos incluye trabajos retirados."
            source={fromMap}
          />
          <p className="max-w-text">
            Con personas diagnosticadas el acierto del medio es {percentage(clinical.median)}. Con fotos de internet es{' '}
            {percentage(photos.median)}, pero las revistas ya retiraron {photos.retracted} de esos {photos.works} trabajos. Sin ellos quedan{' '}
            {standingPhotos.works}, con {percentage(standingPhotos.median)}. Son muy pocos para sacar una conclusión.
          </p>
          <p className="max-w-text">
            Miramos también el tamaño. En los {sizeAndAccuracy.works} trabajos que dicen cuántas personas estudiaron y cuánto acertaron, las
            dos cifras no suben juntas: la correlación es {decimal(sizeAndAccuracy.correlation)}. Ninguno de ellos dice que usó fotos de
            internet.
          </p>
        </Section>
        <Section id="aumentada" title={SECTIONS.aumentada}>
          <p className="max-w-text">
            La realidad aumentada agrega imágenes a lo que la persona ve. {shownTrials.length} trabajos la probaron con personas.
          </p>
          <BarsChart
            block={{
              caption: `Cómo fueron las ${shownTrials.length} pruebas de realidad aumentada con personas`,
              rows: [
                { label: 'Sin grupo para comparar', value: shownTrials.filter(({ compare }) => compare === 'sin grupo').length },
                { label: 'Con grupos sorteados', value: shownTrials.filter(({ random }) => random).length },
                { label: 'Con alguna parte de IA', value: shownTrials.filter(({ ai }) => ai).length },
                { label: 'Con IA y con sorteo', value: shownTrials.filter(({ ai, random }) => ai && random).length },
              ],
            }}
            note="Un trabajo puede estar en más de una barra."
            source={fromMap}
          />
          <p className="max-w-text">
            Nuestra búsqueda dejó afuera un ensayo con sorteo de{' '}
            <Outside href="https://pubmed.ncbi.nlm.nih.gov/30907929/">gafas que reconocen gestos</Outside>, con 71 niños con autismo. Su
            resumen no usa las palabras que buscamos. Puede haber otros.
          </p>
        </Section>
        <Section id="retiros" title={SECTIONS.retiros}>
          <p className="max-w-text">
            Una revista retira un trabajo cuando sus resultados ya no son confiables o cuando rompió una regla grave.
          </p>
          <BarsChart
            block={{
              caption: 'Trabajos retirados de cada 10.000 publicados, 2005 a 2026',
              rows: [
                { label: 'Salud mental', value: each('mente') },
                { label: 'Salud mental con IA', value: each('menteIA') },
                { label: 'Salud mental con realidad virtual', value: each('virtual') },
                { label: 'Salud mental con realidad aumentada', value: each('aumentada') },
              ],
              unit: '',
              digits: 1,
            }}
            note="PubMed tarda en marcar un retiro. Por eso la cuenta real puede ser más alta."
            source={fromMap}
          />
          <p className="max-w-text">
            <strong>
              El caso más grave es la foto de la cara para detectar autismo: {MAP.faces.retracted.length} de {MAP.faces.works} trabajos
              están retirados.
            </strong>{' '}
            Es el {percent(percentOf(MAP.faces.retracted.length, MAP.faces.works))}&nbsp;%. Con tan pocos trabajos, el valor puede ir de{' '}
            {percent(low)} a {percent(high)}&nbsp;%. Contamos por qué en{' '}
            <Inside href="/investigacion/ia/conclusiones#fotos-de-autismo">nuestras conclusiones</Inside>.
          </p>
        </Section>
        <Section id="lugares" title={SECTIONS.lugares}>
          <p className="max-w-text">
            América Latina firma {latinIn(STUDIES)} de los {STUDIES.length} trabajos del mapa. En OpenAlex, un catálogo más amplio, firma{' '}
            {MAP.signed.latin} de {thousands(MAP.signed.works)}.
          </p>
          <BarsChart
            block={{
              caption: 'Países con más trabajos en OpenAlex, y Uruguay',
              rows: [
                ...MAP.signed.top.slice(0, 6).map(([code, value]) => ({ label: COUNTRIES.of(code)!, value })),
                { label: 'Uruguay', value: MAP.signed.uruguay, strong: true },
              ],
            }}
            note={`Sobre ${thousands(MAP.signed.works)} trabajos con país conocido. Uno con autores de dos países cuenta en los dos. Esta lista no pasó por nuestra lectura: incluye algunos que no son del tema.`}
            source={
              <>
                cuenta nuestra sobre <Outside href="https://openalex.org/">OpenAlex</Outside>, <Day day={MAP.checkedOn} long />.
              </>
            }
          />
          <p className="max-w-text">
            En el registro <Outside href="https://clinicaltrials.gov/">ClinicalTrials.gov</Outside> buscamos ensayos de salud mental con IA
            que mira, realidad aumentada, realidad virtual y chatbots. Ninguno de los cuatro grupos tiene un ensayo en Uruguay.
          </p>
        </Section>
        <Section id="metodo" title={SECTIONS.metodo}>
          <Bullets
            items={[
              <>
                <strong>Búsqueda.</strong> Usamos dos búsquedas en PubMed, sin límite de año ni de idioma. Las palabras exactas están abajo.
              </>,
              <>
                <strong>Lectura.</strong> Una inteligencia artificial leyó cada resumen y copió la frase que prueba cada dato. Un programa
                comprobó que esa frase está en el resumen.
              </>,
              <>
                <strong>Segunda lectura.</strong> Otra lectura, sin ver la primera, repitió {MAP.agreed.tema.read} resúmenes. El acuerdo fue
                alto: kappa {decimal(MAP.agreed.tema.kappa)} en el tema. En la forma de prueba fue {decimal(MAP.agreed.validation.kappa)},
                sobre {MAP.agreed.validation.read} de ellos. Kappa vale 1 cuando las dos lecturas coinciden siempre. Las dos las hizo una
                IA, así que pueden compartir errores.
              </>,
              <>
                <strong>Lo que queda fuera de PubMed.</strong> OpenAlex tiene {thousands(MAP.elsewhere.found)} trabajos más, sobre todo de
                ingeniería. Leímos {MAP.elsewhere.asked} elegidos al azar. {elsewhere.readings} prueban un programa, y sólo{' '}
                {elsewhere.clinical} dicen que aprendió de personas con diagnóstico.
              </>,
              <>
                <strong>Límites.</strong> Leímos resúmenes y no textos completos. No medimos la calidad de cada estudio con una escala. No
                es una revisión sistemática registrada.
              </>,
            ]}
          />
          <Details summary="Ver las búsquedas exactas">
            <div className="stack text-small wrap-anywhere" lang="en">
              <p>{MAP.queries.mind}</p>
              <p>
                AND ({MAP.queries.ai} AND {MAP.queries.seen})
              </p>
              <p>OR {MAP.queries.shown}</p>
            </div>
          </Details>
        </Section>
        <Footnote>
          Búsqueda y cuentas del <Day day={MAP.checkedOn} long />. Si encontrás un error o falta un trabajo,{' '}
          <Report about="/investigacion/ia/mapa">avisanos</Report>.
        </Footnote>
      </Columns>
    </>
  );
}
