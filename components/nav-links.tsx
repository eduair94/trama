'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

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
    const current = path === link.href || path.startsWith(`${link.href}/`);
    return (
      <li key={link.href} className="flex">
        <Link
          href={link.href}
          aria-current={path === link.href ? 'page' : current ? 'true' : undefined}
          className={`${className} ${current ? currentClassName : ''}`}
        >
          {link.label}
        </Link>
      </li>
    );
  });
}
