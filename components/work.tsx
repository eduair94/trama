import { AUDIENCES, CANNOT_SAY, CONTRIBUTIONS, METHODS, type ContributionKey } from '@/content/research-vocabulary';
import { worksAddress, type Digest, type Work } from '@/lib/research';
import { languageOf } from '@/lib/text';
import { Drawing, type SymbolName } from './symbols';
import { Bullets, Details, Inside, Row } from './ui';

const DRAWINGS: Record<ContributionKey, SymbolName> = {
  medir: 'barras',
  entender: 'persona',
  tratar: 'sol',
  atender: 'casa',
  prevenir: 'faro',
  herramienta: 'llave',
  derechos: 'ley',
  memoria: 'reloj',
};

const DOTS = Array.from({ length: 100 }, (_, index) => index);
/** A share as how many of a hundred. The figure is beside it in words: this only shows its size. */
const OfHundred = ({ percent }: { percent: number }) => (
  <svg viewBox="0 0 200 50" aria-hidden="true" className="w-full max-w-64 forced-color-adjust-none">
    {DOTS.map((index) => (
      <circle
        key={index}
        cx={(index % 20) * 10 + 5}
        cy={Math.floor(index / 20) * 10 + 5}
        r="3.8"
        className={index < Math.round(percent) ? 'fill-ink' : 'fill-hair'}
      />
    ))}
  </svg>
);

/** What a work found, and the words of its authors that prove it. */
export const Findings = ({ found }: { found: Digest['found'] }) => (
  <>
    <ul>
      {found.map(({ text, share }) => (
        <Row key={text}>
          {share && (
            <div className="grid items-center gap-x-6 gap-y-3 sm:grid-cols-[17rem_minmax(0,1fr)]">
              <p>
                <strong className="block font-display text-h1">{String(share.percent).replace('.', ',')}&nbsp;%</strong> {share.of}
              </p>
              <OfHundred percent={share.percent} />
            </div>
          )}
          <p className="max-w-text">{text}</p>
        </Row>
      ))}
    </ul>
    <Details summary="Lo mismo, en palabras de sus autores">
      <Bullets
        items={[...new Set(found.map(({ quote }) => quote))].map((quote) => (
          <blockquote key={quote} lang={languageOf(quote)}>
            «{quote}»
          </blockquote>
        ))}
      />
    </Details>
  </>
);

/** What a work adds to mental health and who can use it: a drawing for each thing, held by one thread. */
export const Contributions = ({ adds }: { adds: Digest['adds'] }) => (
  <ol className="rounded-card bg-black p-5 text-cream field md:p-7">
    {adds.map(({ kind, text, audience }) => (
      <li key={kind} className="thread grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-3 sm:gap-x-6 sm:gap-y-1.5">
        <Drawing name={DRAWINGS[kind]} className="size-14 rounded-control bg-cream p-2.5 text-night sm:row-span-2 sm:size-20 sm:p-3.5" />
        <h3 className="self-center text-h3">{CONTRIBUTIONS[kind].label}</h3>
        <div className="stack max-sm:col-span-full">
          <p>{text}</p>
          <div>
            <p className="text-small">Le puede servir a:</p>
            <ul className="mt-1 flex flex-wrap gap-2">
              {audience.map((key) => (
                <li key={key}>
                  <Inside href={worksAddress({ sirve: key })} prefetch={false} alone className="text-small">
                    {AUDIENCES[key]}
                  </Inside>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </li>
    ))}
  </ol>
);

const Point = ({ from, text }: { from: string; text: string }) => (
  <>
    <strong>{from}.</strong> {text}
  </>
);
/** How far it goes: what its authors say, and what no work made in that way can tell. */
export const Reach = ({ work }: { work: Work }) => (
  <Bullets
    items={[
      ...(work.digest?.limits ?? []).map((limit) => <Point key={limit} from="Lo dicen sus autores" text={limit} />),
      ...work.methods.map((method) => <Point key={method} from={METHODS[method]} text={CANNOT_SAY[method]} />),
    ]}
  />
);
