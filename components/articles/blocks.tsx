import type { ReactNode } from 'react';
import { imageAddress, imageOf, type Block, type BlockOf } from '@/lib/articles';
import { serviceBySlug } from '@/lib/services';
import { Doors, Emergency, HelpBox, Numbered } from '../blocks';
import { ServiceList } from '../service';
import { Table } from '../table';
import { Box, Bullets, Card, Details, Inside, Row, Small } from '../ui';
import { BarsChart, LinesChart, MapChart, NO_DATA, ShareChart } from './charts';
import { Cite, Rich } from './rich';

interface Around {
  /** Which number each source has in the list at the end. */
  numbers: ReadonlyMap<string, number>;
  names: ReadonlyMap<string, string>;
}
type Views = { [Type in Block['type']]: (props: { block: BlockOf<Type> } & Around) => ReactNode };

const Texts = ({ texts, numbers }: { texts: string[]; numbers: Around['numbers'] }) =>
  texts.map((text) => (
    <p key={text} className="max-w-text">
      <Rich numbers={numbers}>{text}</Rich>
    </p>
  ));
const riches = (items: string[], numbers: Around['numbers']) =>
  items.map((text) => (
    <Rich key={text} numbers={numbers}>
      {text}
    </Rich>
  ));
const Named = ({ source, numbers, names }: { source: string } & Around) => (
  <>
    {names.get(source)} <Cite id={source} numbers={numbers} />
  </>
);
const around = ({ block, numbers, names }: { block: { note?: string; source: string } } & Around) => ({
  note: block.note && <Rich numbers={numbers}>{block.note}</Rich>,
  source: <Named source={block.source} numbers={numbers} names={names} />,
});

