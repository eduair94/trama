import { takeTurn } from '@/lib/daily';
import { now, run, transaction } from '@/lib/db';
import { dueAlerts, type Due } from '@/lib/job-alerts';
import { closingOf, jobPath, placeOf } from '@/lib/jobs';
import { absolute } from '@/lib/site';
import { clip, plural } from '@/lib/text';
import { deliver, mailReady, type Mail } from './mail';
import { ANSWER, escape, frame, renderConfirmation, SANS, signature } from './newsletter';
import { isWakingHour, startOfDay } from './notify';

/** Of the 100 mails a day of the provider: the newsletter and the confirmations need their part. Whoever is left out goes first tomorrow. */
const PER_DAY = 40;
/** Offers written out in a mail; the rest are one press away. */
const SHOWN = 10;

const DISCLAIMER = 'Un programa resume cada aviso con IA y puede equivocarse: antes de anotarte, confirmá todo en las bases.';

export const renderAlertConfirmation = (token: string) =>
  renderConfirmation(token, {
    path: '/trabajo/confirmar',
    asked: 'Alguien pidió recibir en este correo avisos de ofertas de trabajo en salud mental, o cambiar los que ya recibe.',
    button: 'Ver y confirmar',
    subject: 'Confirmá tus avisos de trabajo',
    otherwise: 'sin tu confirmación no cambia nada, y no te vamos a escribir por este pedido.',
  });

export function renderOffers({ token, jobs }: Pick<Due, 'token' | 'jobs'>): Omit<Mail, 'to'> {
  const [first] = jobs;
  const subject = jobs.length === 1 ? clip(first!.title, 90) : `${plural(jobs.length, 'oferta', 'ofertas')} de trabajo en salud mental`;
  const shown = jobs.slice(0, SHOWN);
  const more = jobs.length - shown.length;
  const link = (path: string, text: string) => `<a href="${absolute(path)}" style="color:#1443ad">${escape(text)}</a>`;
  const leave = absolute(`/trabajo/baja?t=${token}`);
  const body = [
    `<div style="background:#1443ad;color:#f7faff;padding:22px 24px"><p style="${SANS};font-size:15px;margin:0 0 8px">Trama, avisos de trabajo</p><h1 style="${SANS};font-size:27px;line-height:1.15;margin:0">${escape(subject)}</h1></div><div style="padding:8px 24px 20px">`,
    ...shown.map(
      (job) =>
        `<h2 style="${SANS};font-size:19px;line-height:1.25;margin:20px 0 4px">${link(jobPath(job), job.title)}</h2><p style="margin:0">${escape(job.employer)}. ${escape(placeOf(job))}.</p><p style="margin:0"><strong>${closingOf(job)}.</strong></p><p style="margin:4px 0 0">${escape(job.summary)}</p>`,
    ),
    more ? `<p style="margin:22px 0 0">${link('/trabajo', `Hay ${more} más en la lista`)}</p>` : '',
    '</div>',
  ].join('');
  return {
    subject,
    html: frame(
      subject,
      `${first!.employer}. ${closingOf(first!)}.`,
      body,
      `<p style="margin:0 0 8px">${DISCLAIMER} ${ANSWER}</p><p style="margin:0">${escape(signature())} Recibís esto porque pediste avisos de trabajo. <a href="${absolute('/trabajo#avisos')}" style="color:#1443ad">Cambiar lo que recibo</a>. <a href="${leave}" style="color:#1443ad">Darme de baja</a>.</p>`,
    ),
    text: [
      'Trama, avisos de trabajo',
      ...shown.flatMap((job) => [
        '',
        job.title,
        `${job.employer}. ${placeOf(job)}.`,
        `${closingOf(job)}.`,
        job.summary,
        absolute(jobPath(job)),
      ]),
      ...(more ? ['', `Hay ${more} más en la lista: ${absolute('/trabajo')}`] : []),
      '',
      DISCLAIMER,
      ANSWER,
      signature(),
      `Cambiar lo que recibo: ${absolute('/trabajo#avisos')}`,
      `Darme de baja: ${leave}`,
    ].join('\n'),
    headers: { 'List-Unsubscribe': `<${absolute(`/api/trabajo/baja?t=${token}`)}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  };
}

/**
 * Tells whoever asked for it of the offers they have not heard of: at most one mail a day, from 9 to 21, and none when there
 * is nothing. Whoever has just confirmed gets the ones that are open.
 */
export async function sendOffers(time = new Date()) {
  if (!mailReady()) return ['avisos de trabajo: sin correo configurado'];
  if (!isWakingHour(time)) return ['avisos de trabajo: fuera de hora'];
  return deliver('avisos de trabajo', dueAlerts(startOfDay(time)), {
    note: (person) =>
      takeTurn('ofertas', PER_DAY) &&
      transaction(() => {
        // Read again: whoever left while this runs is no longer there.
        const taken = run('UPDATE job_alerts SET mailed_at = ? WHERE id = ? AND mailed_at IS ?', now(), person.id, person.mailed_at);
        if (!taken.changes) return false;
        for (const job of person.jobs)
          run('INSERT OR IGNORE INTO job_mails (alert_id, job_id, sent_at) VALUES (?, ?, ?)', person.id, job.id, now());
        return true;
      }),
    compose: (person) => ({ to: person.email, ...renderOffers(person) }),
    // Told of nothing, and asked again tomorrow: an address that always says no would take the turns of the others.
    undo: (person) => {
      for (const job of person.jobs) run('DELETE FROM job_mails WHERE alert_id = ? AND job_id = ?', person.id, job.id);
    },
  });
}
