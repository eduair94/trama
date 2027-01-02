import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AiPages, TestedLegend } from '@/components/ai';
import { HelpBox } from '@/components/blocks';
import { Filters } from '@/components/filters';
import { PatternFiles, PatternList, PATTERNS_TRAIL, PatternsWorth } from '@/components/schizophrenia';
import { Columns, Heading, Inside, Pager, Small } from '@/components/ui';
import { SIGNALS } from '@/content/schizophrenia';
import { choicesOf, type Question } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import { pageOf, type Search } from '@/lib/requests';
import {
  ALL,
  findPatterns,
  GOALS,
  PATTERN_MARKS,
  patternFilters,
  patternsAddress,
  PATTERNS_PATH,
  STAGES,
  TRIALS,
  WORK_KINDS,
  type PatternFilters,
} from '@/lib/schizophrenia-studies';
import { plural } from '@/lib/text';

const SIZE = 20;

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const search = await searchParams;
  return pageMetadata(PATTERNS_PATH, { index: !Object.keys(patternFilters(search)).length && pageOf(search.pagina) === 1 });
}

const question = (name: keyof PatternFilters, title: string, none: string, options: Record<string, string>): Question => ({
  name,
  title,
  none,
  groups: [{ options: choicesOf(options) }],
});
const QUESTIONS = [
  question('senal', 'Señal', 'Cualquiera', SIGNALS),
  question('objetivo', 'Para qué', 'Para cualquier cosa', GOALS),
  question('tipo', 'Tipo', 'Todos los tipos', WORK_KINDS),
  question('etapa', 'Etapa', 'Cualquiera', STAGES),
  question('prueba', 'Cómo se probó', 'De cualquier forma', TRIALS),
  question('marca', 'Además', 'Nada más', PATTERN_MARKS),
];

export default async function PatternStudies({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const filters = patternFilters(search);
  const studies = findPatterns(filters);
  const page = pageOf(search.pagina);
  const pages = Math.max(1, Math.ceil(studies.length / SIZE));
  // Not `notFound()`: from here it sends an empty document, blank without JavaScript.
  if (page > pages) redirect(patternsAddress(filters, pages));
  return (
    <>
      <Heading
        title="Estudios sobre esquizofrenia, cámaras, voz e inteligencia artificial"
        trail={{ ...PATTERNS_TRAIL, path: PATTERNS_PATH }}
        tone="black"
      >
        <p>
          Son {ALL.works} trabajos de todo el mundo. Cada uno dice qué midió, qué encontró y cómo se probó. El título abre el resumen
          original, casi siempre en inglés.
        </p>
        <p>
          Si estás pensando en una tesis, empezá por <Inside href="/investigacion/ia/esquizofrenia">la guía</Inside>. Un video no alcanza
          para un diagnóstico. Si buscás ayuda, mirá <Inside href="/trastornos/esquizofrenia-y-psicosis">por dónde empezar</Inside>.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <PatternFiles />
            <PatternsWorth />
            <HelpBox />
            <AiPages current={PATTERNS_PATH} />
          </>
        }
      >
        <Filters
          action={PATTERNS_PATH}
          filters={filters}
          addressOf={patternsAddress}
          search={{ label: 'Título, autor, revista o resultado', example: 'mirada, Corcoran…' }}
          questions={QUESTIONS}
        />
        <div className="stack my-4 border-t border-hair pt-4">
          <Small muted role="status">
            {plural(studies.length, 'trabajo', 'trabajos')}, del más nuevo al más antiguo.
          </Small>
          <TestedLegend />
        </div>
        {studies.length ? (
          <PatternList studies={studies.slice((page - 1) * SIZE, page * SIZE)} />
        ) : (
          <p className="max-w-text">Ningún trabajo cumple todo eso. Probá con menos filtros o con otra palabra en inglés.</p>
        )}
        <Pager page={page} pages={pages} href={(to) => patternsAddress(filters, to)} />
      </Columns>
    </>
  );
}
