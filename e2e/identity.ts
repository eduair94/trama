import { createServer } from 'node:http';

/**
 * Stands for Firebase and for Google's page, so the tests sign in without reaching either: the same addresses and
 * answers as the REST API that lib/identity.ts asks.
 */
const PORT = Number(process.env.IDENTITY_PORT);
const HOME = `http://127.0.0.1:${PORT}`;

/** Google's page: whoever writes a name there is that person. */
const googlePage = (back: URL) => `<!doctype html><html lang="es"><title>Google de prueba</title>
<form action="${back.origin}${back.pathname}"><input type="hidden" name="state" value="${back.searchParams.get('state')}">
<label>Nombre <input name="code"></label><button>Continuar</button></form>
<a href="${back.origin}${back.pathname}?error=access_denied&state=${back.searchParams.get('state')}">Cancelar</a>`;

const known = new Set<string>();
const person = (email: string) => {
  const isNewUser = !known.has(email);
  known.add(email);
  return { localId: `uid-${email}`, email, idToken: email, isNewUser };
};
type Asked = Record<string, string>;
const ANSWERS: Record<string, (asked: Asked) => object | string> = {
  createAuthUri: ({ continueUri }) => {
    const state = crypto.randomUUID();
    return { authUri: `${HOME}/google?${new URLSearchParams({ state, back: `${continueUri}?state=${state}` })}`, sessionId: `s-${state}` };
  },
  signInWithIdp: ({ requestUri, sessionId }) => {
    const { searchParams } = new URL(requestUri!);
    const name = searchParams.get('code')!;
    if (sessionId !== `s-${searchParams.get('state')}`) return 'INVALID_IDP_RESPONSE';
    return { ...person(`${name}@example.org`), emailVerified: name !== 'sin-comprobar' };
  },
  sendOobCode: ({ email }) => (email!.startsWith('cupo') ? 'QUOTA_EXCEEDED : Exceeded daily quota for email sign-in.' : { email }),
  signInWithEmailLink: ({ email, oobCode }) => (oobCode === `para-${email}` ? person(email!) : 'INVALID_OOB_CODE'),
  delete: ({ idToken }) => (known.delete(idToken!) ? {} : 'INVALID_ID_TOKEN'),
};

createServer(async (request, response) => {
  const { pathname, searchParams } = new URL(request.url!, HOME);
  if (pathname === '/google') {
    response.setHeader('Content-Type', 'text/html; charset=utf-8').end(googlePage(new URL(searchParams.get('back')!)));
    return;
  }
  const answer = ANSWERS[pathname.replace('/v1/accounts:', '')];
  if (!answer) return void response.end('ok');
  const parts: Buffer[] = [];
  for await (const part of request) parts.push(part as Buffer);
  const said = answer(JSON.parse(Buffer.concat(parts).toString()) as Asked);
  response.statusCode = typeof said === 'string' ? 400 : 200;
  response
    .setHeader('Content-Type', 'application/json')
    .end(JSON.stringify(typeof said === 'string' ? { error: { code: 400, message: said } } : said));
}).listen(PORT, '127.0.0.1');
