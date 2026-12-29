import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { forgetOldSessions } from '@/lib/account';
import { all, db, get, run } from '@/lib/db';
import { forgetOldCopies } from '@/lib/audit';
import { forgetOldTurns } from '@/lib/daily';
import { today } from '@/lib/dates';
import { forgetUnconfirmedAlerts } from '@/lib/job-alerts';
import { forgetContacts, heldNotices, waitingJobs } from '@/lib/jobs';
import { opinionsToCheck, readOpinions } from '@/lib/opinions';
import { sourceName } from '@/lib/sources';
import { forgetUnconfirmed, UNCONFIRMED_DAYS } from '@/lib/subscribers';
import { mailReady, reasonOf, sendMail } from './mail';

const DAY = 86_400_000;
const MESSAGE_DAYS = 365;
const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString();

/** Deletes what the privacy page says is not kept. */
export async function clean() {
  const unconfirmed = forgetUnconfirmed();
  const messages = Number(run('DELETE FROM messages WHERE created_at < ?', ago(MESSAGE_DAYS)).changes);
  const sessions = forgetOldSessions();
  const copies = forgetOldCopies();
  const alerts = forgetUnconfirmedAlerts(ago(UNCONFIRMED_DAYS));
  const contacts = forgetContacts(ago(MESSAGE_DAYS));
  forgetOldTurns();
  return [
    `sesiones vencidas borradas: ${sessions}`,
    `suscripciones sin confirmar borradas: ${unconfirmed}`,
    `mensajes de más de un año borrados: ${messages}`,
    `copias de conversaciones vencidas borradas: ${copies}`,
    `avisos de trabajo sin confirmar borrados: ${alerts}`,
    `contactos de ofertas de más de un año borrados: ${contacts}`,
  ];
}

const COPIES = 14;
/** A consistent copy of the database per day, next to it. The server's own timer takes it off the machine. */
export async function backup() {
  const folder = join(process.env.TRAMA_DATA || './data', 'copias');
  mkdirSync(folder, { recursive: true });
  const file = join(folder, `trama-${today()}.sqlite`);
  if (existsSync(file)) rmSync(file);
  db().prepare('VACUUM INTO ?').run(file);
  const old = readdirSync(folder)
    .filter((name) => /^trama-\d{4}-\d\d-\d\d\.sqlite$/.test(name))
    .sort()
    .slice(0, -COPIES);
  for (const name of old) rmSync(join(folder, name));
  return [`copia ${file}, ${old.length} viejas borradas`];
}

const FAILURES_TO_REPORT = 12;
/** What a person should know: sources that stopped answering, stories held by the checks, unread messages and opinions. */
export function pendingForPerson() {
  const sources = all<{ id: string; error: string }>('SELECT id, error FROM sources WHERE failures >= ? ORDER BY id', FAILURES_TO_REPORT);
  const count = (sql: string) => get<{ n: number }>(sql)?.n ?? 0;
  const held = count("SELECT count(*) n FROM stories WHERE status = 'held'");
  const messages = count('SELECT count(*) n FROM messages WHERE done_at IS NULL');
  const opinions = opinionsToCheck().length;
  const offers = waitingJobs().length;
  const notices = heldNotices().length;
  return [
    ...sources.map((source) => `${sourceName(source.id)} no responde: ${source.error}`),
    ...(held ? [`Notas frenadas por los controles: ${held}`] : []),
    ...(messages ? [`Mensajes sin leer: ${messages}`] : []),
    ...(offers ? [`Ofertas de trabajo para aprobar: ${offers}`] : []),
    ...(notices ? [`Avisos de trabajo frenados por los controles: ${notices}`] : []),
    ...(opinions ? [`Opiniones de Trustpilot sin leer: ${opinions}`] : []),
  ];
}

export async function alert() {
  await readOpinions();
  const lines = pendingForPerson();
  const to = process.env.ALERT_MAIL_TO;
  if (lines.length && to && mailReady()) {
    const text = `${lines.join('\n')}\n\nPanel: ${process.env.SITE_URL}/revision`;
    const told = await sendMail({
      to,
      subject: `Trama: ${lines.length} cosas para mirar`,
      text,
      html: `<pre style="font:16px/1.5 sans-serif;white-space:pre-wrap">${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>`,
    }).then(
      () => 'avisado por correo',
      (error) => `no salió el correo: ${reasonOf(error)}`,
    );
    lines.push(told);
  }
  return lines.length ? lines : ['nada pendiente'];
}
