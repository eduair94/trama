import { addDays, today } from '@/lib/dates';
import { all, get, now, run } from '@/lib/db';
import { keepJob, type Offer } from '@/lib/jobs';
import { closeIssues } from '@/lib/newsletter';
import { topicKeys, TOPICS, type Treatment } from '@/lib/site';
import { fromFolder, loadArticles } from '@/pipeline/articles';
import { saveItem } from '@/pipeline/collect';
import { keep } from '@/pipeline/passages';
import { applyVerdicts } from '@/pipeline/triage';
import { save } from '@/pipeline/write';

/** Made-up stories, enough to fill every kind of page: `npm run e2e` looks at them in a browser. */
if (!process.env.TRAMA_DATA?.includes('e2e')) throw new Error('TRAMA_DATA tiene que ser una carpeta de prueba (con «e2e» en el nombre)');
// `opinions.spec.ts` begins before anybody approved one.
run('DELETE FROM opinions');
if (get<{ n: number }>('SELECT count(*) n FROM stories')!.n) process.exit(0);

const TITLES = [
  'El MSP pide a ASSE un plan para reorganizar la atención en los hospitales generales',
  'Publican el decreto que fija plazos para la consulta con especialistas',
  'Presentan un protocolo de prevención del suicidio para puertas de emergencia',
  'Vecinos de Salto abren un espacio de encuentro y piden un lugar propio',
  'El gremio médico reclama más psiquiatras fuera de Montevideo',
  'Un estudio de la Udelar describe la espera para la primera consulta en salud mental',
  'Llamado a licenciados en Psicología para trabajar en Tacuarembó',
  'Curso gratuito sobre atención de adolescentes, con inscripción abierta',
];
TITLES.concat(
  TITLES.map((title) => `${title}, segunda parte`),
  TITLES.map((title) => `${title}, tercera parte`),
).forEach((title, index) => {
  const topic = topicKeys[index % topicKeys.length]!;
  const day = addDays(today(), -Math.floor(index / 4));
  const body = `${TOPICS[topic].label}. ${'La institución informó que el plan empieza en marzo y alcanza a todo el país. '.repeat(4)}`;
  for (const source of index === 5 ? ['pubmed'] : index % 3 ? ['msp'] : ['msp', 'parlamento'])
    saveItem(source, { url: `https://example.org/${source}/${index}`, title, excerpt: body, body, published: `${day}T12:00:00.000Z` });
  const items = all<{ id: number; source: string; title: string; excerpt: string; body: string; published_at: string; published: string }>(
    "SELECT *, published_at AS published FROM items WHERE state = 'new' ORDER BY id",
  );
  const process = ['vilardebo', null, 'prevencion-suicidio', null][index % 4]!;
  const verdict = { keep: true, why: '', topic, process, same_story: null, weight: 1 + (index % 3) };
  const id = applyVerdicts(
    items,
    items.map((_, n) => ({ ...verdict, n: n + 1, same_item: n ? 1 : null })),
    new Set(),
  ).get(1)!;
  const quote = 'el plan empieza en marzo y alcanza a todo el país';
  save(
    id,
    items,
    {
      title,
      summary: 'La medida alcanza a los dos sistemas de atención. Todavía no se sabe qué presupuesto va a tener.',
      plain: ['El ministerio presentó el plan con las instituciones.', 'Va a empezar en marzo.'],
      pro: ['La norma fija circuitos de derivación y responsables por departamento.', 'No indica cómo se financia.'],
      unknowns: index % 2 ? [] : ['Con qué presupuesto se hace.'],
      disagreement: index % 5 ? '' : 'El ministerio dice que empieza en marzo. El gremio dice que todavía no hay fecha.',
      claims: [
        { text: 'El plan empieza en marzo.', quote, source: 1 },
        { text: 'Alcanza a todo el país.', quote, source: items.length },
      ],
    },
    'published',
    '',
    index % 4 === 2 ? ['suicidio'] : [],
    items.length,
  );
  // One kind stays empty, so that page is looked at too.
  const treatment = (['cobertura', 'indicacion'] as Treatment[])[index - 8];
  if (treatment) run('UPDATE stories SET treatment = ? WHERE id = ?', treatment, id);
  if (index === 1) run('UPDATE stories SET reviewed_at = ? WHERE id = ?', now(), id);
});
console.log(closeIssues(today()).join('\n'));

// One page of /temas with every kind of block. It passes the checks, or the tests stop here.
const loaded = await loadArticles(fromFolder('e2e/temas'));
if (loaded.some((line) => line.includes('NO SE PUBLICA'))) throw new Error(loaded.join('\n'));

// Two messages that wait for an answer (e2e/review.spec.ts): the panel must not mix them up.
for (const name of ['ana', 'beto'])
  run(
    "INSERT INTO messages (kind, about, body, reply_to, created_at) VALUES ('otro', '', ?, ?, ?)",
    `Hola, soy ${name} y tengo una duda.`,
    `${name}@example.org`,
    now(),
  );

// Offers of every kind of closing day; the last one waits for a person (e2e/jobs.spec.ts).
const offers: [string, Partial<Offer>, string | null][] = [
  ['Profesor o profesora adjunta en Psicología Clínica', { kind: 'docencia', closes_on: addDays(today(), 60) }, 'empleo-impo'],
  ['Psiquiatra para una policlínica en Artigas', { professions: ['psiquiatria'], departments: ['Artigas'] }, 'empleo-smu'],
  ['Trabajadora o trabajador social para un centro de drogas', { professions: ['trabajo-social'], closes_on: null }, 'empleo-jnd'],
  ['Psicóloga o psicólogo para atender a distancia', { apply: 'Mandá tu currículum a rrhh@example.org' }, null],
  ['Enfermera o enfermero para una sala que ya cerró', { closes_on: addDays(today(), -3) }, 'empleo-msp'],
];
for (const [index, [title, more, source]] of offers.entries())
  keepJob(
    {
      title,
      employer: 'Institución de prueba',
      summary: 'Un puesto de 20 horas por semana. Se pide título habilitado y experiencia en salud mental.',
      professions: ['psicologia'],
      departments: [],
      kind: 'atencion',
      url: `https://example.org/llamado/${index}`,
      apply: '',
      reference: source ? `${index + 1}/2026` : '',
      published_on: today(),
      closes_on: addDays(today(), 5),
      ...more,
    },
    'open',
    { source },
  );

// What the job `index` leaves (e2e/open.spec.ts): one page is enough to know that it was read.
keep('/guia', 'prueba', {
  title: 'Derechos y trámites',
  pieces: [{ heading: 'Internación involuntaria', anchor: 'familia', text: 'La firman dos médicos del servicio.', sources: [] }],
});
