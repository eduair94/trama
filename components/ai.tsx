import type { ReactNode } from 'react';
import type { Proposal, Step } from '@/content/ai-thesis';
import { TRIED_HOW, triedKeys, type Said, type TriedHow, type Use } from '@/content/ai-uses';
import { EVIDENCE, sourcesOf } from '@/lib/ai-evidence';
import { ABOUT, CONDITIONS, KINDS, LOOKS, MAP, MARKS, marksOf, sourceOf, STUDIES, TESTED, UNSAID, type Study } from '@/lib/ai-studies';
import type { PagePath } from '@/lib/pages';
import { decimal, thousands } from '@/lib/text';
import { Numbered, Report, WayList } from './blocks';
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
export const resultsOf = ({ accuracy, auc, sens, spec }: Pick<Study, 'accuracy' | 'auc' | 'sens' | 'spec'>) =>
  [
    accuracy !== undefined && `acierto ${percent(accuracy)}`,
    auc !== undefined && `AUC ${decimal(auc)}`,
    sens !== undefined && `sensibilidad ${percent(sens)}`,
    spec !== undefined && `especificidad ${percent(spec)}`,
  ].filter((text) => text !== false);

interface Listed {
  /** Where its original abstract is. */
  href: string;
  title: string;
  retracted?: boolean;
  /** Who signs it and where it came out. */
  signed: ReactNode;
  children: ReactNode;
}
/** A work of a list: its title, in the language it has, opens the original. */
export const StudyRow = ({ href, title, retracted, signed, children }: Listed) => (
  <Row>
    <article className="stack">
      <h2 lang="en" className="text-h3">
        <Outside href={href}>{title}</Outside>
      </h2>
      {retracted && (
        <p>
          <strong>Retirado por la revista.</strong> No uses sus resultados.
        </p>
      )}
      {children}
      <Small muted>{signed}</Small>
    </article>
  </Row>
);

export const StudyList = ({ studies }: { studies: Study[] }) => (
  <ul>
    {studies.map((study) => {
      const results = resultsOf(study);
      const marks = marksOf(study).filter((mark) => mark !== 'retirado');
      return (
        <StudyRow
          key={study.id}
          href={sourceOf(study)}
          title={study.title}
          retracted={study.retracted}
          signed={
            <>
              {study.first}
              {study.authors > 1 && ' y otros'}, {study.year}. {study.journal}.{' '}
              {[...study.condition.map((key) => CONDITIONS[key]), ...marks.map((mark) => MARKS[mark])].join('. ')}
            </>
          }
        >
          <p className="max-w-text">
            {KINDS[study.kind]}. {ABOUT[study.about]}
            {study.looks && `: ${study.looks.map((key) => LOOKS[key].toLowerCase()).join(', ')}`}.
            {study.people !== undefined && ` ${thousands(study.people)} personas.`}
            {study.about === 'vista' && study.kind === 'modelo' && ` Prueba: ${TESTED[study.validation ?? UNSAID].toLowerCase()}.`}
            {results.length > 0 && ` Resultado según sus autores: ${results.join(', ')}.`}
          </p>
        </StudyRow>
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
  ['/investigacion/ia/esquizofrenia', 'Esquizofrenia, cámaras y voz'],
] as const;
export const AiPages = ({ current }: { current: PagePath }) => (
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

/** Ideas for a thesis. Closed, the question; open, how, why here and what can stop it. */
export const ProposalList = ({ proposals }: { proposals: Proposal[] }) => (
  <ul className="space-y-2">
    {proposals.map(({ id, level, title, question, how, suits, risk }) => (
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
);

/** Steps in order, each with the study that shows why when there is one. */
export const ProvenSteps = ({ steps }: { steps: Step[] }) => (
  <Numbered
    joined
    items={steps.map(({ title, steps: todo, why }) => ({
      key: title,
      body: (
        <div className="stack">
          <h3 className="text-h3">{title}</h3>
          <Bullets items={todo} />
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
);

export interface Item {
  name: string;
  /** Its source, which is its page too. */
  from: string;
  about: string;
  facts: Record<string, ReactNode>;
}
/** Things with a name and a page of their own. In a table of four columns their words had room for two of them in a line. */
export const Items = ({ items }: { items: Item[] }) => (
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

/** A bibliography to take away, in the two formats that programs for references read. */
export const CiteFiles = ({ bib, ris }: Record<'bib' | 'ris', string>) => (
  <>
    <p>
      <Inside href={bib} alone download>
        Para Zotero, Mendeley o LaTeX (.bib)
      </Inside>
    </p>
    <p>
      <Inside href={ris} alone download>
        Para EndNote y otros (.ris)
      </Inside>
    </p>
  </>
);
