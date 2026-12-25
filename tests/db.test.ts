import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';

test('a database from before a column gets it and keeps its rows, and opening it again changes nothing', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'trama-'));
  vi.stubEnv('TRAMA_DATA', folder);
  const { db } = await import('@/lib/db');
  db().exec(
    "INSERT INTO stories (slug, title, topic, status, happened_on, created_at, updated_at) VALUES ('a', 'A', 'normas', 'published', '2026-01-01', '2026-01-02', '')",
  );
  for (const column of ['treatment', 'published_at']) db().exec(`ALTER TABLE stories DROP COLUMN ${column}`);
  db().close();
  for (let time = 0; time < 2; time++) {
    vi.resetModules();
    const again = (await import('@/lib/db')).db();
    // A story from before is not news for whoever follows its subject.
    expect(again.prepare('SELECT title, treatment, published_at FROM stories').all()).toEqual([
      { title: 'A', treatment: null, published_at: '2026-01-02' },
    ]);
    again.close();
  }
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});
