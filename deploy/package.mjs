import { cpSync } from 'node:fs';

// The standalone server serves its own files: the static assets and the scheduled jobs go in with it.
cpSync('.next/static', '.next/standalone/.next/static', { recursive: true });
cpSync('public', '.next/standalone/public', { recursive: true });
cpSync('dist/jobs.mjs', '.next/standalone/jobs.mjs');
