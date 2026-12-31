import { NATIONAL_LINE } from '@/content/help';
import { longDate, shortDate, today } from '@/lib/dates';
import { now, run } from '@/lib/db';
import { EDITIONS, fridayOf, issueOf, undelivered, type Issue, type Undelivered } from '@/lib/newsletter';
import { STATUSES } from '@/lib/processes';
import { postalAddress } from '@/lib/settings';
import { absolute, SITE } from '@/lib/site';
import { deliver, mailReady, type Mail } from './mail';

export const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const SANS = "font-family:Rambla,'Trebuchet MS',sans-serif";
const DISCLAIMER =
  'Escrito con IA a partir de fuentes enlazadas, con controles automáticos. Todavía no lo revisa un profesional de la salud.';

export const ANSWER = 'Para escribirnos o avisar un error, respondé a este correo.';

/** Who writes, and where they receive paper mail. */
export const signature = () => [`Responsable: ${SITE.responsible}`, postalAddress()].filter(Boolean).join('. ') + '.';

/** The outer frame every mail shares. */
export function frame(title: string, preview: string, body: string, foot: string) {
  return `<!doctype html><html lang="es-UY"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><title>${escape(title)}</title></head>
<body style="margin:0;background:#f1f5fb;color:#141a2e;font:17px/1.55 Georgia,serif"><div style="display:none">${escape(preview)}</div>
<div style="max-width:640px;margin:0 auto;padding:20px 12px"><div style="border:3px solid #141a2e;background:#ffffff">${body}
<div style="background:#ffc933;border-top:3px solid #141a2e;padding:18px 24px"><h2 style="${SANS};font-size:20px;margin:0 0 6px">Si necesitás hablar</h2><p style="margin:0">${NATIONAL_LINE.number}, o ${NATIONAL_LINE.mobile} desde el celular. ${NATIONAL_LINE.terms}</p></div></div>
<div style="${SANS};font-size:14px;color:#475069;padding:16px 4px">${foot}</div></div></body></html>`;
}

const unsubscribePage = (token: string) => absolute(`/boletin/baja?t=${token}`);

