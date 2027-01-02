import { AI_TRAIL, AiPages, Items, ProposalList, ProvenSteps, SaidList } from '@/components/ai';
import { HelpBox, PageIndex, Report, Unknowns } from '@/components/blocks';
import { Snippet } from '@/components/copy';
import { PatternFiles } from '@/components/schizophrenia';
import { Table } from '@/components/table';
import { Box, Bullets, Columns, Day, Details, Footnote, Heading, Inside, JsonLd, Row, Section, Sources } from '@/components/ui';
import {
  AT_RISK,
  BEFORE_YES,
  NEARBY,
  NOT_READY,
  RECORDING,
  RECORDING_LAW,
  SCHIZOPHRENIA_ADVICE,
  SCHIZOPHRENIA_CHECKED_ON,
  SCHIZOPHRENIA_DATASETS,
  SCHIZOPHRENIA_IDEAS,
  SCHIZOPHRENIA_UNKNOWNS,
  SIGNAL_FACTS,
  SIGNALS,
  SPEECH_IN_SPANISH,
  TOGETHER,
  TRAPS,
} from '@/content/schizophrenia';
import { sourcesOf } from '@/lib/ai-evidence';
import { staticMetadata } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';
import {
  ALL,
  BY_SIGNAL,
  CATALOGUE,
  GUIDE_PATH,
  LATIN_COUNT,
  PATTERN_STUDIES,
  PATTERNS_PATH,
  PATTERNS_TOOL,
  patternsAddress,
  TOGETHER_COUNT,
  WITH_IMAGE,
} from '@/lib/schizophrenia-studies';
import { EXAMPLE, inPeople, outcomeOf } from '@/lib/screening';
import { absolute } from '@/lib/site';
import { patternsData } from '@/lib/structured';
import { decimal, thousands } from '@/lib/text';

export const metadata = staticMetadata(GUIDE_PATH);

const YEARS = PATTERN_STUDIES.map(({ year }) => year);
const DATA = patternsData({
  description: PAGES[PATTERNS_PATH].description,
  from: Math.min(...YEARS),
  to: Math.max(...YEARS),
  modified: CATALOGUE.checkedOn,
});
const SECTIONS = {
  'en-corto': 'En corto',
  'antes-de-aceptar': 'Si te ofrecieron esta tesis, qué preguntar',
  ideas: 'Qué tesis haríamos',
  senales: 'Qué puede medir una grabación',
  enganos: 'Qué puede engañar al programa',
  grabar: 'Cómo grabar',
  datos: 'Qué datos ya existen',
  cerca: 'Qué se hizo en Uruguay y en la región',
  permisos: 'Qué permisos hacen falta',
  conectar: 'Consultar los estudios desde una IA o un programa',
  metodo: 'Cómo armamos la lista',
} as const;

/** A program about as good as the ones of the studies, used where few people have what it looks for. */
const TRIED = { sensitivity: 80, specificity: 83 };
const IN_A_HUNDRED = 1;
const warnings = inPeople(outcomeOf(TRIED, IN_A_HUNDRED));
const CALCULATOR = `/investigacion/ia/resultado-positivo?sensibilidad=${TRIED.sensitivity}&especificidad=${TRIED.specificity}&frecuencia=${IN_A_HUNDRED}`;

const ASK = [
  '¿Qué estudios detectan esquizofrenia por la mirada y se probaron con personas de otro lugar?',
  'Buscame estudios del habla en español en personas con psicosis.',
  '¿Qué trabajos hablan del efecto de los remedios en la mirada?',
];

