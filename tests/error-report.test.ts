import type { ErrorEvent } from '@sentry/nextjs';
import { expect, test } from 'vitest';
import { onlyTheError } from '@/lib/error-report';

test('a failure is reported without who asked for the page or what they searched', () => {
  const report = onlyTheError({
    type: undefined,
    request: { url: 'https://trama.example/noticias?q=litio', headers: { 'user-agent': 'x', 'cf-connecting-ip': '1.2.3.4' } },
    user: { ip_address: '1.2.3.4' },
    breadcrumbs: [{ message: '/noticias?q=litio' }],
    server_name: 'box',
    contexts: { nextjs: { request_path: '/noticias?q=litio', route_type: 'render' } },
    exception: { values: [{ type: 'Error', value: 'no se pudo leer /boletin/baja?t=clave ahora' }] },
  } as ErrorEvent);
  expect(JSON.stringify(report)).not.toMatch(/litio|1\.2\.3\.4|clave|user-agent|"box"/);
  expect(report.contexts?.nextjs).toEqual({ request_path: '/noticias', route_type: 'render' });
  expect(report.exception?.values?.[0]?.value).toBe('no se pudo leer /boletin/baja?… ahora');
});
