import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { NATIONAL_LINE } from '@/content/help';
import { VERSION } from '@/lib/mcp';
import { TOOLS } from '@/lib/tools';

const read = (path: string) => readFileSync(path, 'utf8');
const json = (path: string) => JSON.parse(read(path));
const skill = read('plugins/trama/skills/trama/SKILL.md');
const plugin = json('plugins/trama/.claude-plugin/plugin.json');
const entry = json('server.json');

test('the skill names every tool with its path, and none that is not there', () => {
  const named = [...skill.matchAll(/\| `(\w+)` +\| `([\w-]+)` +\|$/gm)].map(([, name, path]) => `${name} ${path}`);
  expect(named.sort()).toEqual(TOOLS.map(({ name, path }) => `${name} ${path}`).sort());
  for (const text of [skill, read('plugins/trama/README.md')]) expect(text).toContain(NATIONAL_LINE.number);
  expect(read('plugins/trama/README.md')).toContain(`${TOOLS.length} tools`);
});

test('what is published says one version everywhere', () => {
  const [listed] = json('.claude-plugin/marketplace.json').plugins;
  const inSkill = /^ {2}version: '(.+)'$/m.exec(skill)?.[1];
  expect([entry.version, plugin.version, listed.version, inSkill]).toEqual(Array(4).fill(VERSION));
});

test('and fits where it is published', () => {
  expect(entry.description.length).toBeLessThanOrEqual(100);
  expect(/^description: (.+)$/m.exec(skill)![1]!.length).toBeLessThanOrEqual(1024);
  expect(entry.remotes[0].url).toBe(plugin.mcpServers.trama.url);
});
