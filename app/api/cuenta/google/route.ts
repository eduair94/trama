import { arrive, failureOf } from '../arriving';
import { accountsOpen, finishWithGoogle } from '@/lib/identity';
import { answerForm, goTo, tooMany } from '@/lib/requests';
import { absolute } from '@/lib/site';
import { noTrip, tripOf } from '@/lib/visitor';

/** Back from Google. Only the browser that left can finish: it has the cookie with the same `state`. */
export async function GET(request: Request) {
  if (!accountsOpen()) return new Response('No existe', { status: 404 });
  const { search, searchParams } = new URL(request.url);
  const failed = (state: string) => goTo(`/cuenta?estado=${state}`, { 'Set-Cookie': noTrip });
  if (tooMany(request, 'google', 20)) return failed('limite');
  const trip = await tripOf();
  if (searchParams.get('error')) return failed('cancelado');
  if (!trip?.session || !trip.state || trip.state !== searchParams.get('state')) return failed('vencido');
  try {
    const { to, cookies } = await arrive(await finishWithGoogle(absolute('/api/cuenta/google') + search, trip.session), trip);
    return answerForm(request, to, true, { cookies });
  } catch (error) {
    return failed(failureOf(error));
  }
}
