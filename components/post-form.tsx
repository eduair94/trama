'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition, type ComponentProps, type FormEvent } from 'react';
import { Notice } from './ui';

/** What an endpoint answers to this form: the page to show, and whether what was written was taken (`answerForm`). */
export interface FormAnswer {
  to: string;
  taken: boolean;
  changed?: boolean;
}

/**
 * A form that is sent without loading the site again. Without JavaScript it is a plain POST with its redirect, and with
 * it the page it leads to is the same one. What the reader wrote stays there when it could not be sent, and when what is
 * wrong is told on the same page.
 */
export function PostForm({ action, children, ...rest }: Omit<ComponentProps<'form'>, 'action'> & { action: string }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [showing, startShowing] = useTransition();
  const [failed, setFailed] = useState(false);
  const answered = useRef<FormAnswer>(undefined);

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
      answered.current = answer;
      // A button that changes something of this same page leaves the reader where they are.
      const stays = answer.to === location.pathname + location.search;
      if (stays) answered.current = undefined;
      startShowing(() => {
        if (!stays) router.push(answer.to);
        if (answer.changed || stays) router.refresh();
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
    <form {...rest} ref={form} action={action} method="post" aria-busy={sending || showing} onSubmit={send}>
      {children}
      {failed && <Notice tone="alert">No se pudo enviar. Lo que escribiste sigue acá: revisá la conexión y probá de nuevo.</Notice>}
    </form>
  );
}
