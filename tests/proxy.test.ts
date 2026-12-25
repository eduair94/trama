import { expect, test } from 'vitest';
import config from '@/next.config';
import { config as proxy } from '@/proxy';

test('the page of a wrong address is only for addresses the proxy sees, which cleans the header', async () => {
  const { beforeFiles } = (await config.rewrites!()) as { beforeFiles: { source: string }[] };
  expect(beforeFiles.map(({ source }) => source)).toEqual(proxy.matcher.map(({ source }) => source));
});
