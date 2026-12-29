import { DEPARTMENTS_MAP } from '@/content/departments';
import { addDays, daysBetween, longDate, today } from './dates';
import { all, get, now, run, transaction } from './db';
import { chosenFrom, fits, given, withFilters, type Several } from './filters';
import type { Status } from './processes';
import { list, slugify } from './text';

/* The offers of /trabajo: what one is, which are open, and how the list is narrowed. */

export const PROFESSIONS = {
  psiquiatria: 'Psiquiatría',
  psicologia: 'Psicología',
  enfermeria: 'Enfermería',
  'trabajo-social': 'Trabajo social',
  'terapia-ocupacional': 'Terapia ocupacional',
  acompanamiento: 'Acompañamiento terapéutico',
  'educacion-social': 'Educación social',
  psicomotricidad: 'Psicomotricidad',
  psicopedagogia: 'Psicopedagogía',
  otra: 'Otra profesión',
} as const;
export type Profession = keyof typeof PROFESSIONS;
export const professionKeys = Object.keys(PROFESSIONS) as [Profession, ...Profession[]];

export const JOB_KINDS = {
  atencion: 'Atención a personas',
  docencia: 'Docencia e investigación',
  gestion: 'Gestión y otras tareas',
  formacion: 'Residencias, prácticas y pasantías',
} as const;
export type JobKind = keyof typeof JOB_KINDS;
export const jobKindKeys = Object.keys(JOB_KINDS) as [JobKind, ...JobKind[]];

export const JOB_DEPARTMENTS = DEPARTMENTS_MAP.map(({ name }) => name) as [string, ...string[]];

/** What an offer says, before it has an address. */
export interface Offer {
  title: string;
  employer: string;
  summary: string;
  professions: Profession[];
  /** None: the notice does not say where. */
  departments: string[];
  kind: JobKind;
  /** Where its terms are. */
  url: string;
  /** How to apply, when an institution sent it. */
  apply: string;
  reference: string;
  published_on: string;
  closes_on: string | null;
}
export interface Job extends Offer {
  id: number;
  slug: string;
  /** Absent when an institution sent it. */
  source: string | null;
  contact: string;
  /** The first day its source answered that it no longer has it. */
  missing_since: string | null;
  state: 'waiting' | 'open' | 'hidden';
  created_at: string;
  updated_at: string;
}
type Row = Omit<Job, 'professions' | 'departments'> & { professions: string; departments: string };
const read = (row: Row): Job => ({
  ...row,
  professions: list(row.professions) as Profession[],
  departments: list(row.departments),
});

export const jobPath = ({ slug }: Pick<Job, 'slug'>) => `/trabajo/${slug}`;

/** How long an offer that does not say its last day is shown. */
const UNDATED_DAYS = 45;
/** The last day an offer is on the list. */
export const lastDay = ({ closes_on, published_on }: Pick<Offer, 'closes_on' | 'published_on'>) =>
  closes_on ?? addDays(published_on, UNDATED_DAYS);
/** Taken down where we saw it. Not on the first day: a portal may fail once, and the next look puts it back. */
export const isGone = ({ missing_since }: Pick<Job, 'missing_since'>, day = today()) => Boolean(missing_since && missing_since < day);
export const isOpen = (job: Pick<Job, 'state' | 'closes_on' | 'published_on' | 'missing_since'>, day = today()) =>
  job.state === 'open' && lastDay(job) >= day && !isGone(job, day);

const SOON_DAYS = 7;
export const statusOf = (job: Pick<Offer, 'closes_on'>, day = today()): Status =>
  !job.closes_on ? 'undated' : daysBetween(day, job.closes_on) <= SOON_DAYS ? 'soon' : 'open';
/** "Cierra hoy", "Cierra el 11 de febrero de 2027": a date, because the page may be read days after it was sent. */
export const closingOf = ({ closes_on }: Pick<Offer, 'closes_on'>, day = today()) =>
  !closes_on ? 'Sin fecha de cierre publicada' : closes_on === day ? 'Cierra hoy' : `Cierra el ${longDate(closes_on)}`;
/** The form tells an institution to leave the place empty when the work is done from anywhere; a notice may just not say it. */
export const placeOf = ({ departments, source }: Pick<Job, 'departments' | 'source'>) =>
  departments.length === JOB_DEPARTMENTS.length
    ? 'Todo el país'
    : departments.join(', ') || (source ? 'Lugar: mirá las bases' : 'A distancia');
export const professionsOf = ({ professions }: Pick<Offer, 'professions'>) => professions.map((key) => PROFESSIONS[key]).join(', ');

export interface JobFilters {
  profesion?: Several<Profession>;
  clase?: Several<JobKind>;
  donde?: Several;
}
export const jobFiltersFrom = (search: Record<string, string | string[] | undefined>): JobFilters =>
  given({
    profesion: chosenFrom(search.profesion, professionKeys),
    clase: chosenFrom(search.clase, jobKindKeys),
    donde: chosenFrom(search.donde, JOB_DEPARTMENTS),
  });