export default function SchizophreniaGuide() {
  return (
    <>
      <JsonLd data={DATA} />
      <Heading
        title="Detectar esquizofrenia con cámaras, voz e inteligencia artificial"
        trail={{ ...AI_TRAIL, path: GUIDE_PATH }}
        tone="black"
      >
        <p>Una guía para quien piensa en una tesis: qué se investigó, qué puede salir mal, qué preguntar antes y con qué datos empezar.</p>
        <p>Un video no alcanza para un diagnóstico. Lo hace un profesional que habla con la persona y conoce su historia.</p>
      </Heading>
      <Columns
        first={<PageIndex sections={SECTIONS} />}
        aside={
          <>
            <PatternFiles />
            <HelpBox />
            <Box title="Si buscás ayuda y no una tesis">
              <p>
                <Inside href="/trastornos/esquizofrenia-y-psicosis" alone>
                  Esquizofrenia y psicosis: por dónde empezar
                </Inside>
              </p>
            </Box>
            <AiPages current={GUIDE_PATH} />
          </>
        }
      >
        <Section id="en-corto" title={SECTIONS['en-corto']}>
          <Bullets
            items={[
              `Encontramos ${ALL.works} estudios. De ellos, ${ALL.programs} prueban un programa. Sólo ${ALL.elsewhere} dicen en su resumen que lo probaron con personas de otro lugar.`,
              `Una cámara también graba sonido. ${TOGETHER_COUNT} estudios juntan la imagen con la voz o con las palabras.`,
              'El remedio, la edad o el lugar de la grabación pueden engañar al programa.',
              'Lo que más falta no es otro programa. Falta probar bien los que ya existen y saber qué los engaña.',
            ]}
          />
          <SaidList said={[NOT_READY]} />
          <p>
            <Inside href={PATTERNS_PATH} alone strong>
              Ver los {ALL.works} estudios, uno por uno
            </Inside>
          </p>
        </Section>
        <Section id="antes-de-aceptar" title={SECTIONS['antes-de-aceptar']}>
          <p className="max-w-text">Hacé estas preguntas antes de decir que sí. Son un consejo nuestro.</p>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {BEFORE_YES.map(({ ask, why }) => (
              <Row key={ask} compact>
                <h3 className="text-h3">{ask}</h3>
                <p>{why}</p>
              </Row>
            ))}
          </ul>
        </Section>
        <Section id="ideas" title={SECTIONS.ideas}>
          <Bullets items={SCHIZOPHRENIA_ADVICE} />
          <ProposalList proposals={SCHIZOPHRENIA_IDEAS} />
          <p className="max-w-text">
            Los pasos, la cantidad de personas y una bibliografía sobre método están en{' '}
            <Inside href="/investigacion/ia/tesis">la guía general para una tesis</Inside>.
          </p>
        </Section>
        <Section id="senales" title={SECTIONS.senales}>
          <Table
            caption="Estudios que encontramos, según lo que miden"
            columns={[
              { label: 'Señal', text: true },
              { label: 'Estudios' },
              { label: 'Prueban un programa' },
              { label: 'Con personas de otro lugar' },
            ]}
            rows={BY_SIGNAL.map(({ signal, works, programs, elsewhere }) => [SIGNALS[signal], works, programs, elsewhere])}
          />
          <p className="max-w-text">
            Un estudio puede medir más de una señal. {WITH_IMAGE.works} miden algo que se ve. Abrí cada señal para saber qué se encontró.
          </p>
          <ul className="space-y-2">
            {BY_SIGNAL.map(({ signal, works }) => (
              <li key={signal}>
                <Details
                  id={signal}
                  summary={
                    <span>
                      <h3 className="text-h3">{SIGNALS[signal]}</h3>
                      <span className="mt-1 block font-normal">{SIGNAL_FACTS[signal].measures}</span>
                    </span>
                  }
                >
                  <div className="stack">
                    <SaidList said={SIGNAL_FACTS[signal].said} />
                    <p>
                      <Inside href={patternsAddress({ senal: signal })} alone>
                        Ver los {works} estudios
                      </Inside>
                    </p>
                  </div>
                </Details>
              </li>
            ))}
          </ul>
          <SaidList said={TOGETHER} />
          <p>
            <Inside href={patternsAddress({ marca: 'juntas' })} alone>
              Ver los {TOGETHER_COUNT} que juntan imagen y habla
            </Inside>
          </p>
        </Section>
        <Section id="enganos" title={SECTIONS.enganos}>
          <p className="max-w-text">
            Un programa puede acertar por un motivo que no es el trastorno. Abrí cada motivo para ver un estudio que lo muestra o que corre
            ese riesgo.
          </p>
          <ul className="space-y-2">
            {TRAPS.map(({ title, said, avoid }) => (
              <li key={title}>
                <Details
                  summary={
                    <span>
                      <h3 className="text-h3">{title}</h3>
                      <span className="mt-1 block font-normal">{avoid}</span>
                    </span>
                  }
                >
                  <p className="max-w-text">{said.text}</p>
                  <Sources sources={sourcesOf(said.from)} />
                </Details>
              </li>
            ))}
          </ul>
          <h3 className="text-h3">Aunque acierte, la mayoría de los avisos puede estar mal</h3>
          <p className="max-w-text">
            Supongamos un programa con {TRIED.sensitivity} % de sensibilidad y {TRIED.specificity} % de especificidad. Lo usamos con{' '}
            {thousands(EXAMPLE)} personas, y {warnings.found + warnings.missed} tienen el trastorno. Daría {warnings.warned} avisos, y sólo{' '}
            {warnings.found} serían correctos.
          </p>
          <p>
            <Inside href={CALCULATOR} alone>
              Cambiar los números en la calculadora
            </Inside>
          </p>
          <SaidList said={[AT_RISK]} />
        </Section>
        <Section id="grabar" title={SECTIONS.grabar}>
          <p className="max-w-text">
            AMP SCZ es un proyecto de varios países que graba entrevistas a personas en riesgo de psicosis. Su protocolo es público. Los
            pasos son un consejo nuestro. Debajo de casi todos está lo que hace ese proyecto.
          </p>
          <ProvenSteps steps={RECORDING} />
          <p className="max-w-text">
            Para medir la cara y la voz hay <Inside href="/investigacion/ia/tesis#datos">programas sin costo</Inside>. Leé el permiso de
            cada uno.
          </p>
        </Section>
        <Section id="datos" title={SECTIONS.datos}>
          <Items
            items={SCHIZOPHRENIA_DATASETS.map(({ name, has, access, flaw, from }) => ({
              name,
              from,
              about: has,
              facts: { Acceso: access, Defecto: flaw },
            }))}
          />
          <SaidList said={[SPEECH_IN_SPANISH]} />
        </Section>
        <Section id="cerca" title={SECTIONS.cerca}>
          <SaidList said={NEARBY} />
          <p>
            <Inside href={patternsAddress({ marca: 'america-latina' })} alone>
              Ver los {LATIN_COUNT} estudios firmados desde América Latina
            </Inside>
          </p>
        </Section>
        <Section id="permisos" title={SECTIONS.permisos}>
          <SaidList said={RECORDING_LAW} />
          <p>
            <Inside href="/investigacion/ia/tesis#permisos" alone>
              Comité de ética, registro y los demás permisos, paso a paso
            </Inside>
          </p>
        </Section>
        <Section id="conectar" title={SECTIONS.conectar}>
          <p className="max-w-text">
            Claude, ChatGPT y otros asistentes pueden buscar en esta lista y leer esta guía. Es gratis y no pide clave. Conectá esta
            dirección como servidor MCP:
          </p>
          <Snippet text={absolute('/mcp')} />
          <p className="max-w-text">Después preguntale, por ejemplo:</p>
          <Bullets items={ASK} />
          <p className="max-w-text">La consulta se llama {PATTERNS_TOOL.name}. Desde un programa propio, la misma lista sale en JSON:</p>
          <Snippet text={`curl '${absolute(`/api/v1/${PATTERNS_TOOL.path}?${PATTERNS_TOOL.example}`)}'`} />
          <p>
            <Inside href="/desarrolladores" alone>
              Cómo conectar cada asistente, paso a paso
            </Inside>
          </p>
          <Box title="In English" tone="wash" level={3}>
            <p lang="en">
              Open catalogue of {ALL.works} studies on detecting schizophrenia, or the risk of psychosis, from video, eye movements, body
              movement, voice and language with artificial intelligence. Free CSV, BibTeX and RIS files, a JSON API and an MCP server. Each
              study links to PubMed and says how it was tested. Abstracts were read by an AI, not by a specialist.
            </p>
          </Box>
        </Section>
        <Section id="metodo" title={SECTIONS.metodo}>
          <Bullets
            items={[
              <>
                <strong>Búsqueda.</strong> Buscamos en PubMed el <Day day={CATALOGUE.checkedOn} long />, sin límite de año ni de idioma.
                Aparecieron {thousands(CATALOGUE.found)} trabajos.
              </>,
              <>
                <strong>Lectura.</strong> Una inteligencia artificial leyó los resúmenes y eligió los que miden la cara, la mirada, el
                cuerpo, la voz o las palabras con un programa. Un programa quitó cada cifra que no estaba en el resumen.
              </>,
              <>
                <strong>Segunda lectura.</strong> Otra IA repitió {CATALOGUE.agreed.in.read} trabajos sin ver la primera respuesta.
                Coincidieron en el {CATALOGUE.agreed.in.same} % sobre si entraba en la lista (kappa {decimal(CATALOGUE.agreed.in.kappa)}).
                Kappa vale 1 cuando las dos lecturas coinciden siempre.
              </>,
              <>
                <strong>Límites.</strong> Abrimos el texto completo de unos pocos estudios, para revisar una cifra. No medimos la calidad de
                cada uno. No es una revisión sistemática. Agregamos a mano algunos trabajos que la búsqueda no encontró.
              </>,
            ]}
          />
          <Details summary="Ver las búsquedas exactas">
            <div className="stack text-small wrap-anywhere" lang="en">
              <p>{CATALOGUE.queries.illness}</p>
              <p>AND {CATALOGUE.queries.program}</p>
              <p>AND ({Object.values(CATALOGUE.queries.signals).join(' OR ')})</p>
            </div>
          </Details>
        </Section>
        <Unknowns items={SCHIZOPHRENIA_UNKNOWNS} />
        <Footnote>
          Leímos estas fuentes el <Day day={SCHIZOPHRENIA_CHECKED_ON} long />. Una inteligencia artificial buscó los estudios, los leyó y
          escribió esta página. Ningún docente ni especialista la revisó. Si investigás este tema y cambiarías algo,{' '}
          <Report about={GUIDE_PATH}>escribinos</Report>.
        </Footnote>
      </Columns>
    </>
  );
}
