import { beforeEach, describe, expect, test, vi } from 'vitest';
import { GET as health } from '@/app/api/health/route';
import { POST as askFor } from '@/app/api/suscripcion/route';
import { all, get, run } from '@/lib/db';
import { closeIssues, composeIssue, issueOf } from '@/lib/newsletter';
import { confirmSubscription, deleteSubscriber, forgetUnconfirmed, isEmail, requestSubscription, subscribeProved } from '@/lib/subscribers';

const sent = vi.hoisted(() => ({ mails: [] as { to: string; html: string; text: string; headers?: Record<string, string> }[], fail: '' }));
vi.mock('nodemailer', () => ({
  default: {
    createTransport: () => ({
      sendMail: async (mail: (typeof sent.mails)[number]) => {
        if (mail.to === sent.fail) throw new Error(`550 <${mail.to}> rechazado`);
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
      expect(text).toContain('Nadie lee las respuestas');
    }
    expect(mail.headers!['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
  });
});

describe('sending', () => {
  const subscribe = (email: string) => confirmSubscription(requestSubscription(email, 'general')!);
  test('goes once to each confirmed person, and a failed one is tried again', async () => {
    add('Nota', 'normas');
    subscribe('a@example.org');
    subscribe('b@example.org');
    requestSubscription('sin-confirmar@example.org', 'general');
    closeIssues(DAY);
    sent.fail = 'b@example.org';
    // The log keeps the reason, not the address.
    expect(await sendIssues(DAY)).toEqual([`boletín ${DAY}: 1 enviados, 1 fallaron`, '550 <[correo]> rechazado']);
    sent.fail = '';
    await sendIssues(DAY);
    await sendIssues(DAY);
    expect(sent.mails.map((mail) => mail.to)).toEqual(['a@example.org', 'b@example.org']);
  });
  test('on later days it reaches who was left out, not who came after it closed nor who changed edition', async () => {
    add('Nota', 'normas');
    subscribe('a@example.org');
    subscribe('b@example.org');
    closeIssues(DAY);
    run("UPDATE issues SET created_at = '2026-12-25T10:00:00.000Z'");
    run("UPDATE subscribers SET confirmed_at = '2026-12-24T10:00:00.000Z'");
    sent.fail = 'b@example.org';
    await sendIssues(DAY);
    subscribe('tarde@example.org');
    run("UPDATE subscribers SET confirmed_at = '2026-12-25T10:00:01.000Z' WHERE email = 'tarde@example.org'");
    subscribeProved('a@example.org', 'profesional');
    sent.fail = '';
    await sendIssues(DAY);
    expect(sent.mails.map((mail) => mail.to)).toEqual(['a@example.org', 'b@example.org']);
  });
  test('who is still waiting the day after is told to the watch, and on the Friday itself is not', async () => {
    const unsent = async (at: string) => {
      vi.setSystemTime(new Date(at));
      return ((await health().json()) as { waiting: { unsent: number } }).waiting.unsent;
    };
    add('Nota', 'normas');
    subscribe('a@example.org');
    run("UPDATE subscribers SET confirmed_at = '2026-12-24T10:00:00.000Z'");
    closeIssues(DAY);
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
      expect(await unsent('2026-12-25T15:00:00Z')).toBe(0);
      expect(await unsent('2026-12-26T15:00:00Z')).toBe(1);
      await sendIssues(DAY);
      expect(await unsent('2026-12-26T15:00:00Z')).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });
  test('does nothing without mail settings', async () => {
    vi.stubEnv('SMTP_URL', '');
    expect(await sendIssues(DAY)).toEqual(['sin correo configurado, no se envía']);
  });
});

describe('asking to subscribe', () => {
  const ask = async (email: string, ip: string) => {
    const body = new URLSearchParams({ correo: email, edicion: 'general' });
    const response = await askFor(
      new Request('https://interno.local/api/suscripcion', { method: 'POST', body, headers: { 'cf-connecting-ip': ip } }),
    );
    return new URL(response.headers.get('location')!, 'https://interno.local').searchParams.get('estado');
  };
  // The counts live as long as the process: the order of these two matters.
  test('one address gets few confirmations however many visitors ask, and the answer is the same when it is subscribed', async () => {
    confirmSubscription(requestSubscription('esta@example.org', 'general')!);
    for (const email of ['ana@example.org', 'esta@example.org']) {
      const states = [];
      for (const n of [1, 2, 3, 4]) states.push(await ask(n % 2 ? email : email.toUpperCase(), `${email}-${n}`));
      expect(states, email).toEqual(['pendiente', 'pendiente', 'pendiente', 'repetido']);
    }
    expect(sent.mails.map((mail) => mail.to.toLowerCase())).toEqual(Array(3).fill('ana@example.org'));
  });
  test('confirmations leave room for the newsletter in what can be sent in a day', async () => {
    const states = [];
    for (let n = 0; n < 50; n++) states.push(await ask(`persona${n}@example.org`, `visita-${n}`));
    expect(states.filter((state) => state === 'pendiente')).toHaveLength(44);
    expect(states.at(-1)).toBe('lleno');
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
