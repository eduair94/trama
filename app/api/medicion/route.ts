import { answerCookies, isAnswer, measurementTools } from '@/lib/measurement';
import { cameFrom, field, formOf, goTo, isOwnForm } from '@/lib/requests';

/** The reader's answer to being measured. It goes back to the page it was asked on. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  const answer = field(await formOf(request), 'respuesta', 2);
  if (!isAnswer(answer)) return new Response('Falta la respuesta', { status: 400 });
  const response = goTo(cameFrom(request));
  for (const cookie of answerCookies(answer, measurementTools())) response.headers.append('Set-Cookie', cookie);
  return response;
}
