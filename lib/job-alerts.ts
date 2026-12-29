import { randomBytes } from 'node:crypto';
import { all, get, now, run } from './db';
import {
  jobKindKeys,
  JOB_DEPARTMENTS,
  openJobs,
  professionKeys,
  suits,
  type Job,
  type JobFilters,
  type JobKind,
  type Profession,
} from './jobs';

/* Who asked to be told by mail of new offers of /trabajo. */

/** What somebody wants to hear of. No kinds or no departments: any. */
export interface Wants {
  professions: Profession[];
  kinds: JobKind[];
  departments: string[];
}
/** From the answers of a form, without what no question has. */
export const wantsFrom = (professions: string[], kinds: string[], departments: string[]): Wants => ({
  professions: professionKeys.filter((key) => professions.includes(key)),
  kinds: jobKindKeys.filter((key) => kinds.includes(key)),
  departments: JOB_DEPARTMENTS.filter((name) => departments.includes(name)),
});
const filtersOf = ({ professions, kinds, departments }: Wants): JobFilters => ({
  profesion: professions,
  ...(kinds.length && { clase: kinds }),
  ...(departments.length && { donde: departments }),
});

interface Row {
  id: number;
  email: string;
  token: string;
  wants: string;
  chosen: string | null;
  confirmed_at: string | null;
  mailed_at: string | null;
}

/** Notes what was asked for and gives the key to confirm it. A change waits too: the address may be somebody else's. */
export function askForAlert(email: string, wants: Wants) {
  run(
    `INSERT INTO job_alerts (email, token, wants, created_at) VALUES (?, ?, ?, ?)
     ON CONFLICT (email) DO UPDATE SET wants = excluded.wants, created_at = excluded.created_at`,
    email.toLowerCase(),
    randomBytes(24).toString('base64url'),
    JSON.stringify(wants),
    now(),
  );
  return get<{ token: string }>('SELECT token FROM job_alerts WHERE email = ?', email.toLowerCase())!.token;
}
/** What waits to be confirmed with a key. */
export const wantsOf = (token: string) => {
  const row = get<{ wants: string }>('SELECT wants FROM job_alerts WHERE token = ?', token);
  return row && (JSON.parse(row.wants) as Wants);
};
export const confirmAlert = (token: string) =>
  Number(run('UPDATE job_alerts SET chosen = wants, confirmed_at = coalesce(confirmed_at, ?) WHERE token = ?', now(), token).changes) > 0;
/** Leaving deletes the address and what it was told: there is no list of people who left. */
export const deleteAlert = (token: string) => Number(run('DELETE FROM job_alerts WHERE token = ?', token).changes) > 0;
export const deleteAlertOf = (email: string) => void run('DELETE FROM job_alerts WHERE email = ?', email);
export const alertOf = (email: string) => {
  const row = get<Row>('SELECT * FROM job_alerts WHERE email = ? AND confirmed_at IS NOT NULL', email);
  return row && { ...(JSON.parse(row.chosen!) as Wants), since: row.confirmed_at! };
};
export const alertCount = () => get<{ n: number }>('SELECT count(*) n FROM job_alerts WHERE confirmed_at IS NOT NULL')!.n;
export const forgetUnconfirmedAlerts = (before: string) =>
  Number(run('DELETE FROM job_alerts WHERE confirmed_at IS NULL AND created_at < ?', before).changes);

export interface Due {
  id: number;
  email: string;
  token: string;
  mailed_at: string | null;
  jobs: Job[];
}
/** Who has open offers they were not told of, and had no mail since `since`. Whoever waited longest goes first. */
export function dueAlerts(since: string): Due[] {
  const jobs = openJobs();
  const told = new Set(
    all<{ alert_id: number; job_id: number }>(
      'SELECT alert_id, job_id FROM job_mails WHERE job_id IN (SELECT value FROM json_each(?))',
      JSON.stringify(jobs.map(({ id }) => id)),
    ).map(({ alert_id, job_id }) => `${alert_id} ${job_id}`),
  );
  return all<Row>(
    `SELECT * FROM job_alerts WHERE confirmed_at IS NOT NULL AND (mailed_at IS NULL OR mailed_at < ?)
     ORDER BY coalesce(mailed_at, ''), id`,
    since,
  ).flatMap(({ id, email, token, chosen, mailed_at }) => {
    const filters = filtersOf(JSON.parse(chosen!) as Wants);
    const fresh = jobs.filter((job) => !told.has(`${id} ${job.id}`) && suits(job, filters));
    return fresh.length ? [{ id, email, token, mailed_at, jobs: fresh }] : [];
  });
}
