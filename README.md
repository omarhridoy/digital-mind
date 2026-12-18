# The Digital Mind

The Digital Mind is Omar Salauddin's private portfolio project. Omar has approved Phases 00–04,
including the seven-chapter Living Core, the Phase 05 visual design and user experience, and the Phases 06–08 implementation and UX.
The preview remains private.

## Local development on Windows

Open this folder in VS Code and use the integrated PowerShell terminal. Install the Node.js version
recorded in `.nvmrc` (`24.22.3`) and npm (`11.19.1`), then check the local tools:

```powershell
node --version
npm --version
git --version
git status --short --branch
```

Create `.env.local` from the example only if you do not already have one, then install from the npm
lockfile and start the preview:

```powershell
if (-not (Test-Path .env.local)) { Copy-Item -LiteralPath .env.example -Destination .env.local }
npm ci
npm run dev
```

Open `http://localhost:3000`.

- `/` — Living Core journey with a Chapters menu and a static option for every section
- `/#home`, `/#curiosity`, `/#experience`, `/#story`, `/#purpose`, `/#work` and `/#contact` — direct chapter entries
- `/work` and `/work/[slug]` — Work index and engineering case studies in the Phase 07 private preview
- `/mind` — interactive Neural Universe with a keyboard-operable List View and stable node links
- `/recruiter` — separate HTML-first recruiter view

The role line and concept copy are development previews. Production excludes those drafts, story,
résumé, contacts, professional history and achievements. All pages retain `noindex, nofollow`.

### Private Phase 05 review

