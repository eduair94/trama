'use client';

import { useState } from 'react';
import { Button } from './ui';

/** Copies a text, and says whether it did. Where the browser does not allow it, the words are on the page to be selected. */
export function Copy({ text, label = 'Copiar', className }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<'copied' | 'refused'>();
  const copy = () =>
    navigator.clipboard.writeText(text).then(
      () => setState('copied'),
      () => setState('refused'),
    );
  return (
    <Button type="button" onClick={copy} className={`scriptless:hidden ${className ?? ''}`}>
      <span aria-live="polite">{state === 'copied' ? 'Copiado' : state === 'refused' ? 'Seleccionalo a mano' : label}</span>
    </Button>
  );
}

/** Something to paste in a program, as it has to be written. It wraps: nothing scrolls sideways. */
export const Snippet = ({ text }: { text: string }) => (
  <div className="my-3 max-w-text rounded-control border border-line bg-paper p-3">
    <pre className="text-small wrap-anywhere whitespace-pre-wrap">{text}</pre>
    <Copy text={text} className="mt-3" />
  </div>
);
