'use client';

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type SubmitEvent,
} from 'react';
import { ABOUT_IT, MAX_PICTURES, filesIn, pictureFrom, type Picture } from '@/lib/attached';
import { ASKED, keepChats, keepOpen, openedChat, readChats, saidIn, takeQuestion, withTurns, type Chat, type Turn } from '@/lib/chats';
import { chooseEngine, chosenEngine, isKept } from '@/lib/chosen';
import { eventsOf, lastOf, MAX_QUESTION, type Event as Told } from '@/lib/conversation';
import { nameOf, type Engine } from '@/lib/engines';
import { plural } from '@/lib/text';
import { askPuter, canReachPuter, leavePuter, placesOf } from '@/lib/puter';
import { Chats } from './chats';
import { cx } from './cx';
import { EngineChoice, EngineWanted } from './engine';
import { Sheet, useOpen } from './sheet';
import { Cross, Icon } from './symbols';
import { Again, Asked, FromTrama, Questions, Said, Steps } from './turns';
import { Button } from './ui';

const FAILED = 'No se pudo contestar. Revisá la conexión y probá de nuevo.';
const STOPPED = 'Paraste la respuesta.';

/** The model runs here: what the server wants to ask it goes to Puter, and what it says goes back. */
async function answerHere({ id, ask }: Extract<Told, { type: 'model' }>, pictures: string[], stopped: AbortSignal) {
  const answer = await askPuter(ask, pictures);
  if (stopped.aborted) return;
  // When it does not arrive, neither does the rest of the answer, and that says so.
  await fetch('/api/asistente', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...answer }),
    signal: stopped,
  }).catch(() => {});
}

/** A sheet, or a panel on a wide screen, that keeps its own state. */
function Aside({
  title,
  button,
  children,
}: {
  title: string;
  button: ReactElement;
  children: ReactNode | ((close: () => void) => ReactNode);
}) {
  const [open, setOpen] = useOpen();
  return (
    <Sheet title={title} button={button} open={open} onOpenChange={setOpen} roomy>
      <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pt-1 pb-5">
        {typeof children === 'function' ? children(() => setOpen(false)) : children}
      </div>
    </Sheet>
  );
}

/** Whoever has a keyboard goes on writing. On a phone it would come up over what there is to read. */
const hasKeyboard = () => matchMedia('(hover: hover)').matches;

/**
 * The conversation with the assistant: what was said, and the box to go on at the foot of the window. Each question goes whole to `/api/asistente` with what was said before, because
 * nobody else keeps it: the conversations are in this browser (`lib/chats.ts`). Without JavaScript the form is the search.
 * `welcome`: what is said before the first question. `about`: what it does and who reads it. `phones`: the box of who to
 * call. `paid`: Trama pays for a model, so nobody has to choose one.
 */
