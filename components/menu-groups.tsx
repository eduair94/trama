'use client';

import { Accordion } from '@base-ui/react/accordion';
import { usePathname } from 'next/navigation';
import type { SectionGroup } from '@/lib/site';
import { currentOf, NavLinks } from './nav-links';
import { Drawing, Icon } from './symbols';

/** Where the reader is, in the colour that says so in the wide header too. */
const HERE = 'bg-blue font-bold text-cream hover:bg-blue';
/** One under the other, each as tall as a finger with room to spare, and in line with the title of its group. */
const LINK = 'press flex min-h-12 w-full items-center rounded-control px-3 py-1.5 font-display text-body leading-[1.3] hover:bg-wash';

/**
 * The sections in the menu of a phone. One group is open at a time, first the one where the reader is: the titles of the
 * others stay near, and what is long moves up and down. The title of the open one stays on top while its links go by.
 */
export function MenuGroups({ groups }: { groups: readonly SectionGroup[] }) {
  const path = usePathname();
  const here = groups.find(({ links }) => links.some(({ href }) => currentOf(path, href))) ?? groups[0]!;
  return (
    <Accordion.Root defaultValue={[here.title]}>
      {groups.map(({ title, symbol, links }) => (
        <Accordion.Item key={title} value={title} className="border-b border-hair">
          <Accordion.Header render={<h2 />} className="z-1 bg-surface pinned:sticky pinned:top-0">
            <Accordion.Trigger className="group flex min-h-15 w-full cursor-pointer items-center gap-3 px-4 py-2 text-left font-display text-lead leading-[1.2] font-bold hover:bg-wash">
              <Drawing name={symbol} className="size-6 shrink-0" />
              <span className="min-w-0 flex-1">{title}</span>
              <Icon
                name="open"
                className="size-5 transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="unfolding">
            <ul aria-label={title} className="py-2 pr-2 pl-10">
              <NavLinks links={links} className={LINK} currentClassName={HERE} />
            </ul>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
