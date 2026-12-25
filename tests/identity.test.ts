import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { finishWithGoogle, finishWithLink, IdentityError, sendLink } from '@/lib/identity';
import { ownPath } from '@/lib/requests';

const answers = (body: object, status = 200) => {
  const fetch = vi.fn(async (_address: string, _init: RequestInit) => Response.json(body, { status }));
  vi.stubGlobal('fetch', fetch);
  return fetch;
};
beforeEach(() => void vi.stubEnv('FIREBASE_API_KEY', 'clave'));
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test('a mail that Google has not checked does not come in', async () => {
  const person = { localId: 'u', email: 'Ana@Example.org', idToken: 't' };
  answers(person);
  await expect(finishWithGoogle('https://x.uy/?code=1', 's')).rejects.toThrow('UNVERIFIED_EMAIL');
  answers({ ...person, emailVerified: true });
  await expect(finishWithGoogle('https://x.uy/?code=1', 's')).resolves.toEqual({ email: 'ana@example.org', isNew: false, idToken: 't' });
});
test('an answer without a person is no person', async () => {
  answers({ needConfirmation: true, email: 'ana@example.org', emailVerified: true });
  await expect(finishWithGoogle('https://x.uy/?code=1', 's')).rejects.toThrow();
  answers({});
  await expect(finishWithLink('ana@example.org', 'c')).rejects.toThrow();
});
test('what went wrong is one word', async () => {
  answers({ error: { message: 'QUOTA_EXCEEDED : Exceeded daily quota for email sign-in.' } }, 400);
  const error = await sendLink('ana@example.org', 'https://x.uy').catch((reason: unknown) => reason);
  expect(error).toBeInstanceOf(IdentityError);
  expect((error as IdentityError).code).toBe('QUOTA_EXCEEDED');
});
test('after signing in, only a page of this site', () => {
  expect(ownPath('/noticias/una?para=profesionales')).toBe('/noticias/una?para=profesionales');
  for (const bad of [
    'https://otro.uy/',
    '//otro.uy/',
    '/\\otro.uy',
    '/\t/otro.uy',
    '/a/..//otro.uy',
    '/api/cuenta/salir',
    'javascript:alert(1)',
    '',
  ])
    expect(ownPath(bad), bad).toBeUndefined();
});
