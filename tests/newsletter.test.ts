import { beforeEach, describe, expect, test, vi } from 'vitest';
import { PROCESSES } from '@/content/processes';
import { GET as health } from '@/app/api/health/route';
import { POST as askFor } from '@/app/api/suscripcion/route';
import { forgetOldTurns } from '@/lib/daily';
import { all, get, run } from '@/lib/db';
import { closeIssues, composeIssue, issueOf } from '@/lib/newsletter';
import { deadlines, lastDayOf } from '@/lib/processes';
import {
  confirmSubscription,
  deleteSubscriber,
  forgetUnconfirmed,
  inboxOf,
  isEmail,
  requestSubscription,
  subscribeProved,
} from '@/lib/subscribers';

/** Made up: what is in the real list changes every week. */
const entry = vi.hoisted(() => (slug: string, where: string, url = `https://example.org/${slug}`, addedOn = '2027-01-01') => ({
  slug,
  where,
  addedOn,
  date: '2026-09-25',
  kind: 'norma',
  title: `Novedad ${slug}`,
  what: 'Qué se decidió.',
  care: 'Su límite.',
  sources: [{ name: 'Fuente', url }],
}));
vi.mock('@/content/novelties', () => ({
  NOVELTIES: [
    ...['a', 'b', 'c', 'd'].map((slug) => entry(slug, 'uruguay')),
    entry('z', 'exterior'),
    entry('norma', 'uruguay', 'https://example.org/ordenanza', '2027-01-20'),
  ],
}));
const sent = vi.hoisted(() => ({
  mails: [] as { to: string; html: string; text: string; headers?: Record<string, string> }[],
  fail: '',
  cut: false,
  down: false,
  during: undefined as (() => void) | undefined,
}));
vi.mock('nodemailer', () => ({
  default: {
    createTransport: () => ({
      verify: async () => {
        if (sent.down) throw Object.assign(new Error('Connection timeout'), { code: 'ETIMEDOUT' });
      },
      sendMail: async (mail: (typeof sent.mails)[number]) => {
        // As nodemailer tells a server that says no.
        if (mail.to === sent.fail) throw Object.assign(new Error(`450 <${mail.to}> rechazado`), { responseCode: 450 });
        sent.mails.push(mail);
        sent.during?.();
        // The server took it and the connection went down before its answer.
        if (sent.cut) throw Object.assign(new Error('Connection closed unexpectedly'), { code: 'ECONNECTION' });
      },
    }),
  },
}));
const { sendIssues, renderConfirmation, renderIssue } = await import('@/pipeline/newsletter');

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
  for (const table of ['deliveries', 'subscribers', 'issues', 'items', 'stories', 'day_counts']) run(`DELETE FROM ${table}`);
  sent.mails.length = 0;
  sent.fail = '';
  sent.cut = false;
  sent.down = false;
  sent.during = undefined;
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
  test('tells professionals once what was decided about a treatment, with the novelties that came in that week', () => {
    const titles = (day: string) =>
      composeIssue('profesional', day)!.content.sections.map((section) => section.stories.map(({ title }) => title));
    // What comes from the list makes no issue by itself, so a week without stories has nobody waiting for one.
    expect(composeIssue('profesional', '2027-01-08')).toBeUndefined();
    add('Nota', 'normas', 3, '2027-01-05');
    add('Cobertura nueva', 'normas', 2, '2027-01-05');
    run("UPDATE stories SET treatment = 'cobertura' WHERE slug = 'cobertura-nueva'");
    const { sections } = composeIssue('profesional', '2027-01-08')!.content;
    expect(sections.map(({ title }) => title)).toEqual(['Atención y normas', 'Tratamientos y tecnología']);
    expect(sections[0]!.stories.map(({ title }) => title)).toEqual(['Nota']);
    const [story, ...novelties] = sections[1]!.stories;
    expect(story!.title).toBe('Cobertura nueva');
    expect(novelties.map(({ title }) => title)).toEqual(['Novedad a', 'Novedad b', 'Novedad c', 'Novedad z']);
    expect(novelties[0]!.summary).toBe('Uruguay, 25 set 2026. Qué se decidió. Su límite.');
    expect(JSON.stringify(composeIssue('general', '2027-01-08'))).not.toContain('/profesionales/novedades');
    closeIssues('2027-01-08');
    const mail = renderIssue(issueOf('2027-01-08', 'profesional')!, 'abc');
    for (const half of [mail.html, mail.text]) {
      expect(half).toContain(`/profesionales/novedades#${novelties[0]!.slug}`);
      expect(half).toContain('/noticias/cobertura-nueva');
      expect(half).not.toContain(`/noticias/${novelties[0]!.slug}`);
    }
    // The next one tells what did not fit, and the one after nothing: an issue that is closed is not told twice.
    add('Otra', 'normas', 1, '2027-01-14');
    expect(titles('2027-01-15')).toEqual([['Otra'], ['Novedad d']]);
    closeIssues('2027-01-15');
    add('Tercera', 'trabajo', 1, '2027-01-21');
    expect(titles('2027-01-22')).toEqual([['Novedad norma'], ['Tercera']]);
    // A story names the issue, also when an entry of the list comes first.
    expect(composeIssue('profesional', '2027-01-22')!.subject).toBe('Tercera');
    // The norm that was also read as a story is told once.
    add('La ordenanza', 'normas', 1, '2027-01-21');
    run("UPDATE stories SET treatment = 'cobertura' WHERE slug = 'la-ordenanza'");
    run(
      `INSERT INTO items (source, url, title, published_at, seen_at, story_id)
       SELECT 'msp', 'https://example.org/ordenanza', 'Ordenanza', '2027-01-21', '', id FROM stories WHERE slug = 'la-ordenanza'`,
    );
    expect(titles('2027-01-22')).toEqual([['La ordenanza'], ['Tercera']]);
  });
  test('loses no decision about a treatment in a week with several', () => {
    for (const n of [1, 2, 3, 4, 5]) add(`Decisión ${n}`, 'normas', 1, '2027-01-05');
    run("UPDATE stories SET treatment = 'cobertura'");
    const { sections } = composeIssue('profesional', '2027-01-08')!.content;
    expect(sections[0]!.stories.filter(({ href }) => !href)).toHaveLength(5);
  });
  test('names the deadline that comes next, however many are over', () => {
    // The first Friday of 2027: everything promised "for 2026" is over, and ASSE's plan is due in six days.
    add('Nota', 'normas', 1, '2026-12-31');
    const told = composeIssue('general', '2027-01-01')!.content.deadlines;
    const near = deadlines(PROCESSES, '2027-01-01').filter(
      ({ status, milestone }) => status !== 'late' && lastDayOf(milestone.date) <= '2027-02-15',
    );
    expect(told.map(({ title }) => title).slice(0, near.length)).toEqual(near.map(({ milestone }) => milestone.title));
    expect(told.length).toBeLessThanOrEqual(5);
    // A date that Trama worked out is never told as one that somebody published, in either half of the mail.
    closeIssues('2027-01-01');
    const issue = issueOf('2027-01-01', 'general')!;
    issue.content.deadlines = [{ ...told[0]!, date: '2027-01-07', estimated: true }];
    const mail = renderIssue(issue, 'abc');
    for (const half of [mail.html, mail.text]) expect(half).toContain('7 ene 2027 (estimada)');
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
      expect(text).toContain('respondé a este correo');
    }
    expect(mail.headers!['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
  });
  test('every mail shows the postal address of the mail secret, and nothing in its place without one', () => {
    add('Nota', 'normas');
    closeIssues(DAY);
    const mails = () => [renderIssue(issueOf(DAY, 'general')!, 'abc'), renderConfirmation('abc')].flatMap((mail) => [mail.html, mail.text]);
    for (const text of mails()) expect(text).toMatch(/Responsable: [^.]+\.(?: Recibís|<|\n|$)/);
    vi.stubEnv('SMTP_URL', 'smtps://u:p@smtp.example.org:465?postal=Calle%20Peat%C3%B3n%201%2C%20Montevideo');
    for (const text of mails()) expect(text).toMatch(/Responsable: [^.]+\. Calle Peatón 1, Montevideo\./);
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
    expect(await sendIssues(DAY)).toEqual([`boletín ${DAY}: 1 enviados, 1 fallaron`, '450 <[correo]> rechazado']);
    sent.fail = '';
    await sendIssues(DAY);
    await sendIssues(DAY);
    expect(sent.mails.map((mail) => mail.to)).toEqual(['a@example.org', 'b@example.org']);
  });
  test('nobody gets it twice: with two jobs at once, or when the answer of the server is lost', async () => {
    add('Nota', 'normas');
    for (const name of ['a', 'b', 'c']) subscribe(`${name}@example.org`);
    closeIssues(DAY);
    sent.cut = true;
    const [first] = await sendIssues(DAY);
    expect(first).toBe(`boletín ${DAY}: 0 enviados, 0 fallaron, 3 sin saber si salieron (no se repiten)`);
    sent.cut = false;
    await sendIssues(DAY);
    expect(sent.mails).toHaveLength(3);
    run('DELETE FROM deliveries');
    await Promise.all([sendIssues(DAY), sendIssues(DAY)]);
    expect(sent.mails).toHaveLength(6);
  });
  test('an outage loses nobody: before the run no one is noted, and half way it stops', async () => {
    add('Nota', 'normas');
    for (const name of ['a', 'b', 'c', 'd', 'e']) subscribe(`${name}@example.org`);
    closeIssues(DAY);
    sent.down = true;
    await expect(sendIssues(DAY)).rejects.toThrow('Connection timeout');
    expect(all('SELECT * FROM deliveries')).toEqual([]);
    sent.down = false;
    sent.cut = true;
    await sendIssues(DAY);
    expect(sent.mails).toHaveLength(3);
    sent.cut = false;
    await sendIssues(DAY);
    expect(new Set(sent.mails.map((mail) => mail.to)).size).toBe(5);
    expect(sent.mails).toHaveLength(5);
  });
  test('whoever leaves while it is being sent gets none, and the rest do', async () => {
    add('Nota', 'normas');
    for (const name of ['a', 'b', 'c', 'd', 'e']) subscribe(`${name}@example.org`);
    closeIssues(DAY);
    sent.during = () => run("DELETE FROM subscribers WHERE email = 'e@example.org'");
    expect(await sendIssues(DAY)).toEqual([`boletín ${DAY}: 4 enviados, 0 fallaron`]);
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
      // An issue that was never made, in a week that had stories for it.
      run('DELETE FROM deliveries');
      run('DELETE FROM issues');
      expect(await unsent('2026-12-26T15:00:00Z')).toBe(1);
      run('DELETE FROM stories');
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
  test('one inbox gets few confirmations however it is written, and the answer is the same when it is subscribed', async () => {
    confirmSubscription(requestSubscription('esta@example.org', 'general')!);
    for (const name of ['ana', 'esta']) {
      const states = [];
      for (const [n, tag] of ['', '+1', '+dos', '+tres'].entries()) states.push(await ask(`${name}${tag}@example.org`, `${name}-${n}`));
      expect(states, name).toEqual(['pendiente', 'pendiente', 'pendiente', 'repetido']);
    }
    expect(sent.mails.filter((mail) => mail.to === 'esta@example.org')).toEqual([]);
    expect(['An.A+x@gmail.com', 'ana@googlemail.com', 'an.a@example.org'].map(inboxOf)).toEqual([
      'ana@gmail.com',
      'ana@gmail.com',
      'an.a@example.org',
    ]);
  });
  test('a mail that fails changes nothing in the answer, and the log keeps no address', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    sent.fail = 'falla@example.org';
    expect(await ask('falla@example.org', 'visita-falla')).toBe('pendiente');
    await vi.waitFor(() => expect(log).toHaveBeenCalledOnce());
    expect(log.mock.calls[0]!.join(' ')).toBe('[suscripcion] no salió el correo: 450 <[correo]> rechazado');
    log.mockRestore();
  });
  test('confirmations leave room for the newsletter in what can be sent in a day', async () => {
    const states = [];
    for (let n = 0; n < 51; n++) states.push(await ask(`persona${n}@example.org`, `visita-${n}`));
    expect(states.filter((state) => state === 'pendiente')).toHaveLength(50);
    expect(states.at(-1)).toBe('lleno');
    // Tomorrow there is room again, and what was counted is forgotten.
    run("UPDATE day_counts SET day = '2026-01-01'");
    expect(await ask('persona51@example.org', 'visita-51')).toBe('pendiente');
    forgetOldTurns();
    expect(all('SELECT n FROM day_counts')).toEqual([{ n: 1 }]);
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
