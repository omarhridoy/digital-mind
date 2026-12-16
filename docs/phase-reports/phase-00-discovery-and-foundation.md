# Phase 00 — Project discovery and foundation

- **Goal / approved scope:** Establish a reproducible, private Next.js App Router foundation and
  evidence/decision register. No 3D experience, Phase 01 design, deployment, or public content.
- **Branch:** `phase-00-discovery`
- **State** — Approved by Omar on 16 December 2026.

## Discovery

- Confirmed the workspace is `digital-mind`, the dedicated
  portfolio repository. It began on a clean `master` branch with only `AGENTS.md`, `PROJECT.md`,
  `DESIGN.md`, `PROGRESS.md`, `README.md`, and `.gitignore`; no app/package files or remote existed.
- Local tools: Node.js `v24.22.3`, npm `11.19.1`, Git `2.41.0.windows.3`, PowerShell
  `5.1.26100.10248`, and VS Code command available.
- Kept the repository local and private by default. No remote, commit, deployment, or external
  service was added.

## Work performed

- Added Next.js App Router routes `/` and `/recruiter` as clearly labeled smoke previews. The
  recruiter route only checks routing; it does not implement the future recruiter view.
- Added strict TypeScript, preliminary CSS custom property tokens, ESLint, Prettier, Vitest,
  Playwright, npm scripts, one npm lockfile, `.nvmrc`, `.env.example`, and GitHub Actions CI.
- Added `next.config.ts` to disable Next.js managed agent instruction and upgrade-reminder blocks.
  A dev-server run initially appended such blocks to `AGENTS.md`; the original file was restored,
  the installed Next documentation was checked, and a repeat dev run confirmed `AGENTS.md` stays
  unchanged.
- Added the stack ADR and local-only claim/asset checklist, project status register, and owner
  questions under the ignored `private/planning/` directory.
- Updated `README.md` for Windows/VS Code setup and commands; updated `PROGRESS.md` with current
  evidence and review state. `AGENTS.md`, `PROJECT.md`, and `DESIGN.md` remain unchanged. The
  master phase checklist in `PROJECT.md` remains unchecked pending owner approval.
- Captured and reviewed the basic route preview at desktop and mobile sizes:
  [desktop 1440 × 900](assets/phase-00-home-desktop.png) and
  [mobile 390 × 844](assets/phase-00-home-mobile.png).

## Version decisions

The selected versions and current compatibility evidence are recorded in
[`docs/decisions/0001-foundation-stack.md`](../decisions/0001-foundation-stack.md).

- App: Next.js `16.5.2`, React/React DOM `19.3.1`, TypeScript `6.0.3`, Node.js `24.22.3`.
- Quality/test tools: ESLint `10.17.0`, Prettier `3.10.3`, Vitest `5.1.2`, Vite `8.4.4`, Playwright
  `1.66.0`.
- Recorded for a later 3D phase, not installed now: React Three Fiber `9.8.2`, Three.js `0.187.0`,
  and Drei `10.7.9`.
- npm is the only package manager and `package-lock.json` is the only lockfile. No Tailwind or
  rendering packages were needed for this foundation.

## Commands and exact results

| Command                                           | Result                                                                                                                                                                                                                               |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm ci`                                          | Exit 0; 367 packages added, 368 audited, 0 vulnerabilities. npm prints peer-range override warnings for Next.js's bundled ESLint plugins; current Next.js docs state ESLint 10 is supported and explicitly note those peer warnings. |
| `npm run check`                                   | Exit 0: ESLint and TypeScript passed; Vitest passed, 1 file / 3 tests.                                                                                                                                                               |
| `npm run format`                                  | Exit 0: all matched files use Prettier style.                                                                                                                                                                                        |
| `npm run build`                                   | Exit 0 on Next.js 16.5.2; `/` and `/recruiter` prerender as static routes.                                                                                                                                                           |
| `npm run test:e2e`                                | Exit 0: 4 Playwright tests passed against the production server across desktop Chromium 1440 × 900 and mobile Chromium 390 × 844.                                                                                                    |
| `npm run dev -- --hostname 127.0.0.1 --port 3000` | Server reported ready. PowerShell `Invoke-WebRequest` returned HTTP 200 for `/` and `/recruiter`; each response contained its expected heading.                                                                                      |
| `git diff --check`                                | Exit 0; no whitespace errors.                                                                                                                                                                                                        |
| `npm ls --depth=0`                                | Exit 0; direct dependencies match the pinned package versions.                                                                                                                                                                       |

The development server and production smoke tests both ran locally on Windows. Next.js build
telemetry is disabled through `.env.example` / `.env.local` and in CI. No full accessibility audit,
assistive-technology check, or physical-device check was performed; the visual review covered only
the simple foundation preview at the stated Chromium viewport sizes.

## Implemented / deferred / mocked

- **Implemented:** Minimal server-rendered route previews, title metadata, token file, strict type
  checking, lint/format/unit/e2e/build commands, clean-install lockfile, and CI workflow.
- **Deferred:** Final visual design, content schemas and published biography, recruiter feature,
  projects/case studies, Three.js/R3F scene, additional routes, and remote CI execution.
- **Mocked:** Nothing presented as a working feature. Preview copy explicitly states that the routes
  and recruiter view are foundations only.
- **Not added:** Sensitive personal material, private project code, credentials, external services,
  analytics, AI, deployment, or a public Git remote.

## Issues, risks, and outstanding decisions

- A GitHub Actions workflow is configured but could not be observed running: this repository has no
  Git remote configured. CI remains pending a configured remote; local equivalents passed.
- npm warns that some transitive `eslint-plugin-*` peer ranges do not yet list ESLint 10 even though
  current Next.js guidance supports it. `npm ci` completes, ESLint passes, and the install audit
  reports zero vulnerabilities. Revisit when the upstream peer declarations change.
- Public identity wording, visual direction, current employment dates, professional evidence,
  resume/contact links, story disclosure/photos, and project status evidence remain owner decisions
  for their later phases. Local-only registers list these questions without placing them in app code.
- No production or preview deployment was attempted.

## Acceptance criteria

- [x] Dedicated workspace and current Git/tool state confirmed.
- [x] Current compatible framework versions and initial architecture decisions recorded.
- [x] App Router, strict TypeScript, CSS tokens, ESLint, Prettier, Vitest, and Playwright scaffolded.
- [x] npm lockfile, Node version file, Windows setup instructions, env template, scripts, ignore
      rules, and CI workflow added.
- [x] Private claim/asset, project status, and owner-question registers created outside app data.
- [x] Two smoke routes documented and tested at desktop and mobile viewport sizes.
- [x] Clean install, local development, production build, lint, typecheck, unit tests, format, and
      production-route smoke tests passed locally.
- [ ] Remote CI run observed — pending GitHub remote configuration.
- [x] No sensitive material in tracked app data; original `AGENTS.md`, `PROJECT.md`, and `DESIGN.md`
      were preserved.

## Next action

Omar reviews this branch, the two screenshots, and the documented ESLint peer warning. Phase 01 may
start only after approval. No commit, merge, push, or deployment was made.