export const jobsAt = (filters: JobFilters) => withFilters('/trabajo', filters);

/** An offer that does not say where is shown to whoever asks for a place: the notice may, and it is better to look. */
export const suits = (job: Offer, { profesion, clase, donde }: JobFilters) =>
  fits(profesion, job.professions) && fits(clase, [job.kind]) && (!job.departments.length || fits(donde, job.departments));

/** The offers on the list, the one that closes first before. */
export const openJobs = (filters: JobFilters = {}, day = today()) =>
  all<Row>("SELECT * FROM jobs WHERE state = 'open' AND coalesce(closes_on, date(published_on, ?)) >= ?", `+${UNDATED_DAYS} days`, day)
    .map(read)
    .filter((job) => !isGone(job, day) && suits(job, filters))
    .sort((a, b) => lastDay(a).localeCompare(lastDay(b)) || b.id - a.id);
export const jobBySlug = (slug: string) => {
  const row = get<Row>("SELECT * FROM jobs WHERE slug = ? AND state = 'open'", slug);
  return row && read(row);
};
export const jobById = (id: number) => {
  const row = get<Row>('SELECT * FROM jobs WHERE id = ?', id);
  return row && read(row);
};
/** What institutions sent and waits for a person. */
export const waitingJobs = () => all<Row>("SELECT * FROM jobs WHERE state = 'waiting' ORDER BY id").map(read);

const address = (title: string, id: number) => `${slugify(title, 60)}-${id}`;

/** Keeps an offer and gives its number. */
export const keepJob = (
  offer: Offer,
  state: 'open' | 'waiting',
  { source = null, contact = '' }: { source?: string | null; contact?: string } = {},
) =>
  transaction(() => {
    const moment = now();
    const id = Number(
      run(
        `INSERT INTO jobs (slug, source, title, employer, summary, professions, departments, kind, url, apply, reference, published_on, closes_on, contact, state, created_at, updated_at)
         VALUES (hex(randomblob(16)), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        source,
        offer.title,
        offer.employer,
        offer.summary,
        JSON.stringify(offer.professions),
        JSON.stringify(offer.departments),
        offer.kind,
        offer.url,
        offer.apply,
        offer.reference,
        offer.published_on,
        offer.closes_on,
        contact,
        state,
        moment,
        moment,
      ).lastInsertRowid,
    );
    run('UPDATE jobs SET slug = ? WHERE id = ?', address(offer.title, id), id);
    return id;
  });

/** A person approved what an institution sent, or took an offer off the list. The days of an offer without a last one count from here. */
export const publishJob = (id: number) =>
  Number(
    run("UPDATE jobs SET state = 'open', published_on = ?, updated_at = ? WHERE id = ? AND state = 'waiting'", today(), now(), id).changes,
  ) > 0;
/** The offers of a source that a reader still sees, or that may come back, with the name the source gives them. */
export const jobsToLookAt = (source: string, day = today()) =>
  all<{ id: number; ref: string }>(
    `SELECT jobs.id, job_notices.ref FROM jobs JOIN job_notices ON job_notices.url = jobs.url
     WHERE jobs.source = ? AND job_notices.ref <> '' AND jobs.state = 'open' AND coalesce(closes_on, date(jobs.published_on, ?)) >= ?`,
    source,
    `+${UNDATED_DAYS} days`,
    day,
  );
/** A list gives more time to the offer of one of its notices: whoever looks at it must see the last day it has now. */
export const extendJob = (notice: string, closes_on: string) =>
  void run(
    'UPDATE jobs SET closes_on = ?1, updated_at = ?2 WHERE id = (SELECT job FROM job_notices WHERE url = ?3) AND closes_on < ?1',
    closes_on,
    now(),
    notice,
  );
export const noteMissing = (id: number, missing: boolean, day = today()) =>
  void run('UPDATE jobs SET missing_since = CASE WHEN ? THEN coalesce(missing_since, ?) END WHERE id = ?', missing ? 1 : 0, day, id);
export const hideJob = (id: number) =>
  Number(run("UPDATE jobs SET state = 'hidden', updated_at = ? WHERE id = ? AND state <> 'hidden'", now(), id).changes) > 0;

export interface HeldNotice {
  id: number;
  source: string;
  url: string;
  title: string;
  note: string;
}
/** Notices the model could not summarise without failing a check. */
export const heldNotices = () => all<HeldNotice>("SELECT id, source, url, title, note FROM job_notices WHERE state = 'held' ORDER BY id");
export const discardNotice = (id: number) => void run("UPDATE job_notices SET state = 'off' WHERE id = ? AND state = 'held'", id);

/** What the privacy page says is not kept: the mail of who sent an offer, after a year. */
export const forgetContacts = (before: string) =>
  Number(run("UPDATE jobs SET contact = '' WHERE contact <> '' AND created_at < ?", before).changes);
