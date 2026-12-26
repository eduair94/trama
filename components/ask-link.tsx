'use client';

import type { ReactNode } from 'react';
import { leaveQuestion } from '@/lib/chats';
import { Inside } from './ui';

/** Takes what was looked for to the assistant, without writing it in an address. */
export const AskLink = ({ question, children }: { question?: string; children: ReactNode }) => (
  <Inside href="/asistente" alone onClick={() => question && leaveQuestion(question)}>
    {children}
  </Inside>
);
