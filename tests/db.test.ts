import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';

test('a database from before a column gets it and keeps its rows, and opening it again changes nothing', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'trama-'));
  vi.stubEnv('TRAMA_DATA', folder);
  const { db } = await import('@/lib/db');
  db().exec(
    "INSERT INTO stories (slug, title, topic, happened_on, created_at, updated_at) VALUES ('a', 'A', 'normas', '2026-01-01', '', '')",
  );
  db().exec('ALTER TABLE stories DROP COLUMN treatment');
  db().close();
  for (let time = 0; time < 2; time++) {
    vi.resetModules();
    const again = (await import('@/lib/db')).db();
    expect(again.prepare('SELECT title, treatment FROM stories').all()).toEqual([{ title: 'A', treatment: null }]);
    again.close();
  }
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});
