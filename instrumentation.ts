import * as Sentry from '@sentry/nextjs';
import { onlyTheError } from '@/lib/error-report';

/** Failures on the server reach Sentry. There is none in the browser: it would connect every reader to another company. */
export function register() {
  const dsn = process.env.SENTRY_DSN;
  if (!dsn) return;
  Sentry.init({
    dsn,
    environment: 'production',
    release: process.env.TRAMA_COMMIT || undefined,
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: false,
      httpBodies: [],
      urlQueryParams: false,
      databaseQueryData: false,
    },
    maxBreadcrumbs: 0,
    beforeSend: onlyTheError,
  });
}

export const onRequestError = Sentry.captureRequestError;
