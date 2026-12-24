import type { ErrorEvent } from '@sentry/nextjs';

const withoutQuery = (path: string) => path.split('?', 1)[0];

/**
 * What leaves the server when a page fails: the error and the page, never who asked for it. The address loses
 * what follows the "?" (a search, the key of a mail link), also where the error's own text repeats it.
 */
export function onlyTheError(event: ErrorEvent): ErrorEvent {
  delete event.request;
  delete event.user;
  delete event.breadcrumbs;
  delete event.server_name;
  const next = event.contexts?.nextjs;
  if (typeof next?.request_path === 'string') next.request_path = withoutQuery(next.request_path);
  for (const error of event.exception?.values ?? []) error.value = error.value?.replace(/\?[^\s"'<>]*/g, '?…');
  return event;
}
