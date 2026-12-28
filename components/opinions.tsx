'use client';

import { useState } from 'react';
import { dayOf } from '@/lib/dates';
import type { Opinion } from '@/lib/opinions';
import { plural } from '@/lib/text';
import { Button, Day } from './ui';

/**
 * One opinion at a time, with buttons: nothing on this site moves sideways. Without JavaScript the latest one is there.
 * `data-chrome`: they are a stranger's words, so neither the voice nor what the assistant reads takes them as the site's.
 */
export function OpinionTurner({ opinions }: { opinions: Opinion[] }) {
  const [at, setAt] = useState(0);
  const { rating, text, lang, at: written } = opinions[at]!;
  const turn = (by: number) => setAt((at + by + opinions.length) % opinions.length);
  return (
    <div role="group" aria-roledescription="carrusel" aria-label="Opiniones en Trustpilot" data-chrome className="space-y-3">
      {opinions.length > 1 && (
        <div className="flex flex-wrap items-center gap-3 scriptless:hidden">
          <Button type="button" onClick={() => turn(-1)}>
            Anterior
          </Button>
          <Button type="button" onClick={() => turn(1)}>
            Siguiente
          </Button>
          <span className="text-small text-muted">
            {at + 1} de {opinions.length}
          </span>
        </div>
      )}
      <figure aria-live="polite" className="rounded-card border border-hair bg-surface p-5">
        <blockquote lang={lang} className="wrap-anywhere">
          {text}
        </blockquote>
        <figcaption className="mt-3 text-small text-muted">
          {plural(rating, 'estrella', 'estrellas')} de 5, <Day day={dayOf(written)} />
        </figcaption>
      </figure>
    </div>
  );
}
