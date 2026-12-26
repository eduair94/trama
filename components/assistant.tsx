'use client';

import { useEffect, useEffectEvent, useId, useRef, useState, type KeyboardEvent, type ReactNode, type SubmitEvent } from 'react';
import {
  ASKED,
  keepChats,
  keepOpen,
  openedChat,
  readChats,
  saidIn,
  takeQuestion,
  textOf,
  withTurns,
  type Chat,
  type Turn,
} from '@/lib/chats';
import { chooseEngine, chosenEngine, isKept } from '@/lib/chosen';
import { eventsOf, lastOf, MAX_QUESTION, type Event as Told } from '@/lib/conversation';
import { dayOf, shortDate } from '@/lib/dates';
import { nameOf, type Engine } from '@/lib/engines';
import { withoutMarks } from '@/lib/marks';
import { askPuter, canReachPuter, leavePuter } from '@/lib/puter';
import { Answer } from './answer';
import { Copy } from './copy';
import { cx } from './cx';
import { EngineChoice } from './engine';
import { input } from './search-input';
import { Tick } from './symbols';
import { Box, Bullets, Button, Details, Inside, Notice, Row, Small } from './ui';

/** What the assistant said, what it comes from, and what can be asked after it. */
const Said = ({ turn, onAsk, onAgain }: { turn: Turn; onAsk?: (question: string) => void; onAgain?: () => void }) => (
  <Box className="space-y-5">
    {turn.failed ? <p>{turn.text}</p> : <Answer text={turn.text} />}
    {Boolean(turn.from?.length) && (
      <div>
        <p className="mb-1 font-bold">{turn.only || turn.help ? 'Páginas del sitio' : 'De dónde sale'}</p>
        <Bullets
          items={turn.from!.map(({ href, title }) => (
            <Inside key={href} href={href}>
              {title}
            </Inside>
          ))}
        />
      </div>
    )}
    <div className="flex flex-wrap items-center gap-2">
      {!turn.failed && <Copy text={withoutMarks(turn.text, window.location.origin)} label="Copiar la respuesta" />}
      {onAgain && (
        <Button type="button" onClick={onAgain}>
          Volver a preguntar
        </Button>
      )}
    </div>
    {turn.with && <Small muted>Escrita con {turn.with} y revisada por Trama.</Small>}
    {onAsk && Boolean(turn.next?.length) && <Questions title="También podés preguntar" questions={turn.next!} onAsk={onAsk} />}
  </Box>
);

const Questions = ({ title, questions, onAsk }: { title: string; questions: readonly string[]; onAsk: (question: string) => void }) => (
  <div className="scriptless:hidden">
    <p className="mb-2 font-bold">{title}</p>
    <ul className="flex flex-wrap gap-2">
      {questions.map((question) => (
        <li key={question} className="max-w-full">
          <Button type="button" className="text-left wrap-anywhere" onClick={() => onAsk(question)}>
            {question}
          </Button>
        </li>
      ))}
    </ul>
  </div>
);

/** Leaves it as a file of the reader. */
function save(chat: Chat) {
  const address = URL.createObjectURL(new Blob([textOf(chat, window.location.origin)], { type: 'text/plain' }));
  const link = Object.assign(document.createElement('a'), { href: address, download: 'conversacion-con-trama.txt' });
  link.click();
  setTimeout(() => URL.revokeObjectURL(address), 60_000);
}

/** One conversation of the list: to open it, call it another way, take it away or delete it. */
function Kept({
  chat,
  open,
  onOpen,
  onRename,
  onDelete,
}: {
  chat: Chat;
  open: boolean;
  onOpen: () => void;
  onRename: (title: string) => void;
  onDelete: () => void;
}) {
  const [naming, setNaming] = useState(false);
  const id = useId();
  const rename = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = String(new FormData(event.currentTarget).get('nombre')).trim();
    if (title) onRename(title);
    setNaming(false);
  };
  return (
    <Row compact aria-current={open || undefined}>
      <p className={cx('wrap-anywhere', open && 'font-bold')}>
        {chat.title}
        <span className="block text-small font-normal text-muted">
          {shortDate(dayOf(new Date(chat.at)))}
          {open && ', abierta'}
        </span>
      </p>
      {naming ? (
        <form onSubmit={rename} className="flex flex-wrap items-end gap-2">
          <div className="min-w-0 grow">
            <label htmlFor={id} className="mb-1 block font-bold">
              Nombre nuevo
            </label>
            <input id={id} name="nombre" defaultValue={chat.title} maxLength={60} autoFocus autoComplete="off" className={input} />
          </div>
          <Button strong className="min-h-12">
            Guardar
          </Button>
        </form>
      ) : (
        <div className="flex flex-wrap gap-2">
          {!open && (
            <Button type="button" onClick={onOpen}>
              Abrir
            </Button>
          )}
          <Button type="button" onClick={() => setNaming(true)}>
            Cambiar el nombre
          </Button>
          <Button type="button" onClick={() => save(chat)}>
            Descargar
          </Button>
          <Button type="button" onClick={onDelete}>
            Borrar
          </Button>
        </div>
      )}
    </Row>
  );
}

