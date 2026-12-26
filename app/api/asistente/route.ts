import { bodyOf } from '@/lib/api';
import { Conversation, reply, saysDanger } from '@/lib/assistant';
import { MAX_PICTURE, MAX_PICTURES } from '@/lib/attached';
import type { Event } from '@/lib/conversation';
import { takeAnswer } from '@/lib/models';
import { isOwnForm, tooMany } from '@/lib/requests';
import { ToolError } from '@/lib/tools';

const refuse = (status: number, text: string) => Response.json({ type: 'failed', text } satisfies Event, { status });

const MOST = 100_000 + MAX_PICTURES * MAX_PICTURE;
/** One question to the assistant. The answer comes in lines of JSON, one for each thing that happens (`Event`). */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return refuse(403, 'Sólo se puede preguntar desde el sitio.');
  let body: unknown;
  try {
    body = await bodyOf(request, MOST);
  } catch (error) {
    if (error instanceof ToolError) return refuse(400, 'No se entendió la pregunta.');
    throw error;
  }
  const { data } = Conversation.safeParse(body);
  if (!data) return refuse(400, 'La pregunta está vacía, o es demasiado larga o pesada.');

  const danger = data.danger || saysDanger(data.said);
  // The phones cost nothing and nobody is refused them. The limit of a day, so that no one takes the answers Trama pays for everybody.
  const ofAll = data.engine.by === 'trama';
  if (!danger && (tooMany(request, 'asistente', 20) || (ofAll && tooMany(request, 'asistente-dia', 60, 24 * 60))))
    return refuse(429, 'Hiciste muchas preguntas seguidas. Probá más tarde, o usá el buscador mientras tanto.');

  const gone = new AbortController();
  request.signal.addEventListener('abort', () => gone.abort());
  const lines = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const tell = (event: Event) => {
        if (!gone.signal.aborted) controller.enqueue(lines.encode(`${JSON.stringify(event)}\n`));
      };
      await reply(data.said, tell, gone.signal, { wasInDanger: danger, engine: data.engine, pictures: data.pictures });
      if (!gone.signal.aborted) controller.close();
    },
    cancel: () => gone.abort(),
  });
  return new Response(stream, {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      // Nobody on the way keeps it, nor holds the lines to press them together.
      'Cache-Control': 'private, no-store, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
}

/** What a model that runs in the reader's browser answered to an event `model`. */
export async function PUT(request: Request) {
  if (!isOwnForm(request)) return new Response(null, { status: 403 });
  const body = await bodyOf(request, 200_000).catch(() => undefined);
  return new Response(null, { status: takeAnswer(body) ? 204 : 404 });
}
