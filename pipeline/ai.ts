import { createHash } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import type { ZodType } from 'zod';
import { get, now, run } from '@/lib/db';
import { withClaudeModel, type ClaudeTier } from './claudeModels';

/** Claude did not take the request (no key, limit, outage). Not a fault of the story: it waits for the next run. */
export class NoAnswer extends Error {}
/** It will not answer the request as it is (too big, an answer cut short): asking again gives the same. */
export class Refused extends NoAnswer {}
/** The run already asked all it may for this. Nothing is wrong: the next one goes on. */
export class NoRoom extends Error {}

/** A run by hand over the whole catalog says how many it may ask. */
const CALLS_PER_RUN = Number(process.env.CALLS_PER_RUN) || 60;
let calls = 0;
let client: Anthropic | undefined;

/** Pictures are read before the news is sorted and written, which needs the rest of the calls and of the time of a run. */
const PICTURE_CALLS = 20;
const PICTURE_TIME = 8 * 60_000;
const PICTURE_TIMEOUT = 150_000;
let pictureCalls = 0;
let picturesSince: number | undefined;
export const roomForPictures = () =>
  pictureCalls < PICTURE_CALLS && (picturesSince === undefined || Date.now() - picturesSince < PICTURE_TIME);
/** The time counts from the first document that may have pictures. */
export const startPictures = () => void (picturesSince ??= Date.now());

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
 * same question is answered from there: a run that is cut short does not ask again. `pictures` are PNG files. With
 * another `turn` the same question is asked again.
 */
export async function ask<T>(
  purpose: string,
  tier: ClaudeTier,
  schema: ZodType<T>,
  system: string,
  prompt: string,
  pictures: Uint8Array[] = [],
  turn?: string,
): Promise<T> {
  const question = createHash('sha256').update(JSON.stringify([tier, system, prompt, ...(turn ? [turn] : [])]));
  for (const picture of pictures) question.update(picture);
  const key = question.digest('hex');
  const known = get<{ answer: string }>('SELECT answer FROM answers WHERE key = ?', key);
  if (known) return schema.parse(JSON.parse(known.answer));
  if (pictures.length) {
    if (!roomForPictures()) throw new NoRoom('tope de imágenes de esta corrida');
    pictureCalls++;
  }
  if (++calls > CALLS_PER_RUN) throw new NoAnswer('tope de consultas de esta corrida');
  const sdk = claude();
  const format = zodOutputFormat(schema);
  try {
    let used = '';
    const response = await withClaudeModel(sdk, tier, (model) => {
      used = model;
      return sdk.messages.create(
        {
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
          output_config: { format },
        },
        pictures.length ? { timeout: PICTURE_TIMEOUT, maxRetries: 0 } : undefined,
      );
    });
    const text = response.content.find((block) => block.type === 'text')?.text;
    if (response.stop_reason === 'max_tokens') throw new Refused('la respuesta no entra');
    if (!text) throw new NoAnswer(`respuesta vacía (${response.stop_reason})`);
    const answer = format.parse(text);
    const { input_tokens, output_tokens } = response.usage;
    run(
      'INSERT OR REPLACE INTO answers (key, purpose, model, answer, input_tokens, output_tokens, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      key,
      purpose,
      used,
      JSON.stringify(answer),
      input_tokens,
      output_tokens,
      now(),
    );
    return answer;
  } catch (error) {
    if (error instanceof NoAnswer) throw error;
    const isTooBig = error instanceof Anthropic.APIError && error.status === 413;
    throw new (isTooBig ? Refused : NoAnswer)(`Claude no respondió: ${(error as Error).message.slice(0, 200)}`);
  }
}
