# AGENTS.md — The Digital Mind

## Purpose

This is Omar Salauddin's private working repository for The Digital Mind: an original, cinematic portfolio showing his software engineering, product building and cancer survivor journey. The signature experience is a procedural Living Core and an explorable Neural Universe. Curiosity, resilience and purpose are the brand pillars.

## Read before work

- `PROJECT.md`: authoritative product, content, architecture, phases and acceptance criteria. Read in chunks on initial discovery; for each later task read the relevant phase, dependencies and applicable sections in full.
- `DESIGN.md`: implementation-oriented visual constraints, not yet a final approved mockup.
- `PROGRESS.md`: current state, tests, blockers and next approved phase.
- `README.md`, existing code/package/configuration, local instructions and relevant decision/phase reports.

Do not assume the chat history is available to you. Preserve durable decisions in this repository. If a detail conflicts, inspect existing implementation and ask Omar before changing the scope or public claims. PROJECT.md governs; later approved decisions are recorded explicitly.

## Phase workflow

1. Inspect Git status, repository root, installed tools and current phase. Do not edit unrelated repositories.
2. For each requested phase, present a concise plan, target files, tests and open decisions. Ask only for blockers or substantive changes. If asked for a plan only, do not edit.
3. Implement just the approved phase on its branch. Break complex work into verifiable tasks. Do not skip ahead, silently add features, or redo approved working code.
4. Verify with actual commands and local preview where relevant. Include real test results. Never claim visual review, tests, performance or device checks you did not perform.
5. Update PROGRESS.md and the phase report, including remaining problems, next step and exact commands. Keep master checklist consistent when a phase is approved. Stop for owner review.
6. Do not commit, push, merge, open public PRs or deploy unless Omar explicitly asks. Never discard user edits. Keep approval boundaries intact.

## Engineering conventions

- Next.js App Router and strict TypeScript; prefer readable, typed, small modules; use existing package manager and one lockfile. Verify currently compatible versions before installation.
- Render essential content in semantic HTML. Use lazy client-side React Three Fiber/Three.js islands with graceful static fallback; WebGL first, GLSL for custom shaders. No GPU, JS-heavy scene or AI requirement for basic navigation.
- Prefer native scroll. If scroll choreography is added, one controller owns progress; no scroll hijacking. Keep per-frame state in refs/uniforms; pause/dispose resources when appropriate.
- Use design tokens and shared components; ensure reduced motion, keyboard navigation, alt text, visible focus, mobile reflow, sensible contrast and link semantics.
- Keep content and graph data in typed, validated approved-only datasets. Unique stable IDs, no dangling edges, no duplicated content across routes. Keep private evidence outside public deployable code.
- Introduce dependencies only when justified. Follow existing lint/formatting/test conventions. Domain algorithms must have deterministic tests; don't use arbitrary waits or mock unimplemented functionality as real.
- Begin with npm, ESLint, typecheck, Vitest, Playwright and production build in Phase 00 only after inspecting and confirming compatible versions.
- For visual work: preview actual desktop and mobile layout, check interactions/fallback and refine based on approved references. Avoid decorative copy, arbitrary skill scores, fake metrics or repeated headings.

## Privacy, truth and release boundaries

- This spec contains private project planning and sensitive personal story candidates. Keep the repo private; no medical reports, raw health data, real user routes, credentials or private client code in tracked files, demos, logs or tests.
- Only explicitly owner-approved personal story, images, media metadata, employment details, project claims, résumé and links may be published. Real owner photos must be approved/redacted as needed; strip metadata from public derivatives. Use synthetic app examples.
- Distinguish planned features, implementation reported by a plan, code-verified functionality and public release. Do not turn private repo URLs into broken public demo links.
- Never invent job dates, skills, implementation outcomes, user counts, clinical approval, medical advice, or confidential achievements. No third-party game assets or proprietary interface reproduction.
- No secrets in client code or tracked config. No analytics, AI provider, paid service, external location collection, contact backend or public deployment without an explicit later decision; keep optional functionality hidden until it works.
- Never publish this full private master specification as webpage content or bundle it into public data.

## Checks and reporting

Expected after foundation: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run check`; run `npm run test:e2e` where relevant. Use actual scripts available in the repo. Report unmet checks, device limitations, accessibility/manual review and pending owner decisions.

Owner is responsible for final approval. The aim is a usable, honest, original, exceptional portfolio — not maximum code generation.
