/** The way in, drawn on the server, and the menu, in the browser, are the same button: neither can take this from the other. */
export const ACCOUNT_BUTTON =
  'my-1.5 flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-control bg-tint px-2 font-display hover:bg-wash not-folded:px-3';

export const Person = ({ inside }: { inside?: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill={inside ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-6 shrink-0"
  >
    <path d="M12 3.5a4.2 4.2 0 1 0 .1 0M4 21c.6-5 3.6-7.5 8-7.5s7.4 2.5 8 7.5" />
  </svg>
);
