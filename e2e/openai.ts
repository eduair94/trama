import { createServer } from 'node:http';

/** Stands for OpenAI, so the tests of the assistant reach nobody and cost nothing. What it says depends on the question. */
const PORT = Number(process.env.OPENAI_PORT);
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
  if (request.method === 'GET') return void response.end('ok');
  let body = '';
  for await (const part of request) body += part;
  response.setHeader('Content-Type', 'application/json');
  if (request.url === '/moderations') {
    const categories = { 'self-harm': false, 'self-harm/intent': false, 'self-harm/instructions': false };
    return void response.end(JSON.stringify({ id: 'm', model: 'm', results: [{ flagged: false, categories }] }));
  }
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