/** How each block of an article looks. A new kind is one more here and in `BLOCKS` (`lib/articles.ts`). */
const VIEWS: Views = {
  text: ({ block, numbers }) => <Texts texts={block.text} numbers={numbers} />,
  list: ({ block, numbers }) =>
    block.ordered ? (
      <Numbered
        items={block.items.map((text) => ({
          key: text,
          body: (
            <p className="max-w-text">
              <Rich numbers={numbers}>{text}</Rich>
            </p>
          ),
        }))}
      />
    ) : (
      <Bullets items={riches(block.items, numbers)} />
    ),
  steps: ({ block, numbers }) => (
    <Numbered
      items={block.items.map(({ title, text }) => ({
        key: title,
        body: (
          <>
            <h3 className="text-h3">{title}</h3>
            <p className="max-w-text">
              <Rich numbers={numbers}>{text}</Rich>
            </p>
          </>
        ),
      }))}
    />
  ),
  checklist: ({ block, numbers }) => (
    <Box title={block.title} level={3}>
      <ul className="space-y-2">
        {block.items.map((text) => (
          <li key={text} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3">
            {/* To tick on paper: the page keeps nothing of what a reader does with it. */}
            <span aria-hidden="true" className="mt-1 size-5 rounded-[4px] border-2 border-line" />
            <span>
              <Rich numbers={numbers}>{text}</Rich>
            </span>
          </li>
        ))}
      </ul>
    </Box>
  ),
  compare: ({ block, numbers }) => (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {block.options.map(({ title, points, href, label }) => (
        <Card key={title}>
          <h3 className="text-h3">{title}</h3>
          <Bullets items={riches(points, numbers)} />
          {href && (
            <p className="mt-auto">
              <Inside href={href} alone>
                {label ?? `${title}: ver más`}
              </Inside>
            </p>
          )}
        </Card>
      ))}
    </ul>
  ),
  paths: ({ block, numbers }) => (
    <Box title={block.question} level={3}>
      <ul>
        {block.options.map(({ when, then, href, label }) => (
          <Row key={when} compact>
            <h4 className="font-bold">{when}</h4>
            <p>
              <Rich numbers={numbers}>{then}</Rich>
            </p>
            {href && (
              <p>
                <Inside href={href} alone>
                  {label ?? 'Seguir por acá'}
                </Inside>
              </p>
            )}
          </Row>
        ))}
      </ul>
    </Box>
  ),
  questions: ({ block, numbers }) =>
    block.items.map(({ question, answer }) => (
      <Details key={question} summary={question}>
        <Texts texts={answer} numbers={numbers} />
      </Details>
    )),
  timeline: ({ block, numbers }) => (
    <ol>
      {block.items.map(({ when, title, text }) => (
        <Row key={when + title}>
          <Small className="font-bold">{when}</Small>
          <h3 className="text-h3">{title}</h3>
          <p className="max-w-text">
            <Rich numbers={numbers}>{text}</Rich>
          </p>
        </Row>
      ))}
    </ol>
  ),
  note: ({ block, numbers }) => (
    <Box title={block.title} level={3} tone="wash">
      <Texts texts={block.text} numbers={numbers} />
    </Box>
  ),
  quote: ({ block, ...rest }) => (
    <figure className="stack max-w-text border-l-3 border-line pl-4">
      <blockquote>«{block.text}»</blockquote>
      <figcaption className="text-small text-muted">
        <Named source={block.source} {...rest} />
      </figcaption>
    </figure>
  ),
  facts: ({ block, numbers }) => (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {block.items.map(({ value, label, source }) => (
        <Card key={value + label}>
          <p className="font-display text-h2 font-bold">{value}</p>
          <p>
            <Rich numbers={numbers}>{label}</Rich> <Cite id={source} numbers={numbers} />
          </p>
        </Card>
      ))}
    </ul>
  ),
  table: ({ block, ...rest }) => (
    <div>
      <Table
        caption={block.caption}
        columns={block.columns}
        rows={block.rows.map((row) => row.map((cell) => cell ?? NO_DATA))}
        sortable={block.sortable}
      />
      <Small muted>
        Fuente: <Named source={block.source} {...rest} />
      </Small>
    </div>
  ),
  bars: (props) => <BarsChart block={props.block} {...around(props)} />,
  lines: (props) => <LinesChart block={props.block} {...around(props)} />,
  share: (props) => <ShareChart block={props.block} {...around(props)} />,
  map: (props) => <MapChart block={props.block} {...around(props)} />,
  image: ({ block, numbers }) => {
    const image = imageOf(block.file);
    return image ? (
      <figure className="stack">
        {/* `next/image` would ask for a server that resizes: these come at the width they are shown. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageAddress(image)}
          width={image.width}
          height={image.height}
          alt={block.alt}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-card"
        />
        <figcaption className="stack">
          {block.caption && (
            <Small>
              <Rich numbers={numbers}>{block.caption}</Rich>
            </Small>
          )}
          <Small muted>{block.credit}</Small>
        </figcaption>
      </figure>
    ) : null;
  },
  help: () => <HelpBox />,
  emergency: ({ block, numbers }) => <Emergency>{block.signs && <Bullets items={riches(block.signs, numbers)} />}</Emergency>,
  services: ({ block }) => (
    <>
      <p>Cada ficha dice cómo se entra, cuánto cuesta y qué falta preguntar. No es una recomendación.</p>
      {/* A service that asked to leave the directory leaves this list too. */}
      <ServiceList services={block.slugs.flatMap((slug) => serviceBySlug(slug) ?? [])} />
    </>
  ),
  links: ({ block }) => <Doors doors={block.items.map(({ href, title, text }) => [href, title, text] as const)} two />,
};

/** The blocks of a section, with more air between them than between the lines of one. */
export const Blocks = ({ blocks, ...rest }: { blocks: Block[] } & Around) => (
  <div className="space-y-5">
    {blocks.map((block, index) => {
      // One of a kind that this version does not know yet is left out: the rest of the page still helps.
      const View = VIEWS[block.type] as ((props: { block: Block } & Around) => ReactNode) | undefined;
      return (
        View && (
          <div key={index} className="stack">
            <View block={block} {...rest} />
          </div>
        )
      );
    })}
  </div>
);
