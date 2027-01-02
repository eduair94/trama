import {
  AudioLines,
  BellRing,
  Building2,
  ClipboardCheck,
  CodeXml,
  Eye,
  Film,
  GitCompareArrows,
  LockKeyhole,
  MessageSquareText,
  PersonStanding,
  ScanFace,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { BEFORE_YES, SIGNAL_FACTS, SIGNALS, type AskedAbout, type Signal } from '@/content/schizophrenia';
import {
  BY_SIGNAL,
  CATALOGUE,
  DEVICES,
  GOALS,
  isOfProgram,
  languagesOf,
  latinNames,
  PATTERN_FILES,
  patternsAddress,
  sourceOf,
  STAGES,
  wholeText,
  WORK_KINDS,
  type PatternStudy,
} from '@/lib/schizophrenia-studies';
import { CiteFiles, resultFact, SaidList, StudyCard, TestedMark } from './ai';
import { Points } from './blocks';
import { Tally } from './figures';
import { Box, Day, Details, Entries, Inside, Outside } from './ui';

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

const SIGNAL_ICONS: Record<Signal, LucideIcon> = {
  cara: ScanFace,
  mirada: Eye,
  cuerpo: PersonStanding,
  voz: AudioLines,
  lenguaje: MessageSquareText,
};
/** What a recording is read for, each with the drawing it has in the guide and in the list. */
const Signals = ({ signals }: { signals: Signal[] }) => (
  <p className="flex flex-wrap gap-x-4 gap-y-1 text-small font-bold">
    {signals.map((key) => {
      const Icon = SIGNAL_ICONS[key];
      return (
        <span key={key} className="inline-flex items-center gap-1.5">
          <Icon aria-hidden="true" className="size-[min(1.25rem,28px)] shrink-0" strokeWidth={2} />
          {SIGNALS[key]}
        </span>
      );
    })}
  </p>
);

const MOST = Math.max(...BY_SIGNAL.map(({ works }) => works));
/** Each signal is a line that opens. Closed, what it measures and how much was studied; open, what was found. */
export const SignalList = () => (
  <ul className="space-y-2">
    {BY_SIGNAL.map(({ signal, works, programs, elsewhere }) => {
      const Icon = SIGNAL_ICONS[signal];
      const { measures, said } = SIGNAL_FACTS[signal];
      return (
        <li key={signal}>
          <Details
            id={signal}
            summary={
              <span className="min-w-0 grow">
                <span className="flex items-center gap-2.5">
                  <Icon aria-hidden="true" className="size-[min(1.5rem,32px)] shrink-0" strokeWidth={2} />
                  <h3 className="text-h3">{SIGNALS[signal]}</h3>
                </span>
                <span className="mt-1 block font-normal">{measures}</span>
                <span className="mt-2.5 block">
                  <Tally value={works} part={programs} most={MOST} />
                </span>
                <span className="mt-1.5 block text-small font-normal">
                  <strong>{works} estudios.</strong> {programs} prueban un programa, {elsewhere || 'ninguno'} con personas de otro lugar.
                </span>
              </span>
            }
          >
            <div className="stack">
              <SaidList said={said} />
              <p>
                <Inside href={patternsAddress({ senal: signal })} alone>
                  Ver los {works} estudios
                </Inside>
              </p>
            </div>
          </Details>
        </li>
      );
    })}
  </ul>
);

const ASKED: Record<AskedAbout, LucideIcon> = {
  grabaciones: Film,
  diagnostico: ClipboardCheck,
  comparacion: GitCompareArrows,
  cantidad: UsersRound,
  programa: CodeXml,
  guardado: LockKeyhole,
  aviso: BellRing,
  empresa: Building2,
};
/** What to ask whoever offers the thesis, to go through before a yes. */
export const AskFirst = () => <Points points={BEFORE_YES.map(({ about, ask, why }) => [ASKED[about], ask, why] as const)} />;

const SIGNED = 3;
const list = new Intl.ListFormat('es');
/** Who took part, as the abstract counts them. */
const whoOf = ({ patients, controls, people }: PatternStudy) =>
  patients === undefined && controls === undefined
    ? people !== undefined && `${people}`
    : [
        patients !== undefined && `${patients} ${patients === 1 ? 'paciente' : 'pacientes'}`,
        controls !== undefined && `${controls} personas de comparación`,
      ]
        .filter(Boolean)
        .join(' y ');
/** Each work with what it found and how it was tested, which is what tells how much it is worth. */
export const PatternList = ({ studies }: { studies: PatternStudy[] }) => (
  <Entries>
    {studies.map((study) => {
      const { id, title, authors, year, journal, signal, kind, goal, stage = [], device, found } = study;
      const names = authors
        .slice(0, SIGNED)
        .map((name) => name.split(',')[0])
        .join(', ');
      const spoken = languagesOf(study);
      const whole = wholeText(study);
      const countries = latinNames(study);
      const people = [whoOf(study), ...stage.map((key) => STAGES[key])].filter(Boolean).join('. ');
      const recorded = [device && `Con ${DEVICES[device]}`, spoken.length > 0 && `Habla en ${list.format(spoken)}`]
        .filter(Boolean)
        .join('. ');
      return (
        <StudyCard
          key={id}
          href={sourceOf(study)}
          title={title}
          retracted={study.retracted}
          signed={
            <>
              {names}
              {authors.length > SIGNED && ' y otros'}, {year}. {journal}.
              {countries.length > 0 && ` Firmado desde ${list.format(countries)}.`}
            </>
          }
          marks={<Signals signals={signal} />}
          found={found}
          facts={[
            ['Para qué', `${GOALS[goal]}.`],
            // A program says how it was tested, which is its kind too.
            !isOfProgram(study) && ['Tipo', `${WORK_KINDS[kind]}.`],
            people !== '' && ['Personas', `${people}.`],
            recorded !== '' && ['Grabación', `${recorded}.`],
            isOfProgram(study) && ['Prueba', <TestedMark key="tested" validation={study.validation} />],
            isOfProgram(study) && resultFact(study),
          ]}
        >
          {whole && (
            <p>
              <Outside href={whole} className="outside action">
                Leerlo entero, sin pagar
              </Outside>
            </p>
          )}
        </StudyCard>
      );
    })}
  </Entries>
);
