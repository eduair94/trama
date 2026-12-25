'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Nothing stands beside a phone number: what is inside is not drawn on /ayuda. In the browser because a layout is not told its path. */
export const NotOnHelp = ({ children }: { children: ReactNode }) => (/^\/ayuda(?:\/|$)/.test(usePathname()) ? null : children);
