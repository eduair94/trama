import { Fragment } from 'react';
import { blocksOf, type Bit } from '@/lib/marks';
import { Dialable, Inside, Outside } from './ui';

/** A bold phone is pressed like any other. */
const Words = ({ bits }: { bits: Bit[] }) =>
  bits.map(({ text, strong, href }, index) => {
    const words = !href ? (
      <Dialable>{text}</Dialable>
    ) : href.startsWith('/') ? (
      <Inside href={href}>{text}</Inside>
    ) : (
      <Outside href={href}>{text}</Outside>
    );
    return strong ? <strong key={index}>{words}</strong> : <Fragment key={index}>{words}</Fragment>;
  });

/** What the assistant wrote, with the few marks it may use (`lib/marks.ts`). */
export const Answer = ({ text }: { text: string }) => (
  <div className="prose">
    {blocksOf(text).map((block, index) => {
      if ('bits' in block) {
        const words = <Words bits={block.bits} />;
        return <p key={index}>{block.kind === 'title' ? <strong>{words}</strong> : words}</p>;
      }
      const List = block.kind === 'list' ? 'ul' : 'ol';
      return (
        <List key={index} start={block.from}>
          {block.items.map((bits, at) => (
            <li key={at}>
              <Words bits={bits} />
            </li>
          ))}
        </List>
      );
    })}
  </div>
);
