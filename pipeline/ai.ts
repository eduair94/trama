import { createHash } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import type { ZodType } from 'zod';
import { get, now, run } from '@/lib/db';
import { withClaudeModel, type ClaudeTier } from './claudeModels';

/** Claude did not take the request (no key, limit, outage). Not a fault of the story: it waits for the next run. */
export class NoAnswer extends Error {}
/** It took the request and will not answer it as it is (too big, an answer cut short): asking again gives the same. */
export class Refused extends NoAnswer {}
const isFinal = (error: unknown) =>
  error instanceof Anthropic.APIError ? [400, 413, 422].includes(error.status ?? 0) : error instanceof Anthropic.AnthropicError;

const CALLS_PER_RUN = 60;
let calls = 0;
let client: Anthropic | undefined;

function claude() {
  const apiKey = process.env.CLAUDE_CLI_API_KEY;
  if (!apiKey) throw new NoAnswer('falta CLAUDE_CLI_API_KEY');
  client ??= new Anthropic({
    apiKey,
    baseURL: process.env.CLAUDE_CLI_API_BASE_URL || 'https://claude-api.checkleaked.com',
    maxRetries: 2,
    timeout: 180_000,
  });
  return client;
}

/**
 * Asks Claude for an answer with the shape of `schema`. The answer is stored before anybody uses it, and the
 * same question is answered from there: a run that is cut short does not ask again. `pictures` are PNG files.
 */
export async function ask<T>(
  purpose: string,
  tier: ClaudeTier,
  schema: ZodType<T>,
  system: string,
  prompt: string,
  pictures: Uint8Array[] = [],
): Promise<T> {
  const question = createHash('sha256').update(JSON.stringify([tier, system, prompt]));
  for (const picture of pictures) question.update(picture);
  const key = question.digest('hex');
  const known = get<{ answer: string }>('SELECT answer FROM answers WHERE key = ?', key);
  if (known) return schema.parse(JSON.parse(known.answer));
  if (++calls > CALLS_PER_RUN) throw new NoAnswer('tope de consultas de esta corrida');
  const sdk = claude();
  try {
    let used = '';
    const response = await withClaudeModel(sdk, tier, (model) => {
      used = model;
      return sdk.messages.parse({
        model,
        max_tokens: 8_000,
        system,
        messages: [
          {
            role: 'user',
            content: [
              ...pictures.map((picture) => ({
                type: 'image' as const,
                source: { type: 'base64' as const, media_type: 'image/png' as const, data: Buffer.from(picture).toString('base64') },
              })),
              { type: 'text' as const, text: prompt },
            ],
          },
        ],
        output_config: { format: zodOutputFormat(schema) },
      });
    });
    if (!response.parsed_output) throw new Refused(`respuesta vacía (${response.stop_reason})`);
    const { input_tokens, output_tokens } = response.usage;
    run(
      'INSERT OR REPLACE INTO answers (key, purpose, model, answer, input_tokens, output_tokens, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      key,
      purpose,
      used,
      JSON.stringify(response.parsed_output),
      input_tokens,
      output_tokens,
      now(),
    );
    return response.parsed_output;
  } catch (error) {
    if (error instanceof NoAnswer) throw error;
    throw new (isFinal(error) ? Refused : NoAnswer)(`Claude no respondió: ${(error as Error).message.slice(0, 200)}`);
  }
}
