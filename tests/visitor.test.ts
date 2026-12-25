import { expect, test, vi } from 'vitest';
import { isSomebodyIn } from '@/lib/visitor';

const accountBy = vi.hoisted(() => vi.fn());
const captureException = vi.hoisted(() => vi.fn());
vi.mock('next/headers', () => ({ cookies: async () => ({ get: () => ({ value: 'una-sesion' }) }) }));
vi.mock('@/lib/identity', () => ({ accountsOpen: () => true }));
vi.mock('@/lib/account', () => ({ accountBy, SESSION_SECONDS: 1 }));
vi.mock('@sentry/nextjs', () => ({ captureException }));

test('the header tells who is in, and a broken database takes no page down', async () => {
  accountBy.mockReturnValueOnce({ id: 1 });
  expect(await isSomebodyIn()).toBe(true);
  accountBy.mockReturnValueOnce(undefined);
  expect(await isSomebodyIn()).toBe(false);
  accountBy.mockImplementationOnce(() => {
    throw new Error('disk I/O error');
  });
  expect(await isSomebodyIn()).toBe(false);
  expect(captureException).toHaveBeenCalledOnce();
});
