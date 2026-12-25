'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition, type ComponentProps, type FormEvent, type ReactNode } from 'react';
import { Notice } from './ui';

/** What an endpoint answers to this form: the page to show, and whether what was written was taken (`answerForm`). */
export interface FormAnswer {
  to: string;
  taken: boolean;
  /** Pages seen a moment ago would now say something else. */
  changed?: boolean;
  /** A button that is on or off: the reader stays where they are. */
  stays?: boolean;
}

/**
 * A form that is sent without loading the site again. Without JavaScript it is a plain POST with its redirect, and with
 * it the page it leads to is the same one. What the reader wrote stays there when it could not be sent, and when what is
 * wrong is told on the same page. `failure`: what to say when it could not be sent, if nothing was written.
 */
export function PostForm({
  action,
  failure = 'No se pudo enviar. Lo que escribiste sigue acá: revisá la conexión y probá de nuevo.',
  children,
  ...rest
}: Omit<ComponentProps<'form'>, 'action'> & { action: string; failure?: ReactNode }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [showing, startShowing] = useTransition();
  const [failed, setFailed] = useState(false);
  const answered = useRef<FormAnswer>(undefined);
  // A form of the header is still there on the next page, where nobody asked for anything yet.
  const path = usePathname();
  const [seenOn, setSeenOn] = useState(path);
  if (seenOn !== path) {
    setSeenOn(path);
    setFailed(false);
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || showing) return;
    setSending(true);
    setFailed(false);
    try {
      const body = new FormData(event.currentTarget);
      const response = await fetch(action, { method: 'POST', body, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const answer = (await response.json()) as FormAnswer;
      if (!answer.stays) answered.current = answer;
      startShowing(() => {
        if (!answer.stays) router.push(answer.to);
        if (answer.changed) router.refresh();
      });
    } catch {
      setFailed(true);
    }
    setSending(false);
  }

  /** The answer is on the page: whoever cannot see it is taken to it, as a new page would do. */
  useEffect(() => {
    if (showing || !answered.current) return;
    const { taken } = answered.current;
    answered.current = undefined;
    if (taken) form.current?.reset();
    const wrong = form.current?.querySelector<HTMLElement>('[aria-invalid=true]');
    const notice = document.querySelector<HTMLElement>('main [role=alert], main [role=status]');
    if (notice) notice.tabIndex = -1;
    (wrong ?? notice)?.focus();
  }, [showing]);

  return (
    <form
      {...rest}
      ref={form}
      action={action}
      method="post"
      aria-busy={sending || showing}
      onSubmit={send}
      onReset={() => setFailed(false)}
    >
      {children}
      {failed && <Notice tone="alert">{failure}</Notice>}
    </form>
  );
}
