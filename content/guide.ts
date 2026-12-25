import type { Step } from './help';

export const CHECKED_ON = '2026-12-24';
export const AUDIENCES = { persona: 'Si es para vos', familia: 'Si sos familiar o allegado', profesional: 'Si trabajás en salud' } as const;
export type Audience = keyof typeof AUDIENCES;
export const GUIDE: Record<Audience, Step[]> = { persona: [], familia: [], profesional: [] };
