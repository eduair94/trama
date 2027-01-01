import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fetchJson, patiently } from './http';

/*
 * Tells when there may be something new for `content/novelties.ts`, which a person writes. It looks at four public lists
 * about mental health: medicines and devices of the FDA, medicines of the EMA, and trials with a site in Uruguay. What was
 * already seen is in `content/novelties-seen.json`. `.github/workflows/references.yml` runs it every week: a line that
 * starts with REVISAR turns that run red, until somebody reads what it names and commits the file this job leaves.
 * The ministry's norms are not here: the job `collect` reads them, and each one becomes a story.
 */
const FILE = 'content/novelties-seen.json';

/** What a list says today: the name of each thing, and what would make it news if it changed. */
export type Seen = Record<string, string>;

const FDA = 'https://api.fda.gov';
const INDICATIONS = [
  'schizophrenia',
  'bipolar',
  'major depressive',
  'postpartum depression',
  'attention-deficit',
  'anxiety disorder',
  'obsessive compulsive',
  'insomnia',
  'dementia',
  'tardive dyskinesia',
  "alzheimer's",
  'opioid dependence',
  'opioid use disorder',
  // Alone, "smoking cessation" is also in the leaflet of every medicine for blood pressure.
  'aid to smoking cessation',
  'alcohol dependence',
  'autistic disorder',
  'binge-eating',
  'posttraumatic stress',
];
interface Application {
  application_number: string;
  products?: { brand_name?: string }[];
  submissions?: {
    submission_type: string;
    submission_number: string;
    submission_status?: string;
    submission_status_date?: string;
    submission_class_code?: string;
  }[];
}
/** The last approval that changes what a medicine is for: the first one, or a new use. New labels and factories are not news. */
export function lastApproval({ application_number, products = [], submissions = [] }: Application): [string, string] | undefined {
  const [last] = submissions
    .filter(
      ({ submission_type: type, submission_status: status, submission_class_code: kind }) =>
        status === 'AP' && (type === 'ORIG' || kind === 'EFFICACY'),
    )
    .sort((a, b) => (b.submission_status_date ?? '').localeCompare(a.submission_status_date ?? ''));
  if (!last) return undefined;
  return [
    `FDA ${application_number} ${products[0]?.brand_name ?? ''}`.trim(),
    `${last.submission_status_date} ${last.submission_type}-${last.submission_number}`,
  ];
}
const inGroups = <T>(items: T[], size: number) =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, n) => items.slice(n * size, (n + 1) * size));
const ask = <T>(url: string) => patiently(() => fetchJson<T>(url));

/** The most answers the FDA gives to one question. All the indications in one question have more, and it cut 27 medicines without a word. */
const MOST = 1000;
async function applicationsFor(indication: string) {
  const search = encodeURIComponent(`indications_and_usage:"${indication}"`);
  const { results } = await ask<{ results: { term: string }[] }>(
    `${FDA}/drug/label.json?search=${search}&count=openfda.application_number.exact&limit=${MOST}`,
  );
  if (results.length >= MOST) throw new Error(`la lista de "${indication}" vino cortada`);
  return results.map(({ term }) => term);
}
async function medicinesOfFda(): Promise<Seen> {
  const every = new Set((await Promise.all(INDICATIONS.map(applicationsFor))).flat());
  // Without the generics, which are hundreds.
  const numbers = [...every].filter((number) => /^(?:NDA|BLA)\d/.test(number));
  const found: [string, string][] = [];
  for (const some of inGroups(numbers, 50)) {
    const query = encodeURIComponent(`application_number:(${some.join(' OR ')})`);
    const page = await ask<{ results: Application[] }>(`${FDA}/drug/drugsfda.json?search=${query}&limit=100`);
    found.push(...page.results.map(lastApproval).filter((one) => one !== undefined));
  }
  return Object.fromEntries(found);
}

/** Magnetic stimulation, for depression and for post-traumatic stress, nerve stimulation and apps with a prescription. */
const DEVICE_KINDS = ['OBP', 'SIG', 'SHX', 'SAP'];
/** Electrical stimulation for depression at home: those need a full approval, which is another list. */
const FULL_APPROVAL = 'JXK';
interface Approved {
  pma_number: string;
  trade_name: string;
  decision_date: string;
  supplement_number?: string;
}
/** Only the first approval of each one: what follows are changes to its parts. */
export const firstApprovals = (results: Approved[]): Seen =>
  Object.fromEntries(
    results.filter((one) => !one.supplement_number).map((one) => [`FDA ${one.pma_number} ${one.trade_name}`, one.decision_date]),
  );
