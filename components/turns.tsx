'use client';

import type { ReactNode } from 'react';
import type { Turn } from '@/lib/chats';
import { withoutMarks } from '@/lib/marks';
import { Aloud } from './aloud';
import { Answer } from './answer';
import { Copy } from './copy';
import { cx } from './cx';
import { Icon, Mark, Tick } from './symbols';
import { Button, Details, Inside } from './ui';

/** What the reader wrote: to the right, on a tint, under the pictures that came with it. */
export const Asked = ({ turn: { text, pictures, seen } }: { turn: Turn }) => (
  <div className="flex flex-col items-end gap-2 pl-10">
    {pictures && (
      <ul className="flex flex-wrap justify-end gap-2">
        {pictures.map((picture, index) => (
          <li key={index}>
            <img
              src={picture}
              alt={`Imagen adjunta ${index + 1}`}
              className={cx('rounded-card border border-hair', pictures.length > 1 ? 'size-24 object-cover' : 'max-h-48 max-w-full')}
            />
          </li>
        ))}
      </ul>
    )}
    <p className="rounded-br-sm rounded-card bg-tint px-4 py-2.5 wrap-anywhere whitespace-pre-wrap">
      <span className="sr-only">Tu pregunta: </span>
      {text}
    </p>
    {seen && (
      <div className="w-full">
        <Details summary="Qué se leyó en la imagen">
          <p className="text-small wrap-anywhere whitespace-pre-wrap">{seen}</p>
        </Details>
      </div>
    )}
  </div>
);

/** Who speaks, over what it says or is doing. */
export const FromTrama = ({ by, children }: { by?: string; children: ReactNode }) => (
  <div className="max-w-text space-y-3">
    <p className="flex flex-wrap items-center gap-x-2 text-small">
      <Mark className="size-5 shrink-0" />
      <b>Trama</b>
      {by && <span className="text-muted">Escrita con {by}</span>}
    </p>
    {children}
  </div>
);

/** What it is doing, step by step, until it answers. */
export const Steps = ({ steps }: { steps: string[] }) => (
  <ul className="space-y-1">
    {steps.map((step, index) => {
      const done = index < steps.length - 1;
      return (
        <li key={index} className={cx('flex items-center gap-2 wrap-anywhere', done && 'text-small text-muted')}>
          {done ? <Tick /> : <span aria-hidden="true" className="working" />}
          {step}
        </li>
      );
    })}
  </ul>
);

/** Questions that are asked with one press. */
export const Questions = ({
  title,
  questions,
  onAsk,
  className,
}: {
  title: string;
  questions: readonly string[];
  onAsk: (question: string) => void;
  className?: string;
}) => (
  <div className={cx('scriptless:hidden', className)}>
    <p className="mb-2 text-small font-bold text-muted">{title}</p>
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {questions.map((question) => (
        <li key={question} className="flex">
          <button
            type="button"
            onClick={() => onAsk(question)}
            className="press leading-snug min-h-12 w-full cursor-pointer rounded-card border border-line bg-surface px-4 py-2.5 text-left wrap-anywhere text-link hover:border-link hover:bg-tint"
          >
            {question}
          </button>
        </li>
      ))}
    </ul>
  </div>
);

/** Neither what went wrong nor a list of pages is an answer to take away. */
const canCopy = ({ failed, only }: Turn) => !failed && only !== 'pages';

/** What the assistant said, what it comes from, and what can be asked after it. */
export const Said = ({ turn, onAsk, onAgain }: { turn: Turn; onAsk?: (question: string) => void; onAgain?: () => void }) => (
  <FromTrama by={turn.with}>
    {turn.failed ? <p>{turn.text}</p> : <Answer text={turn.text} />}
    {Boolean(turn.from?.length) && (
      <div>
        <p className="mb-2 text-small font-bold text-muted">{turn.only || turn.help ? 'Páginas del sitio' : 'De dónde sale'}</p>
        <ul className="flex flex-wrap gap-2">
          {turn.from!.map(({ href, title }) => (
            <li key={href} className="max-w-full">
              <Inside
                href={href}
                className="press leading-tight flex min-h-11 items-center rounded-control border border-line bg-surface px-3 py-1.5 text-small font-bold wrap-anywhere no-underline hover:border-link hover:underline"
              >
                {title}
              </Inside>
            </li>
          ))}
        </ul>
      </div>
    )}
    {(canCopy(turn) || onAgain) && (
      <div className="-ml-2.5 flex flex-wrap">
        {canCopy(turn) && <Aloud text={turn.text} />}
        {canCopy(turn) && <Copy quiet text={withoutMarks(turn.text, window.location.origin)} />}
        {onAgain && <Again onAgain={onAgain} />}
      </div>
    )}
    {onAsk && Boolean(turn.next?.length) && <Questions title="También podés preguntar" questions={turn.next!} onAsk={onAsk} />}
  </FromTrama>
);

export const Again = ({ onAgain }: { onAgain: () => void }) => (
  <Button type="button" quiet onClick={onAgain}>
    <Icon name="again" className="size-4.5" />
    Volver a preguntar
  </Button>
);
