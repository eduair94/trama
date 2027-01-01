'use client';

import { NavigationMenu } from '@base-ui/react/navigation-menu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { SectionGroup } from '@/lib/site';
import { cx } from './cx';
import { currentOf } from './nav-links';

/** The sections in the header, where they fit: three buttons that share one panel, which moves from one to the next. */
export function Sections({ groups }: { groups: readonly SectionGroup[] }) {
  const path = usePathname();
  return (
    <NavigationMenu.Root aria-label="Secciones" className="grow folded:hidden scriptless:hidden">
      <NavigationMenu.List className="flex h-full gap-1">
        {groups.map(({ title, links }) => {
          const here = links.some(({ href }) => currentOf(path, href));
          return (
            <NavigationMenu.Item key={title} className="flex">
              <NavigationMenu.Trigger
                aria-current={here || undefined}
                className={cx(
                  'my-1.5 flex min-h-11 cursor-pointer items-center gap-2 rounded-control px-3 font-display',
                  here ? 'bg-blue text-cream' : 'hover:bg-wash data-popup-open:bg-wash',
                )}
              >
                {title}
                <NavigationMenu.Icon className="transition-transform duration-200 data-popup-open:rotate-180 motion-reduce:transition-none">
                  <svg viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-2 w-3">
                    <path d="m1.5 1.5 4.5 4.5 4.5-4.5" />
                  </svg>
                </NavigationMenu.Icon>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="max-h-[calc(100dvh-var(--spacing-header)-1.5rem)] overflow-y-auto p-2">
                <ul
                  className={cx(
                    'grid gap-1',
                    links.length > 4 ? 'w-[min(40rem,calc(100vw-2rem))] grid-cols-2' : 'w-[min(22rem,calc(100vw-2rem))]',
                  )}
                >
                  {links.map(({ href, label, about }) => {
                    const current = currentOf(path, href, links);
                    return (
                      <li key={href}>
                        <NavigationMenu.Link
                          closeOnClick
                          render={<Link href={href} />}
                          aria-current={current}
                          className={cx('block h-full rounded-control px-3 py-2', current ? 'bg-blue text-cream' : 'hover:bg-wash')}
                        >
                          <span className="block font-display font-bold">{label}</span>
                          <span className={cx('block text-small', !current && 'text-muted')}>{about}</span>
                        </NavigationMenu.Link>
                      </li>
                    );
                  })}
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          );
        })}
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          align="start"
          sideOffset={12}
          collisionPadding={8}
          collisionAvoidance={{ side: 'none' }}
          className="sections z-40"
        >
          <NavigationMenu.Popup aria-label="Páginas de la sección" className="sections-panel border border-hair bg-surface text-ink">
            <NavigationMenu.Viewport className="relative size-full overflow-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}
