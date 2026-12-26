import { createServer } from 'node:http';

/** Stands for OpenAI and for the companies of a reader's key, so the tests of the assistant reach nobody and cost nothing. What it says depends on the question. */
const PORT = Number(process.env.OPENAI_PORT);
/** What it reads in any picture. */
const READ = 'PELIGRO: NO\nTRATA DE: pensión por invalidez\nCarta del BPS sobre la pensión por invalidez.';
type Item = { type?: string; role?: string; content?: string };
const write = (answer: string, next: string[] = []) => ({
  type: 'message',
  id: 'msg_1',
  role: 'assistant',
  status: 'completed',
  content: [
    {
      type: 'output_text',
      annotations: [],
      text: JSON.stringify({ answer, pages: ['/beneficios/pension-por-invalidez'], next, danger: false }),
    },
  ],
});
const look = {
  type: 'function_call',
  id: 'fc_1',
  call_id: 'call_1',
  name: 'find_benefits',
  arguments: JSON.stringify({ query: 'pensión por invalidez' }),
  status: 'completed',
};

createServer(async (request, response) => {
  if (request.method === 'GET' && request.url!.endsWith('/models')) {
    response.statusCode = request.headers.authorization === 'Bearer clave-de-prueba' ? 200 : 401;
    return void response.end(JSON.stringify({ data: [{ id: 'models/gemini-flash-latest' }, { id: 'models/gemini-3.5-pro' }] }));
  }
  if (request.method === 'GET') return void response.end('ok');
  let body = '';
  for await (const part of request) body += part;
  response.setHeader('Content-Type', 'application/json');
  if (request.url === '/moderations') {
    const categories = { 'self-harm': false, 'self-harm/intent': false, 'self-harm/instructions': false };
    return void response.end(JSON.stringify({ id: 'm', model: 'm', results: [{ flagged: false, categories }] }));
  }
  // Whoever brings a key: the address begins with the name of the company (`ASSISTANT_KEYS_URL`).
  if (request.url!.endsWith('/chat/completions')) {
    const { tools } = JSON.parse(body) as { tools?: object[] };
    if (body.includes('image_url'))
      return void response.end(JSON.stringify({ choices: [{ message: { role: 'assistant', content: READ } }] }));
    const input = JSON.stringify({
      answer: 'Respuesta con tu clave: se pide en el **BPS**.',
      pages: ['/beneficios'],
      next: [],
      danger: false,
    });
    const message = tools
      ? {
          role: 'assistant',
          content: null,
          tool_calls: [{ id: 'c1', type: 'function', function: { name: 'responder', arguments: input } }],
        }
      : { role: 'assistant', content: 'NO' };
    return void response.end(JSON.stringify({ choices: [{ message }] }));
  }
  if (body.includes('input_image'))
    return void response.end(
      JSON.stringify({
        id: 'r',
        object: 'response',
        status: 'completed',
        output: [
          {
            type: 'message',
            id: 'msg_0',
            role: 'assistant',
            status: 'completed',
            content: [{ type: 'output_text', annotations: [], text: READ }],
          },
        ],
      }),
    );
  const input = (JSON.parse(body) as { input: Item[] }).input;
  const question = input.findLast(({ role }) => role === 'user')!.content!;
  const said = (output: object) => response.end(JSON.stringify({ id: 'r', object: 'response', status: 'completed', output: [output] }));
  if (question.includes('se cae')) {
    response.statusCode = 400;
    return void response.end(JSON.stringify({ error: { code: 'prueba', message: 'no' } }));
  }
  // Longer than any test: whoever asks this one stops it.
  if (question.includes('tarda')) return void setTimeout(() => said(write('Tarde.')), 60_000).unref();
  if (!input.some(({ type }) => type === 'function_call_output')) return void said(look);
  const before = input.filter(({ role }) => role === 'user').length;
  said(
    write(
      `Respuesta ${before}: se pide en el **BPS**.\n\n1. Pedí hora.\n2. Llevá los informes.\n\nMirá [la pensión](/beneficios/pension-por-invalidez) y <b>esto</b>.`,
      ['¿Qué papeles piden?'],
    ),
  );
}).listen(PORT, '127.0.0.1');
