import { FAMILY } from '@/lib/site';

const item = 'inline-flex min-h-11 items-center gap-1.5';

/** "Uruguay a la vista": this site is one of four, and here are the other three. It closes the footer. */
export const Family = () => (
  <nav aria-label={FAMILY.name} data-chrome data-family translate="no" className="mt-7 border-t border-hair pt-3">
    <ul className="flex flex-wrap gap-x-6">
      <li>
        <a href={FAMILY.page} className={`${item} -ml-2 rounded-control px-2 font-bold hover:bg-tint`}>
          {/* Half a sun over the horizon. */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="size-5">
            <path d="M2 18h20M6 18a6 6 0 0 1 12 0M12 5v3M4 9l2 2M20 9l-2 2" />
          </svg>
          {FAMILY.name}
        </a>
      </li>
      {FAMILY.sites.map(({ name, href }) => (
        <li key={name}>
          {href ? (
            <a href={href} className={`${item} link`}>
              {name}
            </a>
          ) : (
            <span aria-current="true" className={`${item} font-bold`}>
              {name}
            </span>
          )}
        </li>
      ))}
    </ul>
  </nav>
);
