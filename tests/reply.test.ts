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
const rowOf = (id: number) => ({
  ...get<Record<string, string | null>>('SELECT answer, sending_at, done_at FROM messages WHERE id = ?', id),
});
const isDone = (id: number) => Boolean(rowOf(id).done_at);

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
  expect((await Promise.all([answer(id, 'Hola'), answer(id, 'Hola')])).sort()).toEqual(['enviandose', 'respondido']);
  expect(state.mails).toHaveLength(1);
});
test('what did not go out stays open with its text, and can be sent again', async () => {
  const id = message('ana@example.org');
  state.error = { responseCode: 450 };
  expect(await answer(id, 'Hola')).toBe('no-salio');
  expect(rowOf(id)).toEqual({ answer: 'Hola', sending_at: null, done_at: null });
  state.error = undefined;
  expect(await answer(id, 'Hola')).toBe('respondido');
});
test('one of unknown fate stays marked, and waits before it can go again', async () => {
  const id = message('ana@example.org');
  state.error = { code: 'ECONNECTION' };
  expect(await answer(id, 'Hola')).toBe('dudosa');
  expect(rowOf(id)).toMatchObject({ answer: 'Hola', sending_at: expect.any(String), done_at: null });
  state.error = undefined;
  expect(await answer(id, 'Hola')).toBe('enviandose');
  run("UPDATE messages SET sending_at = '2026-01-01T00:00:00.000Z' WHERE id = ?", id);
  expect(await answer(id, 'Hola')).toBe('respondido');
  expect(state.mails).toHaveLength(1);
});
test('a long answer full of line breaks arrives whole', async () => {
  const text = 'Una línea\n'.repeat(799) + 'fin';
  expect(await answer(message('ana@example.org'), text.replace(/\n/g, '\r\n'))).toBe('respondido');
  expect(state.mails[0]!.text!.startsWith(text)).toBe(true);
});
test('nothing goes out without a text, without an address or without the key', async () => {
  const id = message('ana@example.org');
  expect(await answer(id, '  ')).toBe('sin-respuesta');
  expect(await answer(message(''), 'Hola')).toBe('ya-atendido');
  state.reviewer = false;
  expect(await answer(id, 'Hola')).toBe('sesion');
  expect(state.mails).toHaveLength(0);
  expect(isDone(id)).toBe(false);
});