export function renderIssue(issue: Issue, token: string): Omit<Mail, 'to'> {
  const link = (path: string, text: string) => `<a href="${absolute(path)}" style="color:#1443ad">${escape(text)}</a>`;
  const { sections, deadlines } = issue.content;
  const html = [
    `<div style="background:#1443ad;color:#f7faff;padding:22px 24px"><p style="${SANS};font-size:15px;margin:0 0 8px">Trama, ${longDate(issue.day)}. ${EDITIONS[issue.edition]}</p><h1 style="${SANS};font-size:27px;line-height:1.15;margin:0">${escape(issue.subject)}</h1></div><div style="padding:8px 24px 20px">`,
    ...sections.map(
      (section) =>
        `<h2 style="${SANS};font-size:22px;margin:22px 0 4px">${escape(section.title)}</h2>` +
        section.stories
          .map(
            (story) =>
              `<h3 style="${SANS};font-size:18px;line-height:1.25;margin:16px 0 4px">${link(`/noticias/${story.slug}`, story.title)}</h3><p style="margin:0">${escape(story.summary)}</p>`,
          )
          .join(''),
    ),
    deadlines.length ? `<h2 style="${SANS};font-size:22px;margin:26px 0 4px">Plazos que miramos</h2>` : '',
    ...deadlines.map(
      (entry) =>
        `<p style="margin:12px 0 0"><strong>${shortDate(entry.date)}${entry.estimated ? ' (estimada)' : ''}.</strong> ${link(`/seguimiento/${entry.process}`, entry.title)}. ${STATUSES[entry.status]}.</p>`,
    ),
    '</div>',
  ].join('');
  const text = [
    `Trama, ${longDate(issue.day)}. ${EDITIONS[issue.edition]}`,
    ...sections.flatMap((section) => [
      '',
      section.title.toUpperCase(),
      ...section.stories.flatMap((story) => ['', story.title, story.summary, absolute(`/noticias/${story.slug}`)]),
    ]),
    ...(deadlines.length
      ? [
          '',
          'PLAZOS QUE MIRAMOS',
          ...deadlines.map(
            (entry) => `${shortDate(entry.date)}${entry.estimated ? ' (estimada)' : ''}: ${entry.title}. ${STATUSES[entry.status]}.`,
          ),
        ]
      : []),
    '',
    `Si necesitás hablar: ${NATIONAL_LINE.number}, o ${NATIONAL_LINE.mobile} desde el celular. ${NATIONAL_LINE.terms}`,
    '',
    DISCLAIMER,
    ANSWER,
    signature(),
    `Darme de baja: ${unsubscribePage(token)}`,
  ].join('\n');
  const foot = `<p style="margin:0 0 8px">${DISCLAIMER} ${ANSWER}</p><p style="margin:0">${escape(signature())} Recibís esto porque confirmaste tu suscripción. <a href="${unsubscribePage(token)}" style="color:#1443ad">Darme de baja</a>.</p>`;
  return {
    subject: issue.subject,
    html: frame(issue.subject, sections[0]?.stories[0]?.summary ?? '', html, foot),
    text,
    headers: { 'List-Unsubscribe': `<${absolute(`/api/baja?t=${token}`)}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  };
}

const NEWSLETTER = {
  path: '/boletin/confirmar',
  asked: 'Alguien pidió recibir el boletín semanal de Trama en este correo.',
  button: 'Confirmar suscripción',
  subject: 'Confirmá tu suscripción a Trama',
  otherwise: 'borramos el correo a los 7 días.',
};
/** The mail that proves that an address belongs to who typed it, for the newsletter unless told otherwise. */
export function renderConfirmation(token: string, { path, asked, button, subject, otherwise } = NEWSLETTER): Omit<Mail, 'to'> {
  const url = absolute(`${path}?t=${token}`);
  const body = `<div style="padding:22px 24px"><h1 style="${SANS};font-size:26px;margin:0 0 12px">${escape(subject)}</h1><p>${escape(asked)} Si fuiste vos, confirmalo:</p><p><a href="${url}" style="${SANS};display:inline-block;background:#1443ad;color:#ffffff;padding:12px 20px;font-weight:bold">${escape(button)}</a></p><p>Si no fuiste vos, no hagas nada: ${escape(otherwise)}</p></div>`;
  return {
    subject,
    html: frame(subject, 'Un paso y listo.', body, `${ANSWER} ${escape(signature())}`),
    text: `${asked} Si fuiste vos, confirmalo acá:\n${url}\n\nSi no fuiste vos, no hagas nada: ${otherwise}\n\n${ANSWER}\n${signature()}`,
  };
}

/** What a person answers from the review panel to a message of the contact form. */
export function renderReply(body: string, title = 'Respuesta a tu mensaje a Trama'): Omit<Mail, 'to'> {
  const paragraphs = escape(body)
    .split(/\n\s*\n/)
    .map((part) => `<p>${part.replace(/\n/g, '<br>')}</p>`)
    .join('');
  return {
    from: `${SITE.name} <${SITE.mail}>`,
    subject: title,
    html: frame(
      title,
      '',
      `<div style="padding:8px 24px">${paragraphs}</div>`,
      `Si querés seguir la conversación, respondé a este correo. ${SITE.url}`,
    ),
    text: `${body}\n\n${SITE.name}, ${SITE.url}\n\nSi necesitás hablar: ${NATIONAL_LINE.number}, o ${NATIONAL_LINE.mobile} desde el celular. ${NATIONAL_LINE.terms}`,
  };
}

/**
 * Sends this week's issue to whoever has not had it. The provider's free plan stops at 100 mails a day: the daily job runs
 * this again for the rest.
 */
export async function sendIssues(day = fridayOf(today())) {
  if (!mailReady()) return ['sin correo configurado, no se envía'];
  const issueFor = (person: Undelivered) => issueOf(day, person.edition)!;
  return deliver(`boletín ${day}`, undelivered(day), {
    // Read again: whoever left while this runs is no longer there.
    note: (person) =>
      run(
        'INSERT OR IGNORE INTO deliveries (issue_id, subscriber_id, sent_at) SELECT ?, id, ? FROM subscribers WHERE id = ?',
        issueFor(person).id,
        now(),
        person.id,
      ).changes > 0,
    compose: (person) => ({ to: person.email, ...renderIssue(issueFor(person), person.token) }),
    undo: (person) => run('DELETE FROM deliveries WHERE issue_id = ? AND subscriber_id = ?', issueFor(person).id, person.id),
  });
}