With the existing ignored `private/planning/career-review.json` on the owner's machine, run
`node scripts/review-career.mjs`. Use [Recruiter](http://127.0.0.1:4185/recruiter) or
[Architect](http://127.0.0.1:4185/#experience). This separate development process binds to
loopback and keeps build output under `private/next-review`. Do not share or tunnel the preview.
The ordinary dev server omits the private timeline. Stop the review process with Ctrl+C.

Open `private/phase-05-review/index.html` from disk and answer
`private/planning/phase-05-owner-review.md` privately. These materials are excluded from Git.
The [Phase 05 report](docs/phase-reports/phase-05-architect-recruiter.md) gives the capture commands
and separates implemented features from outstanding publication decisions.

### Private Phase 06 review

Run `node scripts/review-story.mjs` with the ignored `private/planning/story-review.json`.
Open [Interruption](http://127.0.0.1:4186/#story) or [Reconnection](http://127.0.0.1:4186/#purpose).
This preview binds to loopback and uses `private/next-story-review` for development output. The
ordinary dev server and the production build retain the existing chapter descriptions. Keep the preview on the owner's computer.

Open `private/phase-06-review/index.html` or extract `private/phase-06-review.zip` and open its
`index.html`. The recordings, transcript, gallery fixtures, questionnaire and verification notes
work from disk. Record content decisions in `private/planning/phase-06-owner-review.md`.

### Private Phase 07 review

Run `node scripts/review-projects.mjs` with the ignored `private/planning/project-review.json`.
Open [Creations](http://127.0.0.1:4188/#work), [Work](http://127.0.0.1:4188/work),
[Alongside](http://127.0.0.1:4188/work/alongside), [Rupo](http://127.0.0.1:4188/work/rupo),
[Territory](http://127.0.0.1:4188/work/territory) or [Recruiter](http://127.0.0.1:4188/recruiter#projects).
This process binds to loopback, uses an ignored build directory and includes the existing owner story and career inputs when supplied.

Open `private/phase-07-review/index.html` from disk or extract `private/phase-07-review.zip`.
The gallery includes stills, recordings, the project evidence matrix, asset register and owner
questionnaire. Keep the preview and review package on the owner's machine.

### Private Phase 08 review

Run `node scripts/review-projects.mjs --mind` with the existing ignored Phase 05 and Phase 07 inputs
and `private/planning/mind-review.json`. Open [Explore My Mind](http://127.0.0.1:4189/mind),
[Alongside](http://127.0.0.1:4189/mind?node=alongside) or [List View](http://127.0.0.1:4189/mind?view=list).
The server binds to loopback and writes to an ignored directory. The standard development and
production routes use the abstract overview. Open `private/phase-08-review/index.html` or extract
`private/phase-08-review.zip` and open its index. Keep the preview and artifacts on the owner's machine.

### Phase 09 release candidate

For the private candidate, run `node scripts/review-projects.mjs --mind` and open
[the loopback preview](http://127.0.0.1:4189/). The production-shaped build uses
`npm run build` and `npm run start -- --port 4199`. See the
[Phase 09 report](docs/phase-reports/phase-09-launch-hardening.md) and [verification commands](docs/testing.md#phase-09-release-candidate).
The ignored review gallery is available at `private/phase-09-review/index.html`.

`DIGITAL_MIND_SITE_ORIGIN` is optional. Local review leaves it unset. A future approved HTTPS
origin supplies canonical and sharing URLs. The robots metadata, response header and crawler
policy maintain the release hold independently of that setting.

## Toolchain

Phase 00 verified live Context7, Playwright, Chrome DevTools and Blender MCP connections. Results,
warnings and restart notes are in the
[Phase 00 toolchain report](docs/phase-reports/phase-00-toolchain.md). The configured MCP servers
are supported by that live verification, not by configuration alone.

## Checks

Run the local quality checks and production build:

```powershell
npm run check
npm run format
npm run build
npm run test:e2e
```

`npm run check` runs ESLint, strict TypeScript checking and Vitest. Playwright starts the production
server on `127.0.0.1:4173` and checks desktop and mobile routes. Routine screenshots go to
`test-results/routes/` so the phase evidence stays intact. See the [Phase 04 report](docs/phase-reports/phase-04-chapters.md)
for profiling commands and test conditions. Open the [review gallery](docs/phase-reports/phase-04-review.html)
directly from disk to compare the three recordings, rendered frames and static alternatives.
The [testing guide](docs/testing.md) covers private Phase 06 verification and package reproduction.
Review media in `docs/phase-reports/assets/` and the Phase 01 study directory are local-only.
The galleries need their local assets. A fresh checkout includes the runtime artwork and fonts.

## Project structure

- `src/app/`: Next.js App Router pages, metadata and design tokens.
- `src/content/`: typed approved content and validation; local draft content is isolated in a
  development-only module.
- `src/components/`: semantic navigation, footer and purpose-led concept cards.
- `src/components/living-core/`: homepage renderer, procedural buffers, GLSL, preferences and presets.
- `public/fonts/`: self-hosted Latin WOFF2 subsets for the approved Space Grotesk and Inter fonts.
- `public/licenses/`: the included SIL Open Font License texts for the distributed fonts.
- `public/images/`: approved Living Core artwork and five WebP poses exported from the renderer.
- `tests/`: Vitest content validation and Playwright route checks.
- `.github/workflows/ci.yml`: locked install, quality checks, production build and route tests.
- `docs/decisions/`: dated architecture and design records.
- `docs/phase-reports/`: phase evidence and review artifacts.
- `private/planning/`: ignored local-only claim, asset, status and owner-question registers.

The homepage dynamically loads React Three Fiber and Three.js after hydration when animation
is allowed and the scene is visible. Pause motion saves a local preference. The system reduced
motion setting takes priority. Mind renders a native HTML explorer and loads its graph separately
when the graph view is active. Recruiter and Work use HTML without a canvas.

## Privacy and review boundaries

Keep this repository private. `PROJECT.md` includes private planning details and story candidates;
it is not website content. Do not add medical records, private client material, credentials,
unapproved photographs, real user data or confidential app plans to routes, tests or public assets.
Keep source résumés and original photographs outside this repository. Do not commit, push, merge,
publish or deploy without Omar's approval.

- `PROJECT.md`: authoritative product scope, evidence rules, phases and acceptance criteria.
- `AGENTS.md`: repository workflow, engineering rules and privacy boundaries.
- `DESIGN.md`: owner-approved visual direction and constraints.
- `PROGRESS.md`: phase status and review state.
- `docs/decisions/0001-foundation-stack.md`: Phase 00 stack decisions.
- `docs/decisions/0002-phase-01-design-system.md`: approved Phase 01 direction.
- `docs/decisions/0003-living-core.md`: renderer, native scroll and fallback decisions.
- `docs/decisions/0004-cinematic-chapters.md`: seven presets, transitions and resource boundaries.
- `docs/decisions/0005-professional-evidence.md` covers professional claims, shared data and résumé checks.
- `docs/decisions/0006-private-story-and-memory-gallery.md` covers the private narrative, gallery and publication boundary.
- `docs/decisions/0007-project-case-studies.md` covers the shared case-study model, evidence states and publication decisions.
- `docs/decisions/0008-neural-universe.md` covers deterministic graph layout, evidence and publication, URL state and renderer lifecycle.
