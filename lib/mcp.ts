import { McpServer, WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/server';
import { captureException } from '@sentry/nextjs';
import { absolute, SITE } from './site';
import { answerOf, INSTRUCTIONS, ToolError, TOOLS } from './tools';

/** What the plugin, the skill and the MCP registry say too (`tests/plugin.test.ts`). It goes up when a tool changes. */
export const VERSION = '1.0.0';

/** The tools of `lib/tools.ts` for any assistant that speaks MCP. One server for each request: nothing is kept between two. */
function serverOf() {
  const server = new McpServer(
    {
      name: 'trama',
      title: `${SITE.name}: salud mental en Uruguay`,
      version: VERSION,
      websiteUrl: SITE.url,
      icons: [{ src: absolute('/icon.svg'), mimeType: 'image/svg+xml' }],
    },
    { instructions: INSTRUCTIONS },
  );
  for (const tool of TOOLS) {
    const { name, title, description, input } = tool;
    server.registerTool(
      name,
      {
        title,
        description,
        // A filter that the tool does not have is refused by name, as in the API.
        inputSchema: input.strict(),
        annotations: { title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
      },
      (given) => {
        const say = (text: string, isError = false) => ({ content: [{ type: 'text' as const, text }], isError });
        try {
          return say(JSON.stringify(answerOf(tool, given)));
        } catch (error) {
          if (error instanceof ToolError) return say(error.message, true);
          // The SDK would answer with the error itself, and nobody here would hear of it.
          console.error('[mcp]', error);
          captureException(error);
          return say('The site failed. Try again later.', true);
        }
      },
    );
  }
  return server;
}

export async function handleMcp(request: Request, parsedBody: unknown) {
  const server = serverOf();
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  await server.connect(transport);
  return transport.handleRequest(request, { parsedBody });
}
