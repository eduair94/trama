import * as z from 'zod';
import { bytesOf, tooMany } from './requests';
import { absolute, SITE } from './site';
import { answerOf, HELP_FIRST, inputProblems, ToolError, TOOLS, type Tool, VERSION } from './tools';

/* The public API: the tools of `lib/tools.ts` over plain HTTP. No key, nothing stored, and what was asked is written nowhere. */

/** Any page of any site may read it: it holds nothing of whoever asks. */
export const OPEN = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id, Mcp-Method, Mcp-Name, Last-Event-ID',
};
export const preflight = () => new Response(null, { status: 204, headers: { ...OPEN, 'Access-Control-Max-Age': '86400' } });

const FRESH = 'public, max-age=300';
export const answer = (body: object, status = 200) =>
  Response.json(body, { status, headers: { ...OPEN, 'Cache-Control': status === 200 ? FRESH : 'no-store' } });
const refuse = (status: number, message: string) => answer({ error: { status, message, docs: absolute('/desarrolladores') } }, status);

/** Calls for each address in ten minutes. The services that ask for many people share few addresses. */
const CALLS = 600;
export const overLimit = (request: Request) => tooMany(request, 'api', CALLS);

const kindOf = (schema: z.ZodType): string => {
  const { type } = z.toJSONSchema(schema, { io: 'input' }) as { type?: string };
  return type ?? 'string';
};
/** The words of an address are all text; the tool says which of them is a number or a yes. */
export function fromAddress({ input }: Tool, query: URLSearchParams) {
  const read = (name: string, value: string) => {
    const schema = Object.hasOwn(input.shape, name) ? (input.shape[name] as z.ZodType) : undefined;
    const kind = schema && kindOf(schema);
    if (kind === 'integer' && value.trim()) return Number(value);
    return kind === 'boolean' ? ({ true: true, '1': true, false: false, '0': false }[value] ?? value) : value;
  };
  return Object.fromEntries([...query].map(([name, value]) => [name, read(name, value)]));
}

const MAX_BODY = 20_000;
export async function bodyOf(request: Request, max = MAX_BODY): Promise<unknown> {
  const bytes = await bytesOf(request, max);
  if (!bytes) throw new ToolError(`The body is too long: at most ${max} bytes.`);
  const text = bytes.toString('utf8');
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new ToolError('The body is not valid JSON.');
  }
}

/**
 * One call to one tool. A parameter that it does not have is refused by name: a filter that does nothing looks like an
 * answer. Any other failure goes on to Next, which notes it (instrumentation.ts) and answers 500.
 */
export async function call(tool: Tool | undefined, request: Request) {
  if (overLimit(request)) return refuse(429, `Too many calls: at most ${CALLS} every ten minutes. Wait a while.`);
  if (!tool) return refuse(404, `No such endpoint. There are: ${TOOLS.map(({ path }) => path).join(', ')}.`);
  try {
    const given = request.method === 'POST' ? await bodyOf(request) : fromAddress(tool, new URL(request.url).searchParams);
    const input = tool.input.strict().safeParse(given);
    if (!input.success) return refuse(400, inputProblems(input.error));
    return answer(answerOf(tool, input.data));
  } catch (error) {
    if (error instanceof ToolError) return refuse(400, error.message);
    throw error;
  }
}

const schemaOf = (schema: z.ZodType) => {
  const { $schema: _, ...rest } = z.toJSONSchema(schema, { io: 'input' }) as Record<string, unknown>;
  return rest;
};
const failure = (description: string) => ({
  description,
  content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
});
/** OpenAPI 3.1 of the same tools, for whoever makes a client or gives it to a model. */
export const openApi = () => ({
  openapi: '3.1.0',
  info: {
    title: `${SITE.name}: salud mental en Uruguay`,
    version: VERSION,
    description: `Read only API of ${SITE.url}: services, benefits, rights, psychiatrists, research, official commitments, figures and news on mental health in Uruguay. Free, without a key. Texts are in Spanish. Help line in Uruguay: ${HELP_FIRST.lines[0]!.numbers[0]}.`,
    contact: { name: SITE.name, email: SITE.mail, url: absolute('/desarrolladores') },
    license: { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
    termsOfService: absolute('/desarrolladores'),
  },
  servers: [{ url: SITE.url }],
  paths: Object.fromEntries(
    TOOLS.map(({ name, path, title, description, input }) => {
      const required = new Set((schemaOf(input).required as string[] | undefined) ?? []);
      return [
        `/api/v1/${path}`,
        {
          get: {
            operationId: name,
            summary: title,
            description,
            parameters: Object.entries(input.shape as Record<string, z.ZodType>).map(([parameter, schema]) => {
              const { description: about, ...rest } = schemaOf(schema);
              return { name: parameter, in: 'query', required: required.has(parameter), description: about, schema: rest };
            }),
            responses: {
              '200': { description: 'What was found.', content: { 'application/json': { schema: { type: 'object' } } } },
              '400': failure('A parameter is wrong; the message says which.'),
              '429': failure(`More than ${CALLS} calls in ten minutes from one address.`),
            },
          },
        },
      ];
    }),
  ),
  components: {
    schemas: {
      Error: {
        type: 'object',
        required: ['error'],
        properties: {
          error: {
            type: 'object',
            required: ['status', 'message'],
            properties: { status: { type: 'integer' }, message: { type: 'string' }, docs: { type: 'string' } },
          },
        },
      },
    },
  },
});