async function devicesOfFda(): Promise<Seen> {
  const search = encodeURIComponent(`product_code:(${DEVICE_KINDS.join(' OR ')}) AND decision_date:[20250101 TO 20991231]`);
  const { results } = await ask<{ results: { k_number: string; device_name: string; decision_date: string }[] }>(
    `${FDA}/device/510k.json?search=${search}&limit=${MOST}`,
  );
  const approved = await ask<{ results: Approved[] }>(`${FDA}/device/pma.json?search=product_code:${FULL_APPROVAL}&limit=${MOST}`);
  if (Math.max(results.length, approved.results.length) >= MOST) throw new Error('vino cortada');
  return {
    ...Object.fromEntries(results.map((one) => [`FDA ${one.k_number} ${one.device_name}`, one.decision_date])),
    ...firstApprovals(approved.results),
  };
}

const MIND =
  /schizophren|depressi|bipolar|psychotic|attention deficit|alzheimer|dementia|opioid-related|alcohol|sleep initiation|anxiety|autis|tobacco|smoking|tardive|stress disorders/i;
interface European {
  category: string;
  name_of_medicine: string;
  ema_product_number: string;
  medicine_status: string;
  therapeutic_area_mesh?: string;
  generic?: string;
}
export const ofTheMind = (medicines: European[]): Seen =>
  Object.fromEntries(
    medicines
      .filter(({ category, generic, therapeutic_area_mesh: area }) => category === 'Human' && generic !== 'Yes' && MIND.test(area ?? ''))
      // With its number: a medicine that was refused and asked for again is there twice with the same name.
      .map((one) => [`EMA ${one.name_of_medicine} ${one.ema_product_number}`, one.medicine_status]),
  );
const medicinesOfEma = async () =>
  ofTheMind(
    (await ask<{ data: European[] }>('https://www.ema.europa.eu/en/documents/report/medicines-output-medicines_json-report_en.json')).data,
  );

interface Study {
  protocolSection: { identificationModule: { nctId: string; briefTitle: string }; statusModule: { overallStatus: string } };
}
const CONDITIONS =
  'mental disorder OR depression OR schizophrenia OR bipolar OR psychosis OR anxiety OR dementia OR autism OR ADHD OR addiction OR suicide OR insomnia';
async function trialsInUruguay(): Promise<Seen> {
  const { studies } = await ask<{ studies: Study[] }>(
    `https://clinicaltrials.gov/api/v2/studies?query.locn=Uruguay&query.cond=${encodeURIComponent(CONDITIONS)}&fields=NCTId,BriefTitle,OverallStatus&pageSize=1000`,
  );
  return Object.fromEntries(
    studies.map(({ protocolSection: { identificationModule: study, statusModule } }) => [
      `Ensayo ${study.nctId} ${study.briefTitle}`,
      statusModule.overallStatus,
    ]),
  );
}

const LISTS: Record<string, () => Promise<Seen>> = {
  'medicamentos de la FDA': medicinesOfFda,
  'equipos de la FDA': devicesOfFda,
  'medicamentos de la EMA': medicinesOfEma,
  'ensayos en Uruguay': trialsInUruguay,
};

/** What a person has to read: what is not in the file, and what says something else there. */
export const newIn = (known: Seen, read: Seen) =>
  Object.entries(read).flatMap(([name, says]) => {
    if (known[name] === says) return [];
    return [`REVISAR ${name}: ${known[name] ? `decía ${known[name]} y ahora ${says}` : `es nuevo, ${says}`}`];
  });

export async function novelties() {
  const known = existsSync(FILE) ? (JSON.parse(readFileSync(FILE, 'utf8')) as Seen) : {};
  const lines: string[] = [];
  const all = { ...known };
  await Promise.all(
    Object.entries(LISTS).map(async ([name, read]) => {
      try {
        const found = await read();
        // A list that comes empty is one that changed its shape, not one without medicines.
        if (!Object.keys(found).length) throw new Error('vino vacía');
        lines.push(...newIn(known, found), `${name}: ${Object.keys(found).length} leídos`);
        Object.assign(all, found);
      } catch (error) {
        lines.push(`REVISAR ${name}: no se pudo leer (${(error as Error).message})`);
      }
    }),
  );
  writeFileSync(FILE, `${JSON.stringify(Object.fromEntries(Object.entries(all).sort(([a], [b]) => a.localeCompare(b, 'en'))), null, 2)}\n`);
  return lines.some((line) => line.startsWith('REVISAR'))
    ? [...lines, 'Si algo cambia un tratamiento, va en content/novelties.ts. Después guardá content/novelties-seen.json']
    : lines;
}
