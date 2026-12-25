'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Whether the reader is on this page, or on one inside it. */
export const currentOf = (path: string, href: string) => (path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined);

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
    const current = currentOf(path, link.href);
    return (
      <li key={link.href} className="flex">
        <Link href={link.href} aria-current={current} className={`${className} ${current ? currentClassName : ''}`}>
          {link.label}
        </Link>
      </li>
    );
  });
}
