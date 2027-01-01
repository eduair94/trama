'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Whether the reader is on this page, or on one inside it. `links` are those shown next to it: only the nearest one is marked. */
export function currentOf(path: string, href: string, links: readonly { href: string }[] = []) {
  if (path === href) return 'page';
  const isIn = (other: string) => path === other || path.startsWith(`${other}/`);
  return isIn(href) && !links.some((other) => other.href.startsWith(`${href}/`) && isIn(other.href)) ? 'true' : undefined;
}

/** The one piece of the page that needs the browser: it marks the section the reader is in. */
export function NavLinks({
  links,
  className,
  currentClassName,
}: {
  links: readonly { href: string; label: string }[];
  className: string;
  currentClassName: string;
}) {
  const path = usePathname();
  return links.map((link) => {
    const current = currentOf(path, link.href, links);
    return (
      <li key={link.href} className="flex">
        <Link href={link.href} aria-current={current} className={`${className} ${current ? currentClassName : ''}`}>
          {link.label}
        </Link>
      </li>
    );
  });
}
