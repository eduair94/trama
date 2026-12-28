import { Children, cloneElement, Fragment, isValidElement, type ReactNode } from 'react';
import { plain } from '@/lib/text';
import { PageIndex } from './blocks';
import { Columns, Heading } from './ui';

const wordsOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((part) => (isValidElement<{ children?: ReactNode }>(part) ? wordsOf(part.props.children) : String(part)))
    .join('');

/** The titles of a text, each with the `id` that a link needs, and the list of them. */
function withPlaces(text: ReactNode) {
  const places: Record<string, string> = {};
  const mark = (node: ReactNode): ReactNode =>
    Children.map(node, (part) => {
      if (!isValidElement<{ id?: string; children?: ReactNode }>(part)) return part;
      if (part.type === Fragment) return mark(part.props.children);
      if (part.type !== 'h2') return part;
      const title = wordsOf(part.props.children);
      const id =
        part.props.id ??
        plain(title)
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
      places[id] = title;
      return cloneElement(part, { id });
    });
  return { marked: mark(text), places };
}

/** A page that is only text: how we work, privacy. Its titles make the index that goes along with it. */
export function TextPage({ path, title, lead, children }: { path: string; title: string; lead: string; children: ReactNode }) {
  const { marked, places } = withPlaces(children);
  return (
    <>
      <Heading title={title} path={path}>
        <p>{lead}</p>
      </Heading>
      <Columns first={<PageIndex sections={places} />}>
        <div className="prose">{marked}</div>
      </Columns>
    </>
  );
}
