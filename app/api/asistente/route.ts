import { bodyOf } from '@/lib/api';
import { Conversation, reply } from '@/lib/assistant';
import type { Event } from '@/lib/conversation';
import { isOwnForm, tooMany } from '@/lib/requests';
import { ToolError } from '@/lib/tools';

const refuse = (status: number, text: string) => Response.json({ type: 'failed', text } satisfies Event, { status });

/** One question to the assistant. The answer comes in lines of JSON, one for each thing that happens (`Event`). */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return refuse(403, 'Sólo se puede preguntar desde el sitio.');
  // The second one, so that nobody takes the answers of a day for everybody.
  if (tooMany(request, 'asistente', 20) || tooMany(request, 'asistente-dia', 40, 24 * 60))
    return refuse(429, 'Hiciste muchas preguntas seguidas. Probá más tarde, o usá el buscador mientras tanto.');
  let body: unknown;
  try {
    body = await bodyOf(request, 100_000);
  } catch (error) {
    if (error instanceof ToolError) return refuse(400, 'No se entendió la pregunta.');
    throw error;
  }
  const { data } = Conversation.safeParse(body);
  if (!data) return refuse(400, 'La pregunta está vacía o es demasiado larga.');

  const gone = new AbortController();
  request.signal.addEventListener('abort', () => gone.abort());
  const lines = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const tell = (event: Event) => {
        if (!gone.signal.aborted) controller.enqueue(lines.encode(`${JSON.stringify(event)}\n`));
      };
      await reply(data.said, tell, gone.signal);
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
