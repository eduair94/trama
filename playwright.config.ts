import { createHmac } from 'node:crypto';
import { resolve } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

/** Looks at the real build with made-up stories (e2e/seed.ts): `npm run build && TRAMA_DATA=./data/e2e npm run e2e`. */
const SECRET = 'solo-para-pruebas-0123456789';
/** Another one when 3000 is taken: E2E_PORT=3177 npm run e2e. */
const PORT = process.env.E2E_PORT ?? '3000';
const ADDRESS = `http://127.0.0.1:${PORT}`;
/** Stands for Firebase and Google (e2e/identity.ts): nobody of the tests is a person there. */
const IDENTITY_PORT = String(Number(PORT) + 1);
const IDENTITY = `http://127.0.0.1:${IDENTITY_PORT}`;
/** Stands for OpenAI (e2e/openai.ts). */
const OPENAI_PORT = String(Number(PORT) + 2);
const OPENAI = `http://127.0.0.1:${OPENAI_PORT}`;
/** Stands for the reader of Trustpilot (e2e/trustpilot.ts). */
const TRUSTPILOT_PORT = String(Number(PORT) + 3);
const TRUSTPILOT = `http://127.0.0.1:${TRUSTPILOT_PORT}`;
export default defineConfig({
  testDir: 'e2e',
  outputDir: 'e2e/results',
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  // Pages are looked at once they are still. What moves has its own tests, which ask for movement (e2e/motion.spec.ts).
  use: { baseURL: ADDRESS, locale: 'es-UY', timezoneId: 'America/Montevideo', contextOptions: { reducedMotion: 'reduce' } },
  projects: [{ name: 'chrome', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    { command: 'node e2e/identity.ts', url: IDENTITY, env: { IDENTITY_PORT } },
    { command: 'node e2e/openai.ts', url: OPENAI, env: { OPENAI_PORT } },
    { command: 'node e2e/trustpilot.ts', url: TRUSTPILOT, env: { TRUSTPILOT_PORT } },
    {
      command: 'npm start',
      url: `${ADDRESS}/api/health`,
      env: {
        TRAMA_DATA: resolve(process.env.TRAMA_DATA ?? 'data/e2e'),
        HOSTNAME: '127.0.0.1',
        SITE_URL: ADDRESS,
        PORT,
        REVIEW_TOKEN: SECRET,
        // `adminMark` of lib/session.ts, for whoever signs in as `ADMIN` (e2e/enter.ts).
        ADMINS: createHmac('sha256', SECRET).update('cuenta:responsable@example.org').digest('base64url'),
        FIREBASE_API_KEY: 'prueba',
        IDENTITY_URL: IDENTITY,
        OPENAI_API_KEY: 'prueba',
        OPENAI_BASE_URL: OPENAI,
        ASSISTANT_KEYS_URL: OPENAI,
        TRUSTPILOT_READER_URL: TRUSTPILOT,
        // Shows the subscription form; nothing listens there, so no mail can leave.
        SMTP_URL: 'smtp://127.0.0.1:1',
        MAIL_FROM: 'Trama <prueba@example.org>',
        // The question shows; e2e/measurement.spec.ts answers for both companies, so nothing reaches them.
        GA_ID: 'G-PRUEBA',
        CLARITY_ID: 'prueba',
        // Starts the error report as production does; nothing listens there.
        SENTRY_DSN: 'http://prueba@127.0.0.1:1/1',
      },
    },
  ],
});
