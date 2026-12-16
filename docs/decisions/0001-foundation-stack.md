# ADR 0001: Phase 00 foundation stack

- **Date:** 2026-12-16
- **Status:** Approved by owner on 2026-12-16
- **Scope:** Phase 00 foundation only

## Context

The repository was a documentation-only Digital Mind starter with no package manager, runtime
configuration, app code, or remote. Phase 00 needs a reproducible Windows-friendly Next.js App
Router foundation and current compatibility evidence, without building the 3D experience or
publishing draft personal content.

## Decision

- Use npm and a single `package-lock.json`. Pin Node.js to `24.22.3` in `.nvmrc`, matching the
  installed Node 24 LTS line and the local Windows toolchain.
- Use Next.js `16.5.2`, React and React DOM `19.3.1`, and TypeScript `6.0.3` with strict checking.
  Next.js `16.5.2` accepts React `^19.0.0`, requires Node `>=20.9.0`, and declares a TypeScript
  peer range of `>=4.8.4 <6.1.0`; TypeScript 7 is therefore excluded from this foundation.
- Use CSS custom properties for the initial tokens and plain CSS for the minimal route preview.
  Tailwind remains a possible design-phase choice; it is not needed by this foundation.
- Use ESLint `10.17.0` with the Next.js Core Web Vitals and TypeScript configs, Prettier, Vitest,
  and Playwright. Current Next.js guidance says the config supports ESLint 10 and notes that some
  included plugins have not updated their peer declarations yet, so npm can print peer warnings.
  The configured lint command passes with this stack. CI uses GitHub-hosted Ubuntu, Node from
  `.nvmrc`, a locked npm install, local checks, production build, and Chromium route smoke tests.
- Record React Three Fiber `9.8.2`, Three.js `0.187.0`, and Drei `10.7.9` as the proposed Phase 03
  rendering set. Fiber 9 pairs with React 19 and its published peer range accepts React `<19.4`;
  Drei 10 accepts Fiber 9. Do not install them until a later phase needs them.
- Keep the claim/asset checklist, project status register, and owner questions in ignored
  `private/planning/`. Only approved content may later move into public app data.
- Use `/` and `/recruiter` as basic smoke routes. The recruiter path is a routing preview, not the
  recruiter feature.
- Disable Next.js managed agent-rule and upgrade-reminder files. The framework otherwise appends
  generated blocks to the repository's owner-maintained `AGENTS.md` during `next dev`.

## Compatibility and licensing evidence

Versions below were checked against the npm registry on 2026-12-16. Next.js, React, React DOM,
React Three Fiber, Three.js, and Drei report MIT licenses; TypeScript reports Apache-2.0; Playwright
reports Apache-2.0.

- [Next.js installation requirements](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js ESLint configuration and TypeScript range](https://nextjs.org/docs/app/api-reference/config/eslint)
- [Next.js agent rule file behavior](https://nextjs.org/docs/app/api-reference/config/next-config-js/agentRules)
- [React release notes](https://react.dev/blog)
- [React Three Fiber installation and version pairing](https://r3f.docs.pmnd.rs/getting-started/installation)
- [Node.js support lifecycle](https://nodejs.org/en/about/eol)
- [Node.js 24 LTS release information](https://nodejs.org/en/blog/release/v24.11.0)
- [Playwright Node.js support](https://playwright.dev/docs/intro)
- [Vitest migration requirements](https://vitest.dev/guide/migration/)

## Consequences

- The current local Node 24 installation meets Next.js, Vitest, Playwright, and Vite runtime
  requirements; the same exact Node version is configured in CI.
- The three-dimensional renderer versions are recorded but absent from the install footprint.
- At the time of this Phase 00 decision, visual choices were pending Phase 01. Omar approved those decisions on 2026-12-17; see ADR 0002.
- CI is defined but cannot run remotely until a GitHub remote and workflow execution are configured.

## Alternatives considered

- TypeScript 7: rejected because the selected Next.js release's peer range ends before 6.1.
- Installing Three.js and React Three Fiber immediately: deferred because Phase 00 has no 3D code.
- Tailwind CSS: deferred until the design phase confirms a concrete use.
- A hosted backend, analytics, AI service, or deployment: excluded from Phase 00.
