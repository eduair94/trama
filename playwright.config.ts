import { resolve } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

/** Looks at the real build with made-up stories (e2e/seed.ts): `npm run build && TRAMA_DATA=./data/e2e npm run e2e`. */
const SECRET = 'solo-para-pruebas-0123456789';
export default defineConfig({
  testDir: 'e2e',
  outputDir: 'e2e/results',
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:3000', locale: 'es-UY', timezoneId: 'America/Montevideo' },
  projects: [{ name: 'chrome', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm start',
    url: 'http://127.0.0.1:3000/api/health',
    env: {
      TRAMA_DATA: resolve(process.env.TRAMA_DATA ?? 'data/e2e'),
      HOSTNAME: '127.0.0.1',
      SITE_URL: 'http://127.0.0.1:3000',
      REVIEW_TOKEN: SECRET,
      // Shows the subscription form; nothing listens there, so no mail can leave.
      SMTP_URL: 'smtp://127.0.0.1:1',
      MAIL_FROM: 'Trama <prueba@example.org>',
    },
  },
});
