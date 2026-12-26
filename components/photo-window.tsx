'use client';

import { Dialog } from '@base-ui/react/dialog';
import { useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { scaleOf, wholeOf, zoomed } from '@/lib/camera';
import { cx } from './cx';
import { useOpen } from './sheet';
import { Icon } from './symbols';
import { Button, Small } from './ui';
import { Tool, useCamera, useStep } from './window';

/** One picture: small in the page, and large in the window. */
export interface Slide {
  file: string;
  alt: string;
  /** As it is in the page. */
  small: ReactNode;
  /** The address of the largest there is. */
  large: string;
  /** Who took or published it: it goes wherever the picture is. */
  credit: ReactNode;
}

const SIZE = { width: 960, height: 640 };
/** Closer than this only shows the grain. */
const MOST = 4;
const STEP = 1.6;
const NEAR = 2.5;
/** What a finger has to move a picture, in px, to go on to the next one. */
const TURN = 50;

/**
 * The pictures of a page, and a window where each one is seen whole and close, one after the other. In the page they are
 * links to the large picture: that is what they do without JavaScript.
 */
export function PhotoWindow({ slides }: { slides: Slide[] }) {
  const [open, setOpen] = useOpen();
  const [at, setAt] = useState(0);
  const whole = useRef<HTMLDivElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const step = useStep(() => setOpen(false));
  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) step.take();
    else step.giveBack();
  };
  const onPress = (event: MouseEvent, index: number) => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setAt(index);
    onOpenChange(true);
  };
  return (
    <>
      <div ref={links} className="grid grid-cols-3 gap-3">
        {slides.map(({ file, small, large, alt }, index) => (
          <a
            key={file}
            href={large}
            aria-label={`Ampliar la foto: ${alt}`}
            onClick={(event) => onPress(event, index)}
            className={cx('press relative block cursor-zoom-in overflow-hidden rounded-card', !index && 'col-span-3')}
          >
            {small}
            {!index && (
              <span className="absolute right-3 bottom-3 flex size-11 items-center justify-center rounded-full bg-night text-cream">
                <Icon name="whole" />
              </span>
            )}
          </a>
        ))}
      </div>
      <Dialog.Root open={open} onOpenChange={onOpenChange}>
        <Dialog.Portal>
          <Dialog.Popup
            ref={whole}
            aria-label="Fotos"
            // With a finger, no ring around the first control.
            initialFocus={(by) => (by === 'touch' ? whole.current : true)}
            // The picture they were looking at.
            finalFocus={() => links.current?.querySelectorAll('a')[at] ?? true}
            className="fixed inset-0 z-40 h-dvh overflow-hidden bg-paper text-ink transition-opacity duration-200 outline-none data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <Slides slides={slides} at={at} onTurn={setAt} />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

function Slides({ slides, at, onTurn }: { slides: Slide[]; at: number; onTurn: (at: number) => void }) {
  const { stage, box, view, setView, held, dragged, placeOf, hands } = useCamera(SIZE, MOST);
  const scale = scaleOf(view, SIZE, box);
  const slide = slides[at]!;
  const several = slides.length > 1;
  // A whole picture goes only to the sides, to give its place to the next one.
  const close = view.zoom > 1;
  const aside = (SIZE.width / 2 - view.center[0]) * scale;
  const drop = close ? (SIZE.height / 2 - view.center[1]) * scale : 0;

  const turn = (by: number) => {
    const next = Math.min(Math.max(at + by, 0), slides.length - 1);
    setView(wholeOf(SIZE));
    if (next !== at) onTurn(next);
  };
  const closer = (factor: number) => setView((now) => zoomed(now, factor, SIZE, box, [0, 0], MOST));
  /** Where the finger began; nothing when there are two, which are not turning the page. */
  const began = useRef<number>(undefined);
  const onDown = (event: PointerEvent) => {
    began.current = event.isPrimary ? event.clientX : undefined;
    hands.onPointerDown(event);
  };
  // From the event and not from what is drawn: a quick finger is gone before the picture has followed it.
  const onLift = (event: PointerEvent) => {
    hands.onPointerUp(event);
    if (close || !dragged.current) return;
    const by = event.type === 'pointerup' && began.current !== undefined ? event.clientX - began.current : 0;
    turn(Math.abs(by) > TURN ? -Math.sign(by) : 0);
  };
  const onDouble = (event: MouseEvent) => {
    const point = placeOf(event);
    setView((now) => (now.zoom > 1 ? wholeOf(SIZE) : zoomed(now, NEAR, SIZE, box, point, MOST)));
  };
  const onKey = ({ key }: KeyboardEvent) => {
    if (key === 'ArrowRight') turn(1);
    else if (key === 'ArrowLeft') turn(-1);
    else if (key === '+') closer(STEP);
    else if (key === '-') closer(1 / STEP);
  };

  return (
    <div onKeyDown={onKey} className="grid h-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto]">
      <div className="flex items-center justify-between gap-3 border-b border-hair bg-surface p-2 pl-5">
        <p aria-live="polite" className="font-bold">
          {several ? `Foto ${at + 1} de ${slides.length}` : 'Foto'}
        </p>
        <Dialog.Close render={<Button />}>Cerrar</Dialog.Close>
      </div>
      <div
        ref={stage}
        data-stage
        {...hands}
        onPointerDown={onDown}
        onPointerUp={onLift}
        onPointerCancel={onLift}
        onDoubleClick={onDouble}
        className={cx(
          'relative min-h-0 touch-none overflow-hidden select-none',
          close ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in',
        )}
      >
        {scale > 0 &&
          slides.map(
            ({ file, large, alt }, index) =>
              // The ones at its sides are ready before they are asked for.
              Math.abs(index - at) < 2 && (
                <img
                  key={file}
                  src={large}
                  alt={alt}
                  aria-hidden={index !== at || undefined}
                  draggable={false}
                  {...SIZE}
                  style={{
                    transform: `translate(-50%, -50%) translate(${aside + (index - at) * box.width}px, ${index === at ? drop : 0}px) scale(${index === at ? scale : scaleOf(wholeOf(SIZE), SIZE, box)})`,
                  }}
                  className={cx(
                    'absolute top-1/2 left-1/2 max-w-none',
                    !held && 'ease-out transition-transform duration-250 motion-reduce:transition-none',
                    index !== at && close && 'invisible',
                  )}
                />
              ),
          )}
      </div>
      <div className="space-y-2 border-t border-hair bg-surface px-5 pt-3 pb-[max(--spacing(3),env(safe-area-inset-bottom))]">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {several && <Tool label="Foto anterior" d="M12.5 4l-6 6 6 6" off={at === 0} onPress={() => turn(-1)} />}
          <Tool label="Alejar" d="M3 10h14" off={!close} onPress={() => closer(1 / STEP)} />
          <Tool label="Acercar" d="M10 3v14M3 10h14" off={view.zoom >= MOST} onPress={() => closer(STEP)} />
          {several && <Tool label="Foto siguiente" d="M7.5 4l6 6-6 6" off={at === slides.length - 1} onPress={() => turn(1)} />}
        </div>
        <div className="mx-auto max-h-[30dvh] max-w-text overflow-y-auto overscroll-contain text-center">
          <p>{slide.alt}</p>
          {slide.credit}
          <Small muted>
            <span className="hidden pointer-coarse:inline">
              {several && 'Pasá a otra con un dedo. '}Acercá con dos dedos o tocando dos veces.
            </span>
            <span className="pointer-coarse:hidden">Acercá con la rueda o con doble clic{several && ', y pasá con las flechas'}.</span>
          </Small>
        </div>
      </div>
    </div>
  );
}
