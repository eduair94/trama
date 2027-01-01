import { execFileSync } from 'node:child_process';
import { expect, test } from 'vitest';

// The gate runs on Linux and needs its `flock`: on another system there is nothing to try. CI always tries it.
test.runIf(process.platform === 'linux')(
  'the deploy gate builds ahead, and only what passed its checks gets to the site',
  { timeout: 60_000 },
  () => {
    expect(execFileSync('bash', ['tests/deploy-gate.sh'], { encoding: 'utf8', timeout: 50_000 })).toContain('the gate does what it says');
  },
);
