import type { ReactNode } from 'react';
import { TRIED_HOW, triedKeys, type Said, type TriedHow, type Use } from '@/content/ai-uses';
import { sourcesOf } from '@/lib/ai-evidence';
import { ABOUT, CONDITIONS, KINDS, LOOKS, MAP, MARKS, marksOf, sourceOf, STUDIES, TESTED, UNSAID, type Study } from '@/lib/ai-studies';
import { decimal, thousands } from '@/lib/text';
import { Report, WayList } from './blocks';
import { StepsMark } from './practice';
import { Box, Bullets, Day, Details, Inside, Outside, Row, Small, Sources } from './ui';

export const AI_TRAIL = { section: '/investigacion/ia', label: 'IA en salud mental' } as const;

/** What the map is and is not, beside every page that shows a figure of it. */
export const MapBox = ({ children }: { children?: ReactNode }) => (
  <Box title="Qué valor tiene este mapa" tone="wash">
    <p>
      Clasificamos {thousands(STUDIES.length)} trabajos de PubMed. Hicimos la búsqueda el <Day day={MAP.checkedOn} long />.
    </p>
    <p>
      <strong>Leímos los resúmenes, no los textos completos.</strong> «El resumen no lo dice» no prueba que el estudio no lo hizo.
    </p>
    <p>
      <strong>La lectura la hizo una inteligencia artificial.</strong> Ningún especialista la revisó. Puede tener errores:{' '}
      <Report about="/investigacion/ia/mapa">avisanos</Report>.
    </p>
    {children}
    <p>
      <Inside href="/investigacion/ia/mapa#metodo" alone>
        Cómo lo hicimos
      </Inside>
    </p>
  </Box>
);

const percent = (value: number) => `${decimal(value, Number.isInteger(value) ? 0 : 1)}\u00a0%`;
/** What the abstract says of its results, as its authors call it. */
const resultsOf = ({ accuracy, auc, sens, spec }: Study) =>
  [
    accuracy !== undefined && `acierto ${percent(accuracy)}`,
    auc !== undefined && `AUC ${decimal(auc)}`,
    sens !== undefined && `sensibilidad ${percent(sens)}`,
    spec !== undefined && `especificidad ${percent(spec)}`,
  ].filter((text) => text !== false);

export const StudyList = ({ studies }: { studies: Study[] }) => (
  <ul>
    {studies.map((study) => {
      const results = resultsOf(study);
      const marks = marksOf(study).filter((mark) => mark !== 'retirado');
      return (
        <Row key={study.id}>
          <article className="stack">
            <h2 lang="en" className="text-h3">
              <Outside href={sourceOf(study)}>{study.title}</Outside>
            </h2>
            {study.retracted && (
              <p>
                <strong>Retirado por la revista.</strong> No uses sus resultados.
              </p>
            )}
            <p className="max-w-text">
              {KINDS[study.kind]}. {ABOUT[study.about]}
              {study.looks && `: ${study.looks.map((key) => LOOKS[key].toLowerCase()).join(', ')}`}.
              {study.people !== undefined && ` ${thousands(study.people)} personas.`}
              {study.about === 'vista' && study.kind === 'modelo' && ` Prueba: ${TESTED[study.validation ?? UNSAID].toLowerCase()}.`}
              {results.length > 0 && ` Resultado según sus autores: ${results.join(', ')}.`}
            </p>
            <Small muted>
              {study.first}
              {study.authors > 1 && ' y otros'}, {study.year}. {study.journal}.{' '}
              {[...study.condition.map((key) => CONDITIONS[key]), ...marks.map((mark) => MARKS[mark])].join('. ')}
            </Small>
          </article>
        </Row>
      );
    })}
  </ul>
);

/** The other pages of the hub, in the side column of each one. */
export const AI_PAGES = [
  ['/investigacion/ia', 'Qué puede y qué no puede la IA'],
  ['/investigacion/ia/usos', 'Uso por uso, con sus pruebas'],
  ['/investigacion/ia/antes-de-usar', 'Antes de usar una herramienta'],
  ['/investigacion/ia/resultado-positivo', 'Qué significa un resultado positivo'],
  ['/investigacion/ia/mapa', 'El mapa de lo publicado'],
  ['/investigacion/ia/conclusiones', 'Nuestras conclusiones'],
  ['/investigacion/ia/tesis', 'Hacer una tesis en Uruguay'],
  ['/investigacion/ia/estudios', 'Buscar un estudio'],
] as const;
export const AiPages = ({ current }: { current: (typeof AI_PAGES)[number][0] }) => (
  <nav aria-label="IA en salud mental">
    <Box title="IA en salud mental">
      <WayList ways={AI_PAGES.filter(([href]) => href !== current)} />
    </Box>
  </nav>
);

/** How a use was tried. The words beside the steps say it: nobody has to count them. */
export const TriedMark = ({ tried }: { tried: TriedHow }) => (
  <StepsMark filled={triedKeys.indexOf(tried)} of={triedKeys.length - 1}>
    {TRIED_HOW[tried].label}
  </StepsMark>
);
export const TriedLegend = () => (
  <dl className="space-y-3">
    {triedKeys.toReversed().map((tried) => (
      <div key={tried}>
        <dt>
          <TriedMark tried={tried} />
        </dt>
        <dd>{TRIED_HOW[tried].means}</dd>
      </div>
    ))}
  </dl>
);

/** What the sources say, each sentence with the ones that prove it. */
export const SaidList = ({ said }: { said: Said[] }) => (
  <ul>
    {said.map(({ text, from }) => (
      <Row key={text} compact>
        <p className="max-w-text">{text}</p>
        <Sources sources={sourcesOf(from)} />
      </Row>
    ))}
  </ul>
);

/** One use. Closed, what is known; open, what proves it, what does not and what follows for each reader. */
const UseFold = ({ use: { id, title, tried, short, shows, limits, team, person } }: { use: Use }) => (
  <Details
    id={id}
    summary={
      <span>
        <h3 className="text-h3">{title}</h3>
        <span className="mt-1.5 block">
          <TriedMark tried={tried} />
        </span>
        <span className="mt-1.5 block font-normal">{short}</span>
      </span>
    }
  >
    <div className="space-y-5">
      <div>
        <h4 className="mb-2 font-bold">Qué se encontró</h4>
        <SaidList said={shows} />
      </div>
      <div>
        <h4 className="mb-2 font-bold">Qué no se sabe</h4>
        <Bullets items={limits} />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Box title="Si trabajás en salud mental" tone="wash" level={4}>
          <p>{team}</p>
        </Box>
        <Box title="Si es para vos o tu familia" tone="wash" level={4}>
          <p>{person}</p>
        </Box>
      </div>
    </div>
  </Details>
);
export const UseList = ({ uses }: { uses: Use[] }) => (
  <ul className="space-y-2">
    {uses.map((use) => (
      <li key={use.id}>
        <UseFold use={use} />
      </li>
    ))}
  </ul>
);