export function Assistant({
  title,
  welcome,
  about,
  samples,
  phones,
  paid,
}: {
  title: string;
  welcome: ReactNode;
  about: ReactNode;
  samples: readonly string[];
  phones: ReactNode;
  paid: boolean;
}) {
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
  const heading = useRef<HTMLHeadingElement>(null);
  const lastQuestion = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const [below, setBelow] = useState(false);
  const [choosing, setChoosing] = useState<false | 'ways' | 'key'>(false);
  /** Whether it closes because somebody was chosen: then the reader goes on writing. */
  const picked = useRef(false);
  /** Those of the question that is being written, and what went wrong with one. */
  const [added, setAdded] = useState<Picture[]>([]);
  const [refused, setRefused] = useState('');
  /** Pictures on their way to the box, and whether the question waits for them to go. */
  const [opening, setOpening] = useState(0);
  const waits = useRef(false);
  const files = useRef<HTMLInputElement>(null);
  /** The ones sent since the page opened, by their small copy: whoever asks again sends what can be read. */
  const wholes = useRef(new Map<string, string>());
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

  async function ask(
    text: string,
    before: Turn[] = turns,
    id: string = shown ?? crypto.randomUUID(),
    { pictures, seen }: Pick<Turn, 'pictures' | 'seen'> = {},
  ) {
    const asked = (text.trim() || (pictures ? ABOUT_IT : '')).slice(0, MAX_QUESTION);
    if (!asked || asking.current) return;
    waits.current = false;
    let said: Turn[] = [...before, { by: 'reader', text: asked, ...(pictures && { pictures }), ...(seen && { seen }) }];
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
    // What was read in them once is not read again. Nor do they leave the browser while there is nobody to look at them.
    const sent = chosen.current && !seen ? (pictures ?? []).map((small) => wholes.current.get(small) ?? small) : [];
    try {
      const response = await fetch('/api/asistente', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          said: lastOf(saidIn(said)),
          danger,
          engine: by,
          pictures: by.by === 'puter' ? placesOf(sent) : sent,
        }),
        signal: stop.signal,
      });
      for await (const event of eventsOf(response)) {
        if (event.type === 'step') setSteps((all) => all && [...all, event.text]);
        else if (event.type === 'help') setInDanger((help = true));
        else if (event.type === 'model') void answerHere(event, sent, stop.signal);
        else if (event.type === 'seen') said = [...before, { ...said.at(-1)!, seen: event.text }];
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
    waits.current = false;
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
  // The question goes to the top, with room below for its answer. So does the last one of a conversation that is opened.
  const busy = Boolean(steps);
  const seen = useRef<string>(undefined);
  useEffect(() => {
    if (!busy && seen.current === shown) return;
    seen.current = shown;
    lastQuestion.current?.scrollIntoView({ block: 'start', behavior: busy ? 'auto' : 'instant' });
    // The button that asked it is gone.
    if (busy && document.activeElement === document.body) lastQuestion.current?.focus({ preventScroll: true });
  }, [busy, shown]);
  // More to read under the box: a button takes there.
  const talking = turns.length > 0;
  useEffect(() => {
    if (!talking) return;
    const watcher = new IntersectionObserver(([entry]) => setBelow(!entry!.isIntersecting && entry!.boundingClientRect.top > 0), {
      rootMargin: '0px 0px -128px',
    });
    watcher.observe(end.current!);
    return () => watcher.disconnect();
  }, [talking]);

  const send = (event: SubmitEvent<HTMLFormElement>) => {
    // The form of a key opens from here, and React tells its parents: that one is not a question.
    if (event.target !== event.currentTarget) return;
    event.preventDefault();
    // The same button stops it: the focus has nowhere to go if one takes the place of the other.
    if (asking.current) return asking.current.abort();
    // A picture that is still being opened goes with its question.
    if (opening) return void (waits.current = true);
    if (!box.current!.value.trim() && !added.length) return;
    for (const { small, whole } of added) wholes.current.set(small, whole);
    void ask(box.current!.value, undefined, undefined, added.length ? { pictures: added.map(({ small }) => small) } : {});
    setAdded([]);
    setRefused('');
    box.current!.value = '';
    if (!hasKeyboard()) box.current!.blur();
  };
  /** Enter sends where there is a keyboard. On a phone it makes a new line, as everywhere else. */
  const onKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing || !hasKeyboard()) return;
    event.preventDefault();
    if (!asking.current) event.currentTarget.form!.requestSubmit();
  };
  const attach = async (given: File[]) => {
    if (!given.length) return;
    setOpening((now) => now + 1);
    const found = await Promise.all(given.slice(0, MAX_PICTURES).map(pictureFrom));
    setOpening((now) => now - 1);
    const good = found.filter((one) => one !== undefined);
    const room = MAX_PICTURES - added.length;
    // Without one of them the reader may not want to ask.
    if (good.length < found.length) waits.current = false;
    // The same one twice is once.
    setAdded((now) => [...new Map([...now, ...good].map((one) => [one.small, one])).values()].slice(0, MAX_PICTURES));
    setRefused(
      good.length < found.length
        ? 'No se pudo abrir esa imagen. Probá con una foto o una captura de pantalla.'
        : given.length > room
          ? `Van hasta ${MAX_PICTURES} imágenes por pregunta.`
          : '',
    );
  };
  useEffect(() => {
    if (opening || !waits.current) return;
    waits.current = false;
    // Pressing the button while an answer comes is what stops it.
    if (!asking.current) box.current!.form!.requestSubmit();
  }, [opening]);
  /** What is pasted or dropped, when it is a file. Words go on to the box. */
  const take = (event: { preventDefault: () => void }, data: DataTransfer | null) => {
    const found = filesIn(data);
    if (!found.length) return;
    event.preventDefault();
    void attach(found);
  };
  const again = () => void ask(turns[question]!.text, turns.slice(0, question), undefined, turns[question]);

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
    picked.current = true;
    setChoosing(false);
    // As the conversation is now: checking a key takes a while, and the reader may have gone on in it or opened another.
    const here = now.current.chats.find(({ id }) => id === place.current)?.turns ?? [];
    const at = here.findLastIndex(({ by }) => by === 'reader');
    // What was asked before choosing gets its answer now.
    if (next && here.at(-1)?.choose && !asking.current) void ask(here[at]!.text, here.slice(0, at), place.current, here[at]);
    else if (hasKeyboard()) box.current?.focus();
  };

  const begin = () => {
    open(undefined);
    window.scrollTo({ top: 0, behavior: 'instant' });
    (hasKeyboard() ? box : heading).current?.focus({ preventScroll: true });
  };
  const chatsList = (close?: () => void) => (
    <Chats
      chats={chats}
      shown={shown}
      kept={kept}
      deleted={deleted}
      onOpen={(id) => {
        open(id);
        close?.();
      }}
      onRename={(id, name) => change({ chats: chats.map((one) => (one.id === id ? { ...one, title: name } : one)) })}
      onDelete={remove}
      onUndo={() => {
        change({ chats: [...chats, ...deleted!].sort((a, b) => b.at - a.at) });
        setDeleted(undefined);
      }}
      onKeep={(next) => change({ kept: next })}
    />
  );
  const how = (className?: string) => (
    <Aside
      title="Cómo funciona"
      button={
        <Button quiet className={className}>
          <Icon name="info" />
          Cómo funciona
        </Button>
      }
    >
      {about}
    </Aside>
  );
  const last = turns.at(-1);
  const answer = !busy && last?.by === 'trama' ? last : undefined;

  return (
    <div
      data-talking={talking || undefined}
      className="mx-auto w-full max-w-page md:grid md:grid-cols-[17rem_minmax(0,1fr)] md:gap-5 scriptless:block"
    >
      <section
        data-chrome
        aria-labelledby="conversaciones"
        className="top-header max-h-[calc(100dvh-var(--spacing-header))] space-y-3 self-start overflow-y-auto overscroll-contain py-6 pl-5 max-md:hidden md:sticky scriptless:hidden"
      >
        <Button type="button" className="w-full" onClick={begin}>
          <Icon name="add" />
          Nueva conversación
        </Button>
        <h2 id="conversaciones" className="pt-3 text-h3">
          Tus conversaciones
        </h2>
        {chatsList()}
        {how('-ml-2.5')}
      </section>
      <div className="flex min-h-[calc(100dvh-var(--spacing-header))] min-w-0 flex-col">
        <div
          data-chrome
          className="chat-bar top-header z-10 flex flex-wrap items-center justify-between gap-x-1 border-b border-hair bg-paper px-2.5 py-1 md:hidden scriptless:hidden pinned:sticky"
        >
          <Aside
            title="Tus conversaciones"
            button={
              <Button quiet>
                <Icon name="chats" />
                Historial
              </Button>
            }
          >
            {chatsList}
          </Aside>
          {talking ? (
            <Button type="button" quiet onClick={begin}>
              <Icon name="add" />
              Nueva
              <span className="sr-only"> conversación</span>
            </Button>
          ) : (
            how()
          )}
        </div>
        <div
          className={cx(
            'chat-said mx-auto w-full max-w-[calc(var(--container-text)+40px)] flex-1 px-5',
            talking ? 'pt-4 pb-4 md:pt-8' : 'flex flex-col justify-center gap-6 py-6',
          )}
        >
          <div className={talking ? 'sr-only' : 'stack'}>
            <h1 ref={heading} tabIndex={-1} className="text-h2 outline-none focus-visible:shadow-none">
              {title}
            </h1>
            {!talking && welcome}
          </div>
          {!talking && <Questions title="Por ejemplo" questions={samples} onAsk={ask} />}
          {talking && (
            <section aria-label="Conversación" className="space-y-7">
              {turns.slice(0, question).map((turn, index) =>
                turn.by === 'reader' ? (
                  <Asked key={index} turn={turn} />
                ) : (
                  <div key={index} className="space-y-4">
                    {turn.help && phones}
                    <Said turn={turn} />
                  </div>
                ),
              )}
              {/* As tall as the room there is, so that the question can be at its top. */}
              <div key="last" className="min-h-[calc(100dvh-var(--spacing-header)-11rem)] space-y-5">
                <div ref={lastQuestion} tabIndex={-1} className="outline-none focus-visible:shadow-none">
                  <Asked turn={turns[question]!} />
                </div>
                <div role="status" className={cx('space-y-4', !busy && 'mb-0!')}>
                  {busy && (
                    <>
                      {inDanger && phones}
                      <FromTrama>
                        <Steps steps={steps!.length ? steps! : ['Leo tu pregunta']} />
                      </FromTrama>
                    </>
                  )}
                  {answer && !answer.failed && <span className="sr-only">Llegó la respuesta.</span>}
                </div>
                {answer && (
                  <div className="arrives space-y-4">
                    {answer.help && phones}
                    <Said turn={answer} onAsk={ask} onAgain={!answer.choose || engine ? again : undefined} />
                    {unanswered && <EngineWanted engine={engine} onChoose={use} onKey={() => setChoosing('key')} />}
                  </div>
                )}
                {!busy && last?.by === 'reader' && <Again onAgain={again} />}
                <div ref={end} className="scroll-mb-44" />
              </div>
            </section>
          )}
        </div>
        <div data-chrome className="bottom-0 z-10 bg-paper px-5 pt-2 pb-3 pinned:sticky">
          <div className="relative mx-auto max-w-text">
            {below && talking && (
              <Button
                type="button"
                aria-label="Ir al final"
                onClick={() => end.current!.scrollIntoView({ block: 'end' })}
                className="absolute -top-15 right-0 size-11 rounded-full px-0 shadow-lift"
              >
                <Icon name="down" />
              </Button>
            )}
            {/* It answers here: without the mark, the notice of a page on its way would cover the answer. */}
            <form action="/buscar" onSubmit={send} data-in-place>
              <div className="composer" onDragOver={(event) => event.preventDefault()} onDrop={(event) => take(event, event.dataTransfer)}>
                {added.length > 0 && (
                  <ul aria-label="Imágenes de la pregunta" className="flex flex-wrap gap-2 px-3 pt-3">
                    {added.map(({ small }, index) => (
                      <li key={small} className="relative">
                        <img src={small} alt={`Imagen ${index + 1}`} className="size-20 rounded-control border border-hair object-cover" />
                        <button
                          type="button"
                          aria-label={`Quitar la imagen ${index + 1}`}
                          onClick={() => {
                            setAdded(added.filter((one) => one !== added[index]));
                            box.current?.focus();
                          }}
                          className="absolute top-0 right-0 flex size-11 cursor-pointer items-start justify-end p-1"
                        >
                          <span className="flex size-6 items-center justify-center rounded-full bg-night text-cream">
                            <Cross className="size-3" />
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <label htmlFor="pregunta" className="sr-only">
                  {talking ? 'Otra pregunta' : 'Tu pregunta'}
                </label>
                <textarea
                  ref={box}
                  id="pregunta"
                  name="q"
                  rows={1}
                  required={!added.length && !opening}
                  maxLength={MAX_QUESTION}
                  placeholder={added.length ? 'Preguntá algo sobre la imagen' : talking ? 'Preguntá otra cosa' : 'Escribí tu pregunta'}
                  aria-describedby="pregunta-nota"
                  onKeyDown={onKey}
                  onPaste={(event) => take(event, event.clipboardData)}
                />
                <div className="flex items-end gap-1 pr-1.5 pb-1.5 pl-1.5">
                  <input
                    ref={files}
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={({ target }) => {
                      void attach([...target.files!]);
                      // The same one can be chosen again.
                      target.value = '';
                    }}
                  />
                  <Button
                    type="button"
                    quiet
                    aria-label="Agregar una imagen"
                    onClick={() => files.current!.click()}
                    className="size-11 shrink-0 rounded-full px-0 scriptless:hidden"
                  >
                    <Icon name="picture" className="size-6" />
                  </Button>
                  <EngineChoice
                    engine={engine}
                    paid={paid}
                    open={choosing}
                    onOpen={(next) => {
                      picked.current = false;
                      setChoosing(next);
                    }}
                    onChoose={use}
                    // Going through the list neither asks nor takes the focus away.
                    onModel={(model) => engine && 'key' in engine && keep({ ...engine, model }, isKept())}
                    after={() => (picked.current && hasKeyboard() ? box.current : undefined)}
                  />
                  {/* The second press of a double one is not to stop what the first one asked. */}
                  <Button
                    strong
                    formNoValidate={busy}
                    aria-label={busy ? 'Parar' : 'Preguntar'}
                    onClick={(event) => busy && event.detail > 1 && event.preventDefault()}
                    className="ml-auto size-11 shrink-0 rounded-full px-0"
                  >
                    {busy ? <span aria-hidden="true" className="size-3.5 bg-current" /> : <Icon name="up" />}
                  </Button>
                </div>
              </div>
              <p aria-live="polite" className={opening ? 'pt-1.5 text-center text-small' : 'sr-only'}>
                {opening ? 'Abriendo la imagen…' : added.length > 0 && plural(added.length, 'imagen agregada', 'imágenes agregadas')}
              </p>
              {refused && (
                <p role="alert" className="pt-1.5 text-center text-small">
                  {refused}
                </p>
              )}
              <p id="pregunta-nota" className="pt-1.5 text-center text-small text-muted">
                {added.length ? 'Tapá los nombres, cédulas y teléfonos que se vean.' : 'No pongas nombres, cédulas ni teléfonos.'}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
