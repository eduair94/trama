import { beforeEach, describe, expect, test, vi } from 'vitest';
import { all, get, run } from '@/lib/db';
import { closeIssues, composeIssue, issueOf } from '@/lib/newsletter';
import { confirmSubscription, deleteSubscriber, forgetUnconfirmed, isEmail, requestSubscription } from '@/lib/subscribers';

const sent = vi.hoisted(() => ({ mails: [] as { to: string; html: string; text: string; headers?: Record<string, string> }[], fail: '' }));
vi.mock('nodemailer', () => ({
  default: {
    createTransport: () => ({
      sendMail: async (mail: (typeof sent.mails)[number]) => {
        if (mail.to === sent.fail) throw new Error('rechazado');
        sent.mails.push(mail);
      },
    }),
  },
}));
const { sendIssues, renderIssue } = await import('@/pipeline/newsletter');

const DAY = '2026-12-25';
const add = (title: string, topic: string, weight = 1, day = '2026-12-22') =>
  run(
    `INSERT INTO stories (slug, title, summary, topic, weight, status, happened_on, created_at, updated_at) VALUES (?, ?, 'Resumen <b>', ?, ?, 'published', ?, '', '')`,
    title.toLowerCase().replace(/ /g, '-'),
    title,
    topic,
    weight,
    day,
  );
beforeEach(() => {
  for (const table of ['deliveries', 'subscribers', 'issues', 'stories']) run(`DELETE FROM ${table}`);
  sent.mails.length = 0;
  sent.fail = '';
  vi.stubEnv('SMTP_URL', 'smtp://127.0.0.1:2525');
  vi.stubEnv('MAIL_FROM', 'Trama <boletin@example.org>');
});

describe('an issue', () => {
  test('opens with the weightiest note of the week and leaves out other weeks', () => {
    add('Nota chica', 'comunidad');
    add('Nota grande', 'normas', 3);
    add('Nota vieja', 'normas', 3, '2026-12-10');
    add('Estudio', 'investigacion', 3);
    const general = composeIssue('general', DAY)!;
    expect(general.subject).toBe('Nota grande');
    expect(general.content.sections.flatMap((section) => section.stories.map((story) => story.title))).toEqual([
      'Nota grande',
      'Nota chica',
    ]);
    const pro = composeIssue('profesional', DAY)!;
    expect(pro.content.sections.map((section) => section.title)).toEqual(['Atención y normas', 'Investigación']);
  });
  test('is closed once, and a week without notes has none', () => {
    expect(closeIssues(DAY).every((line) => line.includes('sin notas'))).toBe(true);
    add('Nota', 'normas');
    closeIssues(DAY);
    add('Llegó tarde', 'normas', 3);
    closeIssues(DAY);
    expect(issueOf(DAY, 'general')!.subject).toBe('Nota');
    expect(all('SELECT id FROM issues')).toHaveLength(2);
  });
  test('escapes its text and carries help, unsubscribe and the notice', () => {
    add('Nota', 'normas');
    closeIssues(DAY);
    const mail = renderIssue(issueOf(DAY, 'general')!, 'abc');
    expect(mail.html).toContain('Resumen &lt;b&gt;');
    for (const text of [mail.html, mail.text]) {
      expect(text).toContain('0800 0767');
      expect(text).toContain('/boletin/baja?t=abc');
      expect(text).toContain('Todavía no lo revisa un profesional');
    }
    expect(mail.headers!['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
  });
});

describe('sending', () => {
  const subscribe = (email: string) => confirmSubscription(requestSubscription(email, 'general')!);
  test('goes once to each confirmed person, and a failed one is tried again', async () => {
    add('Nota', 'normas');
    closeIssues(DAY);
    subscribe('a@example.org');
    subscribe('b@example.org');
    requestSubscription('sin-confirmar@example.org', 'general');
    sent.fail = 'b@example.org';
    expect(await sendIssues(DAY)).toEqual([`boletín ${DAY}: 1 enviados, 1 fallaron`]);
    sent.fail = '';
    await sendIssues(DAY);
    await sendIssues(DAY);
    expect(sent.mails.map((mail) => mail.to)).toEqual(['a@example.org', 'b@example.org']);
  });
  test('does nothing without mail settings', async () => {
    vi.stubEnv('SMTP_URL', '');
    expect(await sendIssues(DAY)).toEqual(['sin correo configurado, no se envía']);
  });
});

describe('subscribers', () => {
  test('one address is one person, and asking again does not reveal it is there', () => {
    const token = requestSubscription('Ana@Example.org', 'general')!;
    expect(requestSubscription('ana@example.org', 'profesional')).toBe(token);
    confirmSubscription(token);
    expect(requestSubscription('ana@example.org', 'general')).toBeUndefined();
    expect(get('SELECT count(*) n FROM subscribers')).toEqual({ n: 1 });
  });
  test('leaving deletes the address and an unconfirmed one is forgotten in a week', () => {
    const token = requestSubscription('a@example.org', 'general')!;
    expect(deleteSubscriber('otro')).toBe(false);
    expect(deleteSubscriber(token)).toBe(true);
    requestSubscription('b@example.org', 'general');
    run('UPDATE subscribers SET created_at = ?', '2026-01-01T00:00:00.000Z');
    expect(forgetUnconfirmed()).toBe(1);
  });
  test('addresses that could break a header are refused', () => {
    expect(['a@b.uy', 'ana.perez+x@mail.com.uy'].every(isEmail)).toBe(true);
    expect(['a@b', 'a b@c.uy', 'a@b.uy\nBcc: x@y.z', 'a@b.uy,c@d.uy', 'Ana <a@b.uy>'].some(isEmail)).toBe(false);
  });
});
