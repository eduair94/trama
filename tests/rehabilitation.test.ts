import { describe, expect, it } from 'vitest';
import * as employment from '@/content/employment';
import { CHEAPER, DENIED } from '@/content/rehabilitation-access';
import { benefitBySlug } from '@/lib/benefits';
import { payKeys, payOf } from '@/lib/rehabilitation';
import { FILTER_PAGES, findServices, serviceBySlug } from '@/lib/services';

describe('what a centre of rehabilitation costs', () => {
  it('goes by what its pages say, and a price of somebody else is not one', () => {
    expect(payOf({ free: true, runBy: 'privado', cost: 'Gratis.' })).toBe('gratis');
    expect(payOf({ saidFree: true, runBy: 'sociedad-civil', cost: 'Los usuarios no pagan, según dijo.' })).toBe('dicho');
    expect(payOf({ runBy: 'publico' })).toBe('publico');
    expect(payOf({ runBy: 'privado', cost: 'Cuesta $ 47.000 por mes.' })).toBe('precio');
    expect(payOf({ runBy: 'sociedad-civil', cost: 'Se paga según ingresos. No publica montos.' })).toBe('consultar');
    expect(payOf({ runBy: 'privado' })).toBe('consultar');
  });
  it('puts something in each group of the page', () => {
    const all = findServices({ tipo: 'rehabilitacion' });
    expect(new Set(all.map(payOf))).toEqual(new Set(payKeys));
    expect(all.find(({ slug }) => slug === 'centro-psicosocial-sur-palermo')?.cost).toContain('capacidad económica');
  });
  it('tells who lives in a department about the programmes that reach it', () => {
    const slugs = findServices({ tipo: 'rehabilitacion', donde: 'Canelones' }).map(({ slug }) => slug);
    expect(slugs).toEqual(expect.arrayContaining(['mides-programa-salud-mental', 'mides-alojamientos-con-apoyos']));
    expect(findServices({ tipo: 'rehabilitacion', donde: 'Salto' }).map(({ slug }) => slug)).not.toContain('mides-programa-salud-mental');
  });
  it('has one page for search engines', () => {
    expect(FILTER_PAGES).not.toContainEqual({ tipo: 'rehabilitacion' });
  });
});

it('sends from both pages only to services and benefits that exist', () => {
  const steps = [...CHEAPER, ...DENIED, ...employment.PORTALS, ...employment.SUPPORTED, ...employment.RIGHTS];
  for (const { more } of steps) {
    const [, section, slug] = more?.href.split('/') ?? [];
    if (section === 'servicios') expect(serviceBySlug(slug!), more!.href).toBeDefined();
    if (section === 'beneficios') expect(benefitBySlug(slug!), more!.href).toBeDefined();
  }
});
