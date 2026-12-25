import { failureOf } from '../arriving';
import { accountsOpen, startWithGoogle } from '@/lib/identity';
import { goTo, ownPath, tooMany } from '@/lib/requests';
import { absolute } from '@/lib/site';
import { tripCookie } from '@/lib/visitor';

/** To Google's page. It is a link and not a form, because the policy of the site lets forms go nowhere else. */
export async function GET(request: Request) {
  if (!accountsOpen()) return new Response('No existe', { status: 404 });
  if (tooMany(request, 'entrar', 20)) return goTo('/cuenta?estado=limite');
  const { searchParams } = new URL(request.url);
  const back = ownPath(searchParams.get('volver') ?? '') ?? '/cuenta';
  try {
    const { authUri, sessionId } = await startWithGoogle(absolute('/api/cuenta/google'));
    const state = new URL(authUri).searchParams.get('state');
    if (!state) throw new Error('Google no dio un estado');
    return goTo(authUri, {
      'Set-Cookie': tripCookie({ back, forget: searchParams.get('para') === 'borrar', state, session: sessionId }),
      'Cache-Control': 'no-store',
    });
  } catch (error) {
    return goTo(`/cuenta?estado=${failureOf(error)}`);
  }
}
