import { SIGNALS } from '@/content/schizophrenia';
import { UNSAID } from '@/lib/ai-studies';
import {
  CATALOGUE,
  DEVICES,
  GOALS,
  isOfProgram,
  languagesOf,
  latinNames,
  PATTERN_FILES,
  sourceOf,
  STAGES,
  TRIALS,
  wholeText,
  WORK_KINDS,
  type PatternStudy,
} from '@/lib/schizophrenia-studies';
import { CiteFiles, resultsOf, StudyRow } from './ai';
import { Box, Day, Inside, Outside } from './ui';

export const PATTERNS_TRAIL = { section: '/investigacion/ia/esquizofrenia', label: 'Esquizofrenia, cámaras y voz' } as const;

/** The whole list, to work with it somewhere else. */
export const PatternFiles = () => (
  <Box title="Llevate los estudios">
    <p>
      <Inside href={PATTERN_FILES.csv} alone download>
        Para Excel (.csv)
      </Inside>
    </p>
    <CiteFiles bib={PATTERN_FILES.bib} ris={PATTERN_FILES.ris} />
    <p>Compará cada cita con el original antes de entregar.</p>
  </Box>
);
/** What the list is worth, beside everything that is counted in it. */
export const PatternsWorth = () => (
  <Box title="Qué valor tiene esta lista" tone="wash">
    <p>
      Buscamos en PubMed el <Day day={CATALOGUE.checkedOn} long />. Una inteligencia artificial leyó los resúmenes. Del texto completo
      revisamos sólo unas cifras.
    </p>
    <p>Ningún especialista la revisó. «El resumen no lo dice» no prueba que el estudio no lo hizo.</p>
    <p>
      <Inside href="/investigacion/ia/esquizofrenia#metodo" alone>
        Cómo la armamos
      </Inside>
    </p>
  </Box>
);

const SIGNED = 3;
/** Each work with what it found and how it was tested, which is what tells how much it is worth. */
export const PatternList = ({ studies }: { studies: PatternStudy[] }) => (
  <ul>
    {studies.map((study) => {
      const { id, title, authors, year, journal, signal, kind, goal, stage = [], patients, controls, people, device, found } = study;
      const names = authors
        .slice(0, SIGNED)
        .map((name) => name.split(',')[0])
        .join(', ');
      const took = [
        patients !== undefined && `${patients} ${patients === 1 ? 'paciente' : 'pacientes'}`,
        controls !== undefined && `${controls} personas de comparación`,
      ].filter(Boolean);
      const results = resultsOf(study);
      const spoken = languagesOf(study);
      const whole = wholeText(study);
      const countries = latinNames(study);
      return (
        <StudyRow
          key={id}
          href={sourceOf(study)}
          title={title}
          retracted={study.retracted}
          signed={
            <>
              {names}
              {authors.length > SIGNED && ' y otros'}, {year}. {journal}.
              {countries.length > 0 && ` Firmado desde ${new Intl.ListFormat('es').format(countries)}.`}
            </>
          }
        >
          {found && <p className="max-w-text">{found}</p>}
          <p className="max-w-text">
            <strong>{signal.map((key) => SIGNALS[key]).join(', ')}.</strong> {WORK_KINDS[kind]}. {GOALS[goal]}.
            {stage.length > 0 && ` ${stage.map((key) => STAGES[key]).join(', ')}.`}
            {took.length > 0 ? ` ${took.join(' y ')}.` : people !== undefined && ` ${people} personas.`}
            {spoken.length > 0 && ` Habla en ${new Intl.ListFormat('es').format(spoken)}.`}
            {device && ` Con ${DEVICES[device]}.`}
          </p>
          {isOfProgram(study) && (
            <p className="max-w-text">
              <strong>Cómo se probó:</strong> {TRIALS[study.validation ?? UNSAID].toLowerCase()}.
              {results.length > 0 && ` Según sus autores: ${results.join(', ')}.`}
            </p>
          )}
          {whole && (
            <p>
              <Outside href={whole}>Leerlo entero, sin pagar</Outside>
            </p>
          )}
        </StudyRow>
      );
    })}
  </ul>
);
