'use client';

import { useLinkStatus } from 'next/link';
import { cx } from './cx';

/** A bar under the link the reader just chose, while its page arrives. The delay keeps fast ones from flashing. */
export function Waiting() {
  const { pending } = useLinkStatus();
  return (
    <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit]">
      <span
        className={cx('absolute inset-x-0 bottom-0 h-1 bg-current transition-opacity', pending ? 'opacity-100 delay-150' : 'opacity-0')}
      />
    </span>
  );
}
