'use client';

import type { MouseEvent, ReactNode } from 'react';
import { leaveQuestion } from '@/lib/chats';
import { Inside } from './ui';

/** A press that opens a link in another tab or window: this page stays as it is. */
export const isElsewhere = (event: MouseEvent) => event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;

/** Takes what was looked for to the assistant, without writing it in an address. */
export const AskLink = ({ question, children }: { question?: string; children: ReactNode }) => (
  <Inside href="/asistente" alone onClick={(event) => question && !isElsewhere(event) && leaveQuestion(question)}>
    {children}
  </Inside>
);
