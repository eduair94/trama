'use client';

import { useState, useSyncExternalStore } from 'react';
import { sentencesOf } from '@/lib/aloud';
import { RATES } from '@/lib/reading';
import { hush, utter, voiceHere } from '@/lib/speaker';
import { useReading } from './reading';
import { Icon } from './symbols';
import { Button, Inside } from './ui';

/** The answer that is being read, whichever button began it. */
let answer: string | undefined;
/** Which reading is the one in course: the voice still answers for the ones that were cut. */
let turn = 0;
const watchers = new Set<() => void>();
const tell = (next?: string) => {
  answer = next;
  for (const watcher of watchers) watcher();
};
const watch = (changed: () => void) => {
  watchers.add(changed);
  return () => void watchers.delete(changed);
};

/** Who listens to the reader stops before a voice speaks, or it would write what the page says. */
const listeners = new Set<() => void>();
export const beforeReading = (stop: () => void) => {
  listeners.add(stop);
  return () => void listeners.delete(stop);
};

export function hushAnswer() {
  turn++;
  if (answer === undefined) return;
  hush();
  tell();
}
/** Reads an answer with a voice of the device: nothing of it leaves it. False when there is no voice for it. */
export async function sayAnswer(text: string, rate: number) {
  for (const stop of listeners) stop();
  hushAnswer();
  hush();
  const mine = turn;
  tell(text);
  const voice = await voiceHere();
  if (mine !== turn) return true;
  if (!voice) {
    tell();
    return false;
  }
  const pieces = sentencesOf(text);
  const next = (at: number) => {
    if (mine !== turn) return;
    const piece = pieces[at];
    if (piece)
      utter(
        piece,
        voice,
        rate,
        () => next(at + 1),
        () => mine === turn && tell(),
      );
    else tell();
  };
  next(0);
  return true;
}

/** Reads an answer aloud, or stops. */
export function Aloud({ text }: { text: string }) {
  const reading = useSyncExternalStore(
    watch,
    () => answer === text,
    () => false,
  );
  const [{ voz }] = useReading();
  const [mute, setMute] = useState(false);
  if (mute)
    return (
      <p role="status" className="px-2.5 py-2.5 text-small">
        No hay una voz en español en este aparato. <Inside href="/accesibilidad#escuchar">Cómo agregarla</Inside>
      </p>
    );
  return (
    <Button type="button" quiet onClick={async () => (reading ? hushAnswer() : setMute(!(await sayAnswer(text, RATES[voz]!))))}>
      <Icon name={reading ? 'pause' : 'listen'} className="size-4.5" />
      {reading ? 'Parar la lectura' : 'Escuchar'}
    </Button>
  );
}
