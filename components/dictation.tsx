'use client';

import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore, type RefObject } from 'react';
import { MAX_QUESTION } from '@/lib/conversation';
import { joinedTo, listenTo, recogniserHere, understoodHere } from '@/lib/dictation';
import { voiceHere, wakeVoices } from '@/lib/speaker';
import { hushAnswer } from './aloud';
import { cx } from './cx';
import { Sheet, useOpen } from './sheet';
import { Icon } from './symbols';
import { Button, Inside, Small } from './ui';

/** What the reader said about their voice, in this browser: that it may go out of the device, and whether answers are read. */
interface Kept {
  yes?: 'here' | 'out';
  aloud?: boolean;
}
const PLACE = 'asistente-voz';
const keptOnes = (): Kept => {
  try {
    return (JSON.parse(localStorage.getItem(PLACE) ?? '{}') ?? {}) as Kept;
  } catch {
    return {};
  }
};
const never = () => () => {};

/** A question that is said instead of written. It goes to the box, where the reader sees it, and never sends itself. */
export function useDictation(box: RefObject<HTMLTextAreaElement | null>) {
  const can = useSyncExternalStore(
    never,
    () => Boolean(recogniserHere()),
    () => false,
  );
  const [listening, setListening] = useState(false);
  /** Whether some of what is in the box was said. */
  const [spoken, setSpoken] = useState(false);
  const [problem, setProblem] = useState('');
  const [kept, setKept] = useState<Kept>({});
  /** The language this device understands by itself: then nothing goes out of it. */
  const [here, setHere] = useState<string>();
  const [hasVoice, setHasVoice] = useState(false);
  const cut = useRef<() => void>(undefined);

  const stop = () => {
    cut.current?.();
    cut.current = undefined;
    setListening(false);
  };
  const start = () => {
    const maker = recogniserHere();
    if (!maker) return;
    // Or it would hear itself.
    hushAnswer();
    stop();
    setProblem('');
    setListening(true);
    void voiceHere().then((voice) => setHasVoice(Boolean(voice)));
    const before = box.current!.value;
    cut.current = listenTo(maker, {
      here,
      onWords: (words) => {
        const text = joinedTo(before, words, MAX_QUESTION);
        box.current!.value = text;
        box.current!.scrollTop = box.current!.scrollHeight;
        setSpoken(true);
        if (text.length === MAX_QUESTION) stop();
      },
      onEnd: (why = '') => {
        setListening(false);
        setProblem(why);
      },
    });
  };
  const keep = (next: Kept) => {
    setKept(next);
    try {
      localStorage.setItem(PLACE, JSON.stringify(next));
    } catch {
      // Closed or full: it lasts as long as the page.
    }
  };
  /** The question goes: says whether its answer is to be read aloud. */
  const finish = () => {
    stop();
    setSpoken(false);
    setProblem('');
    return Boolean(spoken && kept.aloud && hasVoice);
  };

  const load = useEffectEvent(() => {
    setKept(keptOnes());
    wakeVoices();
    const maker = recogniserHere();
    if (maker) void understoodHere(maker).then(setHere);
  });
  const leave = useEffectEvent(stop);
  useEffect(() => {
    load();
    // Nobody is listened to from a page they do not see.
    const onHidden = () => document.hidden && leave();
    document.addEventListener('visibilitychange', onHidden);
    return () => {
      document.removeEventListener('visibilitychange', onHidden);
      cut.current?.();
    };
  }, []);
  /** A yes for a voice that stays in the device is not one for a voice that leaves it. */
  const agreed = kept.yes === 'out' || Boolean(kept.yes && here);
  return { can, listening, spoken, problem, kept, here, hasVoice, agreed, start, stop, keep, finish };
}
type Dictation = ReturnType<typeof useDictation>;

/** The microphone. The first time it says where the voice goes, and waits for a yes. */
export function Microphone({ dictation }: { dictation: Dictation }) {
  const { can, listening, agreed, here, kept, start, stop, keep } = dictation;
  const [open, setOpen] = useOpen();
  if (!can) return null;
  const asks = !agreed && !listening;
  return (
    <Sheet
      title="Preguntar hablando"
      open={open}
      onOpenChange={(next) => {
        if (!next || asks) setOpen(next);
        else if (listening) stop();
        else start();
      }}
      roomy
      button={
        <Button
          quiet
          aria-label={listening ? 'Dejar de escuchar' : 'Dictar la pregunta'}
          // After the yes it opens nothing: it listens, or stops.
          {...(!asks && !open && { 'aria-haspopup': undefined, 'aria-expanded': undefined })}
          className={cx('size-11 shrink-0 rounded-full px-0 scriptless:hidden', listening && 'bg-tint')}
        >
          {listening ? <span aria-hidden="true" className="working" /> : <Icon name="mic" className="size-6" />}
        </Button>
      }
    >
      <div className="stack min-h-0 overflow-y-auto overscroll-contain px-5 pt-1 pb-5">
        <p>Hablás, y lo que dijiste aparece escrito para que lo revises. No se manda hasta que toques enviar.</p>
        <p>
          {here
            ? 'Tu navegador entiende la voz en este aparato: el audio no sale de él.'
            : 'Tu navegador pasa la voz a texto. Para eso puede mandar el audio a la empresa que lo hace, por ejemplo Google, Apple o Microsoft. Trama no lo recibe.'}
        </p>
        <Small>
          No digas nombres, cédulas ni teléfonos. <Inside href="/privacidad#voz">Más sobre tu voz</Inside>
        </Small>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            strong
            onClick={() => {
              keep({ ...kept, yes: here ? 'here' : 'out' });
              setOpen(false);
              start();
            }}
          >
            Usar el micrófono
          </Button>
          <Button type="button" onClick={() => setOpen(false)}>
            Prefiero escribir
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/** Under the box while somebody dictates: whether it listens, what went wrong, and whether the answer is read. */
export function DictationNews({ dictation: { can, listening, spoken, problem, kept, hasVoice, keep } }: { dictation: Dictation }) {
  if (!can) return null;
  const news = listening
    ? 'Te escucho. Cuando termines, tocá enviar.'
    : problem || (spoken ? 'Revisá lo que se entendió y tocá enviar.' : '');
  return (
    <>
      <p role="status" className={news ? 'pt-1.5 text-center text-small' : 'sr-only'}>
        {news}
      </p>
      {(listening || spoken) && hasVoice && (
        <label className="mx-auto flex min-h-11 w-fit max-w-full items-center gap-2.5 text-small">
          <input
            type="checkbox"
            checked={Boolean(kept.aloud)}
            onChange={({ target }) => keep({ ...kept, aloud: target.checked })}
            className="tick"
          />
          Leer la respuesta en voz alta
        </label>
      )}
    </>
  );
}
