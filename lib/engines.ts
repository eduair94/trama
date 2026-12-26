/*
 * Who writes the answers of the assistant. Trama's own model, while it has a key and turns left; the reader's account of
 * Puter, which has a free allowance; or a key that the reader brings. Whoever it is, `lib/assistant.ts` gives it the same
 * instructions and the same tools, and checks what it writes in the same way.
 */

interface Provider {
  name: string;
  /** Where a key is made. */
  keys: string;
  /** What it says that it does with what it gets. */
  terms: string;
  /** By its family, never a dated one. */
  model: string;
}
export const PROVIDERS = {
  openai: {
    name: 'OpenAI',
    keys: 'https://platform.openai.com/api-keys',
    terms: 'https://developers.openai.com/api/docs/guides/your-data',
    model: 'gpt-6.1-terra',
  },
  gemini: {
    name: 'Google Gemini',
    keys: 'https://aistudio.google.com/apikey',
    terms: 'https://ai.google.dev/gemini-api/terms',
    model: 'gemini-flash-latest',
  },
  claude: {
    name: 'Anthropic Claude',
    keys: 'https://platform.claude.com/settings/keys',
    terms: 'https://privacy.claude.com/',
    model: 'claude-haiku-5-5',
  },
  openrouter: {
    name: 'OpenRouter',
    keys: 'https://openrouter.ai/settings/keys',
    terms: 'https://openrouter.ai/privacy',
    model: '~openai/gpt-terra-latest',
  },
  groq: {
    name: 'Groq',
    keys: 'https://console.groq.com/keys',
    terms: 'https://console.groq.com/docs/your-data',
    model: 'openai/gpt-oss-120b',
  },
} as const satisfies Record<string, Provider>;
export type ProviderId = keyof typeof PROVIDERS;
export const PROVIDER_IDS = Object.keys(PROVIDERS) as [ProviderId, ...ProviderId[]];

/** Of Puter, the first that works: the one Trama uses, then others that cost its account less. */
export const PUTER_MODELS = ['gpt-6.1-terra', 'gpt-6-luna', 'gemini-3.5-flash-lite'] as const;

export type Engine = { by: 'trama' } | { by: 'puter' } | { by: ProviderId; key: string; model?: string };
/** With its article, as it goes in a sentence. */
export const nameOf = ({ by }: Pick<Engine, 'by'>) => (by === 'trama' ? 'la IA de Trama' : by === 'puter' ? 'Puter' : PROVIDERS[by].name);

/** Why there is no answer. */
export const REASONS = ['key', 'credit', 'busy', 'model', 'session', 'failed'] as const;
export type Reason = (typeof REASONS)[number];
