'use client';

import { LazyMotion, MotionConfig, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

const features = () => import('./moving-features').then((module) => module.default);

/**
 * Around what comes, goes and changes place (`m.*` of `motion/react-m`): one way of moving for all of it. The engine
 * arrives after the page, which does not wait for it. With reduced motion everything is at its place at once.
 */
export function Moving({ children }: { children: ReactNode }) {
  const still = useReducedMotion();
  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user" transition={still ? { duration: 0 } : { type: 'spring', duration: 0.4, bounce: 0.15 }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
