import { beforeEach, expect, test, vi } from 'vitest';
import { get, run } from '@/lib/db';
import { SITE } from '@/lib/site';

const state = vi.hoisted(() => ({ reviewer: true, error: undefined as object | undefined, mails: [] as Record<string, string>[] }));
vi.mock('@/lib/session', () => ({ isReviewer: async () => state.reviewer, closedCookie: '', sessionCookie: () => '' }));
vi.mock('nodemailer', () => ({
  default: {
    createTransport: () => ({
      sendMail: async (mail: Record<string, string>) => {
        if (state.error) throw Object.assign(new Error('no'), state.error);
        state.mails.push(mail);
      },
    }),
  },
}));
const { POST } = await import('@/app/api/revision/route');

const message = (replyTo: string) =>
  Number(
    run("INSERT INTO messages (kind, about, body, reply_to, created_at) VALUES ('otro', '', 'Hola, una duda', ?, '')", replyTo)
      .lastInsertRowid,
  );
const answer = async (id: number, respuesta: string) => {
  const body = new URLSearchParams({ accion: 'responder', id: String(id), respuesta });
  const response = await POST(new Request(`${SITE.url}/api/revision`, { method: 'POST', body, headers: { origin: SITE.url } }));
  return new URL(response.headers.get('location')!, SITE.url).searchParams.get('estado');
};
const isDone = (id: number) => Boolean(get<{ done_at: string | null }>('SELECT done_at FROM messages WHERE id = ?', id)!.done_at);

beforeEach(() => {
  run('DELETE FROM messages');
  Object.assign(state, { reviewer: true, error: undefined, mails: [] });
  vi.stubEnv('SMTP_URL', 'smtp://127.0.0.1:2525');
  vi.stubEnv('MAIL_FROM', 'Trama <boletin@example.org>');
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
});

test('an answer leaves from the contact address, comes back to it and closes the message', async () => {
  const id = message('ana@example.org');
  expect(await answer(id, 'Hola:\n\nEs <así>.\nGracias.')).toBe('respondido');
  expect(state.mails).toHaveLength(1);
  const [mail] = state.mails;
  expect(mail).toMatchObject({ to: 'ana@example.org', from: `Trama <${SITE.mail}>`, replyTo: SITE.mail });
  expect(mail!.html).toContain('<p>Es &lt;así&gt;.<br>Gracias.</p>');
  for (const text of [mail!.html, mail!.text]) expect(text).toContain('0800 0767');
  expect(isDone(id)).toBe(true);
});
test('two clicks send one mail', async () => {
  const id = message('ana@example.org');
  expect((await Promise.all([answer(id, 'Hola'), answer(id, 'Hola')])).sort()).toEqual(['respondido', 'ya-atendido']);
  expect(state.mails).toHaveLength(1);
});
test('what did not go out stays open and says so', async () => {
  const id = message('ana@example.org');
  state.error = { responseCode: 450 };
  expect(await answer(id, 'Hola')).toBe('no-salio');
  state.error = { code: 'ECONNECTION' };
  expect(await answer(id, 'Hola')).toBe('dudosa');
  expect(isDone(id)).toBe(false);
});
test('nothing goes out without a text, without an address or without the key', async () => {
  const id = message('ana@example.org');
  expect(await answer(id, '  ')).toBe('sin-respuesta');
  expect(await answer(message(''), 'Hola')).toBe('ya-atendido');
  state.reviewer = false;
  expect(await answer(id, 'Hola')).toBeNull();
  expect(state.mails).toHaveLength(0);
  expect(isDone(id)).toBe(false);
});
