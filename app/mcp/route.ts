import { bodyOf, OPEN, overLimit, preflight } from '@/lib/api';
import { handleMcp } from '@/lib/mcp';
import { goTo } from '@/lib/requests';
import { ToolError } from '@/lib/tools';

const refuse = (status: number, code: number, message: string) =>
  Response.json({ jsonrpc: '2.0', error: { code, message }, id: null }, { status, headers: OPEN });

export async function POST(request: Request) {
  if (overLimit(request)) return refuse(429, -32000, 'Too many calls. Wait a while.');
  let body: unknown;
  try {
    body = await bodyOf(request);
  } catch (error) {
    if (error instanceof ToolError) return refuse(400, -32700, error.message);
    throw error;
  }
  // The protocol no longer has them, and a hundred calls would count as one.
  if (Array.isArray(body)) return refuse(400, -32600, 'Send one message in each request: batches are not supported.');
  const response = await handleMcp(request, body);
  for (const [name, value] of Object.entries(OPEN)) response.headers.set(name, value);
  return response;
}

/** Whoever opens the address in a browser wants to know what it is. A client that asks for a stream is told that there is none. */
export const GET = (request: Request) =>
  request.headers.get('accept')?.includes('text/html')
    ? goTo('/desarrolladores')
    : new Response(null, { status: 405, headers: { ...OPEN, Allow: 'POST, OPTIONS' } });
export { preflight as OPTIONS };