const FAILED = 'No se pudo contestar. Revisá la conexión y probá de nuevo.';
const STOPPED = 'Paraste la respuesta.';

/** The model runs here: what the server wants to ask it goes to Puter, and what it says goes back. */
async function answerHere({ id, ask }: Extract<Told, { type: 'model' }>, stopped: AbortSignal) {
  const answer = await askPuter(ask);
  if (stopped.aborted) return;
  // When it does not arrive, neither does the rest of the answer, and that says so.
  await fetch('/api/asistente', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...answer }),
    signal: stopped,
  }).catch(() => {});
}

/**
 * The conversation with the assistant. Each question goes whole to `/api/asistente` with what was said before, because
 * nobody else keeps it: the conversations are in this browser (`lib/chats.ts`). Without JavaScript the form is the search.
 * `phones`: the box of who to call. `paid`: Trama pays for a model, so nobody has to choose one.
 */
export function Assistant({ samples, phones, paid }: { samples: readonly string[]; phones: ReactNode; paid: boolean }) {
  const [engine, setEngine] = useState<Engine | undefined>(paid ? { by: 'trama' } : undefined);
  const chosen = useRef(engine);
  const [chats, setChats] = useState<Chat[]>([]);
  const [kept, setKept] = useState(false);
  const [shown, show] = useState<string>();
  /** What it is doing, only while it does. */
  const [steps, setSteps] = useState<string[]>();
  const [inDanger, setInDanger] = useState(false);
  const [deleted, setDeleted] = useState<Chat[]>();
  const asking = useRef<AbortController>(undefined);
  const box = useRef<HTMLTextAreaElement>(null);
  const lastQuestion = useRef<HTMLDivElement>(null);
  const turns = chats.find(({ id }) => id === shown)?.turns ?? [];
  const question = turns.findLastIndex(({ by }) => by === 'reader');

  /** The same as in the state, for what goes on while an answer comes. */
  const now = useRef({ chats, kept });
  const place = useRef(shown);
  const change = (next: Partial<typeof now.current>) => {
    now.current = { ...now.current, ...next };
    keepChats(now.current.chats, now.current.kept);
    setChats(now.current.chats);
    setKept(now.current.kept);
  };
  const setShown = (id?: string) => {
    place.current = id;
    keepOpen(id);
    show(id);
  };
  const put = (id: string, said: Turn[]) => change({ chats: withTurns(now.current.chats, id, said, Date.now()) });

  async function ask(text: string, before: Turn[] = turns, id: string = shown ?? crypto.randomUUID()) {
    const asked = text.trim().slice(0, MAX_QUESTION);
    if (!asked || asking.current) return;
    const said: Turn[] = [...before, { by: 'reader', text: asked }];
    // Also when it is the answer with the phones that is asked for again.
    const danger = now.current.chats.some((chat) => chat.id === id && chat.turns.some(({ only }) => only === 'phones'));
    const stop = new AbortController();
    asking.current = stop;
    setShown(id);
    setSteps([]);
    setInDanger(false);
    setDeleted(undefined);
    put(id, said);
    let help = false;
    let answer: Turn | undefined;
    const by: Engine = chosen.current ?? { by: 'trama' };
    try {
      const response = await fetch('/api/asistente', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ said: lastOf(saidIn(said)), danger, engine: by }),
        signal: stop.signal,
      });
      for await (const event of eventsOf(response)) {
        if (event.type === 'step') setSteps((all) => all && [...all, event.text]);
        else if (event.type === 'help') setInDanger((help = true));
        else if (event.type === 'model') void answerHere(event, stop.signal);
        else if (event.type === 'failed') answer = { by: 'trama', text: event.text, failed: true };
        else {
          const { text, from, next, only, choose } = event;
          answer = { by: 'trama', text, from, next, only, choose, with: by.by === 'trama' || only ? undefined : nameOf(by) };
        }
      }
    } catch {
      answer = { by: 'trama', text: stop.signal.aborted ? STOPPED : FAILED, failed: true };
    }
    // The reader left this conversation, or the page: there is nobody to tell.
    if (asking.current !== stop) return;
    asking.current = undefined;
    setSteps(undefined);
    put(id, [...said, { ...(answer ?? { by: 'trama', text: FAILED, failed: true }), ...(help && { help }) }]);
  }
  const leave = () => {
    const work = asking.current;
    asking.current = undefined;
    work?.abort();
    setSteps(undefined);
  };
  const open = (id?: string) => {
    leave();
    setShown(id);
    setDeleted(undefined);
  };
  const remove = (gone: Chat[]) => {
    if (gone.some(({ id }) => id === shown)) open(undefined);
    change({ chats: chats.filter((chat) => !gone.includes(chat)) });
    setDeleted(gone);
  };

  const load = useEffectEvent(() => {
    now.current = readChats();
    const before = chosenEngine();
    // Trama's may not be there any more.
    chosen.current = before && (before.by !== 'trama' || paid) ? before : paid ? { by: 'trama' } : undefined;
    setEngine(chosen.current);
    setChats(now.current.chats);
    setKept(now.current.kept);
  });
  const answerWaiting = useEffectEvent(() => {
    const waiting = takeQuestion();
    if (!waiting) return;
    // It starts a conversation: the one that was open stays as it is, and an answer on its way stops.
    leave();
    void ask(waiting, [], crypto.randomUUID());
  });
  useEffect(() => {
    // Only a document that began here may talk to Puter. What was asked waits in the browser.
    if (!canReachPuter()) return window.location.reload();
    load();
    setShown(openedChat());
    answerWaiting();
    // When another tab stops keeping them, this one stays with those it shows.
    const onStorage = () => (now.current.kept && !readChats().kept ? change({ kept: false }) : load());
    const onAsked = () => answerWaiting();
    window.addEventListener('storage', onStorage);
    window.addEventListener(ASKED, onAsked);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(ASKED, onAsked);
      const work = asking.current;
      asking.current = undefined;
      work?.abort();
    };
  }, []);
  // The question goes to the top, with room below for its answer.
  const busy = Boolean(steps);
  useEffect(() => {
    if (!busy) return;
    lastQuestion.current?.scrollIntoView({ block: 'start' });
    // The button that asked it is gone.
    if (document.activeElement === document.body) lastQuestion.current?.focus({ preventScroll: true });
  }, [busy, shown]);

  const send = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    // The same button stops it: the focus has nowhere to go if one takes the place of the other.
    if (asking.current) return asking.current.abort();
    if (!box.current!.value.trim()) return;
    void ask(box.current!.value);
    box.current!.value = '';
  };
  /** Enter sends where there is a keyboard. On a phone it makes a new line, as everywhere else. */
  const onKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing || !matchMedia('(hover: hover)').matches) return;
    event.preventDefault();
    if (!asking.current) event.currentTarget.form!.requestSubmit();
  };
  const again = () => void ask(turns[question]!.text, turns.slice(0, question));

  const unanswered = !busy && Boolean(turns.at(-1)?.choose);
  const keep = (next?: Engine, stays = false) => {
    // Whoever changes leaves it: nobody else on this device goes on with that account.
    if (chosen.current?.by === 'puter' && next?.by !== 'puter') void leavePuter().catch(() => {});
    chooseEngine(next, stays);
    chosen.current = next ?? (paid ? { by: 'trama' } : undefined);
    setEngine(chosen.current);
  };
  const use = (next?: Engine, stays?: boolean) => {
    keep(next, stays);
    // As the conversation is now: checking a key takes a while, and the reader may have gone on in it or opened another.
    const here = now.current.chats.find(({ id }) => id === place.current)?.turns ?? [];
    const at = here.findLastIndex(({ by }) => by === 'reader');
    // What was asked before choosing gets its answer now.
    if (next && here.at(-1)?.choose && !asking.current) void ask(here[at]!.text, here.slice(0, at), place.current);
    else box.current?.focus();
  };

  return (
    <div className="space-y-6">
      {turns.length > 0 && (
        <section aria-label="Conversación" className="max-w-text space-y-4">
          {turns.map((turn, index) => {
            const last = index === turns.length - 1 && !busy;
            return turn.by === 'reader' ? (
              <div key={index} ref={index === question ? lastQuestion : undefined} tabIndex={-1} className="flex justify-end outline-none">
                <p className="rounded-card bg-tint px-5 py-3 wrap-anywhere whitespace-pre-wrap">
                  <span className="sr-only">Tu pregunta: </span>
                  {turn.text}
                </p>
              </div>
            ) : (
              <div key={index} className="space-y-4">
                {turn.help && phones}
                <Said turn={turn} onAsk={last ? ask : undefined} onAgain={last ? again : undefined} />
              </div>
            );
          })}
          {!busy && question === turns.length - 1 && (
            <Button type="button" onClick={again}>
              Volver a preguntar
            </Button>
          )}
        </section>
      )}
      <div role="status" className="max-w-text space-y-4">
        {busy && (
          <>
            {inDanger && phones}
            <ul className="space-y-1.5">
              {steps!.map((step, index) => (
                <li key={index} className={cx('flex items-baseline gap-2 wrap-anywhere', index < steps!.length - 1 && 'text-muted')}>
                  {index < steps!.length - 1 ? <Tick /> : <span aria-hidden="true">…</span>}
                  {step}
                </li>
              ))}
            </ul>
          </>
        )}
        {!busy && turns.length > 0 && !turns.at(-1)!.failed && turns.at(-1)!.by === 'trama' && (
          <span className="sr-only">Llegó la respuesta.</span>
        )}
      </div>
      <EngineChoice
        engine={engine}
        paid={paid}
        wanted={!engine || unanswered}
        onChoose={use}
        // Going through the list neither asks nor takes the focus away.
        onModel={(model) => engine && 'key' in engine && keep({ ...engine, model }, isKept())}
      />
      <form action="/buscar" onSubmit={send} className="max-w-text space-y-3">
        <div>
          <label htmlFor="pregunta" className="mb-1 block font-bold">
            {turns.length ? 'Otra pregunta' : 'Tu pregunta'}
          </label>
          <p id="pregunta-nota" className="mb-1.5 text-small">
            No pongas nombres, cédulas ni teléfonos.
          </p>
          <textarea
            ref={box}
            id="pregunta"
            name="q"
            rows={3}
            required
            maxLength={MAX_QUESTION}
            aria-describedby="pregunta-nota"
            onKeyDown={onKey}
            className={cx(input, 'field-sizing-content min-h-24')}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {/* The second press of a double one is not to stop what the first one asked. */}
          <Button strong formNoValidate={busy} onClick={(event) => event.detail > 1 && event.preventDefault()}>
            {busy ? 'Parar' : 'Preguntar'}
          </Button>
          {turns.length > 0 && (
            <Button
              type="button"
              onClick={() => {
                open(undefined);
                box.current?.focus();
              }}
            >
              Nueva conversación
            </Button>
          )}
        </div>
      </form>
      {!turns.length && <Questions title="Por ejemplo" questions={samples} onAsk={ask} />}
      {deleted && (
        <div className="max-w-text space-y-2">
          <Notice>{deleted.length > 1 ? 'Borraste todas las conversaciones.' : 'Borraste la conversación.'}</Notice>
          <Button
            type="button"
            autoFocus
            onClick={() => {
              change({ chats: [...chats, ...deleted].sort((a, b) => b.at - a.at) });
              setDeleted(undefined);
              box.current?.focus();
            }}
          >
            Deshacer
          </Button>
        </div>
      )}
      {chats.length > 0 && (
        <Details summary={`Tus conversaciones (${chats.length})`} className="max-w-text">
          <label className="flex min-h-11 items-center gap-2.5">
            <input type="checkbox" checked={kept} onChange={({ target }) => change({ kept: target.checked })} className="tick" />
            Guardarlas en este aparato
          </label>
          <Small muted className="mb-3">
            {kept
              ? 'Quedan en este navegador hasta que las borres. Cualquiera que lo use puede leerlas.'
              : 'Se borran al cerrar la pestaña. Guardalas sólo si nadie más usa este aparato.'}
          </Small>
          <ul>
            {chats.map((chat) => (
              <Kept
                key={chat.id}
                chat={chat}
                open={chat.id === shown}
                onOpen={() => open(chat.id)}
                onRename={(title) => change({ chats: chats.map((one) => (one.id === chat.id ? { ...one, title } : one)) })}
                onDelete={() => remove([chat])}
              />
            ))}
          </ul>
          {chats.length > 1 && (
            <Button type="button" onClick={() => remove(chats)}>
              Borrar todas
            </Button>
          )}
        </Details>
      )}
    </div>
  );
}
