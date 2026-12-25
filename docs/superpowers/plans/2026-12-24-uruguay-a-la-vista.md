# Uruguay a la vista Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Show the three sites as one family: a strip on each site and a page at `cambio-uruguay.com/proyectos`.

**Architecture:** Each repo holds its own copy of one small list (name, URL, order) and one component that draws it. The page lives only in
Cambio Uruguay and ships first, because every strip links to it.

**Tech Stack:** Nuxt + Vuetify (Cambio Uruguay), Nuxt (Con la tuya), Next.js + Tailwind (Trama).

**Spec:** `docs/superpowers/specs/2026-12-24-uruguay-a-la-vista-design.md`

## Global Constraints

- Order and names, identical everywhere: "Uruguay a la vista" → `https://cambio-uruguay.com/proyectos`; "Cambio Uruguay" →
  `https://cambio-uruguay.com/`; "Con la tuya" → `https://conlatuya.checkleaked.cc/`; "Trama" → `https://trama.cambio-uruguay.com/`.
- Strip links: same tab, no UTM, no `nofollow`, no `sponsored`, `translate="no"`. The current site is text with `aria-current="true"`.
- Symbol: half sun over a horizon, inline SVG, `currentColor`, `aria-hidden`, no face.
- Targets at least 44 px high; no sideways scroll at 320 px; rendered by the server; no layout shift; never fixed.
- No heavy command on this PC: tests, builds and dev servers go through `srv`. Production changes only through each repo's CI.

## Review Focus

- Localized path (`/fr/ayuda-si-te-quedas-sin-techo-uruguay`): no strip there either.
- Trailing slash or query on an excluded path: still no strip.
- Client navigation in Trama from `/` to `/ayuda`: the strip goes away without a reload.
- Look-alike host (`conlatuya.checkleaked.cc.example.com`): still gets the exit notice.
- Right-to-left languages in Cambio Uruguay: the strip wraps and does not overflow.

### Task 1: Family list and exit notice (Cambio Uruguay)

**Files:** create `app/utils/siteFamily.ts`, `app/tests/unit/siteFamily.test.ts`; modify `app/utils/externalNavigation.ts` and its test.

**Interfaces, produces:** `FAMILY_PAGE: string`, `FAMILY_SITES: readonly { id: 'cambio' | 'conlatuya' | 'trama'; name; href }[]`,
`FAMILY_HOSTS: readonly string[]`, `showsFamilyStrip(path: string): boolean`.

- [ ] Test the exact list above; `showsFamilyStrip` is false for the shelter page (plain, localized, slash, query), `/widget` and `/pizarra`,
      true for `/` and `/proyectos`; `externalDestination` is null for the three sites and `https://tramasalud.uy/ayuda`, and not null for the
      look-alike host. Run: fails.
- [ ] Implement; run: passes. Commit.

### Task 2: Strip and banner (Cambio Uruguay)

**Files:** create `app/components/SiteFamilyStrip.vue`; modify `app/layouts/default.vue` (first child of `VMain`),
`app/components/ConLaTuyaBanner.vue`, `app/pages/index.vue` (comment), `app/tests/unit/landmarks.test.ts`.

- [ ] Tests: the strip is the first element inside `VMain`; the banner's label is "Uruguay a la vista" and it is not `sponsored`; its UTM
      stay. Run: fails.
- [ ] Implement; run: passes. Commit.

### Task 3: Page `/proyectos` (Cambio Uruguay)

**Files:** create `app/pages/proyectos.vue`; modify `app/utils/ads.ts` (`NO_ADS`), `app/pages/acerca.vue` (link), `app/utils/siteNav.ts` and
whatever the repo's coverage tests ask of a new page.

- [ ] Tests: `/proyectos` has ad density `none`; the page links to every address the spec names, and `/ayuda` is next to the suicide item.
      Run: fails.
- [ ] Implement with the copy of the spec and `CollectionPage` data; run: passes. Whole unit suite and typecheck: pass. Commit.
- [ ] Look at it in a browser at 1440, 390 and 320 px, light and dark, plus `/fr` and `/ar`.
- [ ] Gate script, independent review, PR. CI merges and deploys. `/proyectos` answers 200 live.

### Task 4: Strip (Con la tuya)

**Files:** create `app/utils/siteFamily.ts`, `app/components/SiteFamilyStrip.vue`, `tests/unit/site-family.test.ts`; modify
`app/layouts/default.vue` (before `<header class="topbar">`) and the print styles.

- [ ] Test the list and that the strip precedes the header. Run: fails. Implement. Run: passes. Lint. Commit.
- [ ] Browser check as in Task 3; the sticky bar still sticks at the top. Gate, push to `master`, live check.

### Task 5: Strip (Trama)

**Files:** create `components/family.tsx`; modify `lib/site.ts` (`FAMILY`), `app/layout.tsx`, `components/measurement.tsx`,
`tests/content.test.ts`, `e2e/pages.spec.ts`, `e2e/measurement.spec.ts`.

A client component with `usePathname`, like `nav-links.tsx`: a layout does not know its path. The `<nav>` carries `data-family`.

- [ ] Tests: the exact list; `/ayuda` has no strip, also after a client navigation from `/`; every other page has one; a click on the strip
      sends no `source_open`. Run: fails.
- [ ] Implement; `npm run format && npm run typecheck && npm test`, then `npm run e2e`: passes. Commit.
- [ ] Gate, independent review, push, live check.
