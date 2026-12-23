# PROGRESS.md — Digital Mind build ledger

Last updated: 20 December 2026

**Phases 00–04 approved. Phase 05 visual design and user experience approved. Phases 06–08 implementation and UX approved.**

Commit `3d65bf2` contains Phases 00–04. The authorised local checkpoints are `09bf16d` for Phase 05, `b347e50` for Phase 06, `ff1d0ab` for Phase 07 and `fd58c4a` for Phase 08. Phase 09 is on `phase-09-launch-hardening`. Review captures remain on disk outside Git.

The Phase 00 foundation was assembled on branch `phase-00-discovery` and approved by Omar. Its
files are preserved in the checkpoint on `phase-04-cinematic-chapters`. The Phase 00 app foundation,
strict TypeScript, local quality and test tools, lockfile, and CI workflow remain in the worktree.
Desktop/mobile screenshots and exact checks are in
`docs/phase-reports/phase-00-discovery-and-foundation.md`.
The Windows toolchain installation and post-restart verification are recorded in
`docs/phase-reports/phase-00-toolchain.md`; all four MCPs responded and the requested checks passed,
with the favicon 404 and DevTools trace file restriction documented there.

Use PROJECT.md §12 for each phase's detailed scope and definition of done. Update this ledger after
each task using real evidence. “Ready for review” is not “Approved”.

| Phase | Status | Evidence / blocker |
| --- | --- | --- |
| 00 Foundation | Approved by owner | Foundation and toolchain checks passed as recorded in their reports. Remote CI remains unobserved because no Git remote is configured; toolchain warnings are documented. |
| 01 Design | Approved by owner (17 Dec 2026) | Decisions locked in DESIGN.md and docs/decisions/0002-phase-01-design-system.md; review evidence and Interruption refinement are in docs/phase-reports/phase-01-creative-direction.md. |
| 02 HTML/content | Approved by owner (17 Dec 2026) | Implementation and evidence are in docs/phase-reports/phase-02-html-content.md. Production excludes preview-only role/project copy and retains noindex. |
| 03 Living Core | Approved by owner (17 Dec 2026) | [Visual review](docs/phase-reports/phase-03-review.html) and [technical closeout](docs/phase-reports/phase-03-closeout.md). No reproducible material resource leak. |
| 04 Choreography | Approved by owner (17 Dec 2026) | [Gallery](docs/phase-reports/phase-04-review.html), [report](docs/phase-reports/phase-04-chapters.md) and [ADR 0004](docs/decisions/0004-cinematic-chapters.md). Phone views are emulations. |
| 05 Professional/recruiter | Visual design and UX approved by Omar (17 Dec 2026) | [Report and claim register](docs/phase-reports/phase-05-architect-recruiter.md). Public claims, dates, résumé, contact, physical-device, screen reader and timed human recruiter checks remain open. |
| 06 Survivor story | Implementation and UX approved by Omar | [Phase 06 report](docs/phase-reports/phase-06-interruption-reconnection.md), private text-only preview, optional gallery with synthetic fixture coverage. Publication decisions, images and human verification remain open. |
| 07 Case studies | Implementation, visuals and UX approved by Omar | [Phase 07 report](docs/phase-reports/phase-07-creations-and-case-studies.md). Release status, attribution, authentic assets and publication remain open. |
| 08 Mind graph | Implementation, visuals and UX approved by Omar | [Phase 08 report](docs/phase-reports/phase-08-explore-my-mind.md). Exact claims and relationship discovery await publication decisions. |
| 09 Hardening | Private candidate for owner review; 09B vision rebuild ready for review (18 Dec 2026) | [Phase 09 report](docs/phase-reports/phase-09-launch-hardening.md) and [defect register](docs/phase-reports/phase-09-qa-register.md). Simulated homepage LCP, physical device and accessibility sign-off remain open. |
| 10 Release | Not started | Host/domain/publication approval pending. |
| 11 Playground | Deferred | Territory first after stable baseline. |
| 12 AI | Prototype groundwork only (preview-gated) | Local extractive Ask My Mind + 20-question eval done 18 Dec 2026; provider, privacy, cost and public-enable approval still needed. |
| 13 Additions | Deferred | Clocktower/Emotional Receipts plans and evidence pending. |

## Current decisions

- Omar approved Phase 00 on 16 December 2026 and Phases 01–04 on 17 December 2026.
- Locked Phase 01 decisions: Living Core home and Neural Universe mind directions; dark blue-and-amber identity; “I build with curiosity. I rebuild with purpose.”; Space Grotesk display and Inter body/interface text subject to readability/performance review; revised responsive hero; three graph clusters with a mobile chapter-list fallback; purpose-led Alongside/Rupo/Territory concepts; separate recruiter view; seven chapters and three static keyframe studies.
- “Software Engineer · Product Builder” is approved for local preview only. It is not approved for production/public output. Redundant supporting copy was removed in Phase 02.
- Phase 04 keeps Interruption quiet while preserving visible blue junctions and a matching static pose. The owner accepted the result.
- Phase 01 evidence remains under `docs/design/phase-01/` and `docs/phase-reports/phase-01-creative-direction.md`. It introduced no application dependencies or final interactive 3D experience.
- Codex VS Code extension, local working directory; Omar reviews and authorises Git operations.
- One phase per review cycle; private Git repo preferred.
- No medical story, résumé, contact detail, career evidence, project status or achievement is approved for public release.
- Use no paid backend, analytics, AI, GitHub API or public deployment in foundation.
- npm is the package manager; Node.js 24.22.3 is pinned in `.nvmrc`; exact app and tool versions are recorded in `docs/decisions/0001-foundation-stack.md`.
- Phases 03 and 04 use Three.js 0.187.0 with matching TypeScript declarations and React Three Fiber 9.8.2. Native scrolling drives one persistent renderer. No packages changed in Phase 04.
- Phase 00 CI is configured but not remotely executed because the repository has no GitHub remote.
- Phase 00 toolchain verification confirmed live Context7, Playwright, Chrome DevTools, and Blender MCP connections, read-only Blender scene access, route screenshots, and local quality checks. See `docs/phase-reports/phase-00-toolchain.md`.
- The private claim/asset checklist, project status register, and owner questions are under ignored `private/planning/`; they are not part of the deployable app.
- Phase 02 used the existing dependencies only. A production-artifact scan confirmed the role line and draft project copy are absent from `.next/server` and `.next/static`; see the Phase 02 report.

## Phase 03 checkpoint

- Phase 03 was developed on `phase-03-living-core`. [Decision 0003](docs/decisions/0003-living-core.md) records the renderer boundary, seeded geometry, motion choice, native scroll and adaptive quality. No commit, push or deployment.
- `npm run check` passed, including 13 unit tests. `npm run build` passed. `npm run test:e2e` passed 27 browser cases with one expected desktop skip. Checks covered the live shader, keyboard links, motion preference, context loss, missing WebGL, no JavaScript, resizing, history, navigation and offscreen pause.
- The AMD Radeon laptop GPU recorded 60 fps at 1440 × 900 and both emulated phone sizes. SwiftShader recorded 40.55 fps on desktop. All three presets used two draw calls. See the report for time, memory, device limitations and profiling commands.
- The upstream Fiber clock warning is non-blocking. The preview retains `noindex`. Role and draft project wording are still development-only. The Curiosity text comes from the approved Mind data.
- Omar accepted the composition, sculpture, palette, fallback and first transition. Three 240-cycle runs and a WebGL handle probe passed before Phase 04 began. Heap growth tapered, listener counts settled and all 482 animated contexts were released across both runs. See the [closeout](docs/phase-reports/phase-03-closeout.md).

## Phase 04 checkpoint

- One renderer carries seven chapter presets, six reversible transitions and a chapter menu. The approved Mind descriptions remain the only chapter text. All five additional static poses came from the same renderer. The separate recruiter route remains HTML-only.
- The [review gallery](docs/phase-reports/phase-04-review.html) includes three recordings and 42 still captures of the development preview. The [Phase 04 report](docs/phase-reports/phase-04-chapters.md) contains commands, measurements and limitations.
- `npm run check` passed all 15 unit cases plus lint and type checking. `npm run build` passed. `npm run test:e2e` passed 34 cases with two intentional mobile-only skips on desktop. Lighthouse Accessibility and Best Practices scored 100. Crawlability failed as expected under `noindex`.
- A 24-second Radeon pass over all chapters in both directions measured 59.92 fps desktop and 60 fps at both emulated phone widths. Each frame used two draws. No additional geometry uploaded while scrolling. The seven-state lifetime audit released all 482 animated contexts, with stable post-warm-up node and listener counts.
- Browser checks cover actual shader positions, same-canvas identity, 360px touch, 390px emulation, desktop, history, static mode and context loss. A sticky gradient that intercepted footer links was contained. Mobile chapter jumps are immediate to prevent focus scrolling from interrupting navigation.
- Omar approved all seven states and the existing architecture. Non-blocking refinements include more selective connection disruption in Interruption, clearer Creations branch associations, extra depth within budget, physical phone testing before production approval and follow-up of the upstream Three.js Clock deprecation.
- The local Git review found a single shared baseline across phase branches. A single integrated checkpoint captures the reviewed implementation. Historical screenshots, recordings and design explorations stay on disk outside Git. The private master specification was already tracked and must remain private.

## Phase report template

For each completed work session, create `docs/phase-reports/phase-NN-name.md`:

- Goal / approved scope:
- Work performed and files changed:
- Commands and exact results:
- Desktop/mobile preview checks (if applicable; note untested devices):
- Implemented / deferred / mocked:
- Decisions and evidence:
- Bugs, risks or blockers:
- Acceptance criteria met / not met:
- State: in progress / ready for review / approved / blocked:
- Omar's review decision:
- Next action (do not start next phase without approval):

## Phase 05 review · 17 December 2026

- [ADR 0005](docs/decisions/0005-professional-evidence.md) records the shared evidence model, private review boundary and résumé gate. Architect and the HTML recruiter profile use one dataset. Work and Recruiter are direct links even at 320px.
- Review [the local profile](http://127.0.0.1:4185/recruiter), [Architect](http://127.0.0.1:4185/#experience), the [local gallery](private/phase-05-review/index.html) and the [private questionnaire](private/planning/phase-05-owner-review.md). Restart the review with `node scripts/review-career.mjs`.
- Four historical roles, five groups of 18 linked skills and the introductory copy are private review material. Two additional groups await AI and ERP evidence. No employer or client names are displayed. The last end date remains unresolved.
- `npm run check` passed lint, TypeScript and 28 unit tests. `npm run build` and `npm run test:e2e` passed with 40 browser cases and two intentional desktop skips. The keyboard chapter navigation test passed six additional desktop repetitions after a focus scroll fix.
- `node scripts/capture-recruiter.mjs` passed eight widths, evidence filters, keyboard targets, script-free reading and print checks. The tagged A4 draft fits one page. Mobile Lighthouse scored 100 for accessibility and best practices on both builds. Indexing remains disabled.
- Omar personally reviewed and approved the Phase 05 design and UX. Specific claims, dates, destinations and a redacted PDF still require owner approval. Physical-device, screen reader and timed human recruiter checks remain open. Omar authorised Phase 06 after the local Phase 05 checkpoint.

## Phase 06 implementation approval

- [Phase report](docs/phase-reports/phase-06-interruption-reconnection.md), [ADR 0006](docs/decisions/0006-private-story-and-memory-gallery.md) and [verification commands](docs/testing.md).
- The private preview runs on `127.0.0.1:4186` with `node scripts/review-story.mjs`. Review `/#story`, `/#purpose` and the Alongside bridge. Open `private/phase-06-review/index.html` from disk or extract `private/phase-06-review.zip`.
- The two chapters extend the existing renderer with gentler dispersion and selective amber reconnection. Native links bypass the chapters. The story renders as HTML with paused, reduced or unavailable WebGL.
- Production and private narrative Lighthouse reached 100 for Accessibility and Best Practices. Quality checks passed with 33 unit tests and 44 browser cases. The production privacy scan found zero matches across 306 files. The same-device animation profile measured 59.83–59.96 fps against 60 fps in Phase 05. The lifecycle audit released all 482 animated contexts.
- Owner review uses proposed text with no photographs. Record individual decisions in `private/planning/phase-06-owner-review.md`. The extended `/story` route is deferred. Omar approved the visual direction, implemented functionality, UX and integration, and authorised the local Phase 06 checkpoint and Phase 07. Exact narrative, medical disclosure, photographs and publication remain open.

## Phase 07 owner review

- Creations, the independent Work index, three engineering cases and Recruiter use shared project records. Diagrams and illustrative previews work in HTML without WebGL.
- [Decision 0007](docs/decisions/0007-project-case-studies.md) and the [testing guide](docs/testing.md) document the publish gate, verification and reproduction. Open the [private preview](http://127.0.0.1:4188/work) and `private/phase-07-review/index.html` or `private/phase-07-review.zip`.
- The local checks passed with 39 unit tests, 46 production browser cases and 10 private browser cases. Lighthouse returned 100 for Accessibility and Best Practices on the reviewed routes. The production scan found zero hits across 289 artifacts. The controlled performance pass measured 59.88–60.00 fps.
- Omar approved the implementation, visuals and user experience and authorised a local Phase 07 checkpoint and Phase 08. The private questionnaire, evidence matrix and asset register retain separate decisions on case claims, attribution, status, branding, media, links and future access.

## Phase 08 approval

- The directly accessible Mind route provides a deterministic neural graph with bounded orbit, zoom and focused connections. Search, domain filters, deep links, details, native history and the equivalent HTML list share one exploration state.
- The [local preview](http://127.0.0.1:4189/mind) includes the three case-study nodes and selected professional evidence. The production-shaped overview uses existing abstract chapters and profile copy. The Memories domain has no nodes.
- Read [ADR 0008](docs/decisions/0008-neural-universe.md) and the [technical report](docs/phase-reports/phase-08-explore-my-mind.md) for verification, and open `private/phase-08-review/index.html`. Omar approved the implementation, visual direction, functionality and UX and authorised the local Phase 08 checkpoint and Phase 09. Publication decisions remain in the private approval register.

## Outstanding owner material

See PROJECT.md §14. The Phase 07 source review backs the private draft. Omar still needs to confirm current project distribution and status, individual contributions, professional dates, demos, approved screenshots, story copy, photo selection and contact links.

## Phase 09 owner review

- Review the complete [private preview](http://127.0.0.1:4189/) and the [production-shaped build](http://127.0.0.1:4199/). The offline package is under `private/phase-09-review/` with a separate ZIP and questionnaire.
- The verification run passed 64 unit cases, 69 production browser cases and 26 private browser cases. The privacy scan inspected production artifacts and 70 loopback responses. See the report for measurement conditions, browser limits and failed performance targets.
- Keep Phase 09 unstaged pending review. Phase 10 requires explicit approval, resolution or acceptance of the open quality gates, and separate publication decisions recorded in `private/planning/phase-09-publication-register.md`.

## Ask My Mind prototype (Phase 12 groundwork, local only)

- Omar authorised the prototype 2026-12-18. Panel in the `/mind` scroll journey + `POST /api/ask`; production hides both (404) unless `ASK_MY_MIND_ENABLED=true` after provider/budget/content approval.
- Default answerer is local extractive retrieval over the mind graph — no keys, no spend. OpenAI/Anthropic providers are env opt-in only, behind the same guardrails, with output validated to known node IDs and local fallback.
- Cited nodes illuminate in the universe; citations link to node pages; résumé draft nodes are marked pending publication approval and never enter the production graph.
- Design, provider/cost comparison, guardrails and 20-question eval plan: [docs/ask-my-mind-prototype.md](docs/ask-my-mind-prototype.md). Eval run 2026-12-18: 20/20 after retrieval fixes, [docs/ask-my-mind-eval.md](docs/ask-my-mind-eval.md).

## Phase 09B — vision rebuild and queue (18 December 2026)

State: **ready for Omar's review on branch `phase-09b2-prototype`. Not
merged, no pull request, no deployment.** Omar authorised the work not
needing his involvement on 2026-12-18; the approvals recorded below are
only the ones he actually gave that day.

### What happened today

- Omar shared the original vision breakdown and said the 3D element
  felt off; the homepage was rebuilt around it: full-bleed Living Core
  with cinematic camera poses per chapter, subtle bloom (dialled back
  per art direction: near-black, ice blue, amber; err dimmer; no node
  rings), pinned cinematic beats, soft-capped knot brightness.
- Vision rebuild 1–6: opening assembly sequence (particles form the
  core), clickable Architect career clusters, Creator gallery project
  worlds, Explore My Mind six clusters with path following, clickable
  chapter nodes in the Living Core, hover labels, pathway illumination
  and ambient dust depth. Node rings were then removed at Omar's
  direction; hover label and pathway illumination remain.
- Explore My Mind was rebuilt three times in the day and settled as a
  scroll journey: one persistent universe, camera travels cluster to
  cluster (Knowledge, Experience, Creations, Memories, Values,
  Future), featured nodes as links, closing index of every node, slim
  progress dots, and node pages at `/mind/[slug]` with connections as
  links for path following. The dock/search/filter explorer was
  deleted. **Omar approved this Explore My Mind scroll journey with
  node pages on 2026-12-18.** Production generates only the approved
  node pages; résumé draft nodes render only in local preview and 404
  in production.
- Ask My Mind prototype (Phase 12 groundwork, preview only): see the
  section above and
  [docs/ask-my-mind-prototype.md](docs/ask-my-mind-prototype.md).
  Default answerer is local extractive retrieval — no keys, no spend.
  Production hides the panel and 404s `/api/ask` unless Omar enables
  it after approving provider, budget and content scope.
- Content promotion: Omar approved his current role (Software
  Developer at Aptus Business Solutions, Nov 2022–present), Applied AI
  as the next role target, and publishing his email and LinkedIn.
  Those facts are now in production content (10 production mind nodes
  including Applied AI Engineering). Past roles, skills, education,
  hobbies, values and story content remain preview/draft pending his
  decisions in the content approval pack.

### Queue items 1–6 (authorised 2026-12-18)

Local commits are on `phase-09b2-prototype`; the remote branch carries
snapshot commits of the same trees, so remote SHAs differ from local
SHAs. Nothing is merged or deployed.

1. Explore My Mind continuous scroll-scrubbed camera and cluster
   emphasis — local `dc29e3a`.
2. Explore My Mind subtle bloom on medium/high tiers — local
   `4b95701`.
3. Creator depth: floating concept phone and explorable architecture —
   local `cc6ca3d`.
4. Architect places: separated career clusters with camera tracking —
   local `2dcc327`; remote snapshot `1f9d34f` (verified 2026-12-18,
   parent `eaa4542`, the content-promotion snapshot).
5. Ask My Mind 20-question eval — local `af3a030`, remote `9757dae`.
   First run 16/20; retrieval fixes (synonym weighting, cluster-anchor
   penalty, specific-token unknown gate); rerun 20/20 against the
   local extractive answerer, production scope clean. Report:
   [docs/ask-my-mind-eval.md](docs/ask-my-mind-eval.md).
6. Hardening — local `e98f8ac`; remote push attempted 2026-12-18,
   approval timed out, so at time of writing the remote head is still
   the item 5 snapshot `9757dae` and item 6 is local-only.
   Accessibility: mind progress links keep accessible names and
   usable targets at mobile widths (were 7×7px, unnamed); nav/footer
   link targets enlarged; Ask input gets inherited font, focus ring
   and readable placeholder; recruiter skill-filter radios show focus
   on their pill; journey copy is click-through so canvas nodes stay
   selectable behind copy on narrow screens. Performance: the gated
   Ask panel is lazy-loaded out of the production `/mind` initial
   bundle; the Three.js chunk (~939 kB, ~246 kB gzip) was already
   lazy and is in no route's initial scripts. Test repair: shader
   uniform readback broke when bloom's composite became the current
   program, so the renderer mirrors chapter/signal/clock to canvas
   data attributes; a QA tier pin (`digital-mind.tier`) keeps e2e
   deterministic on software rendering; the recruiter spec now
   expects the approved contact/history. Checks: `npm run check`
   (102 unit tests), `npm run build`, browser audit at 320/390/1440
   with zero console errors and zero horizontal overflow, contrast
   tokens all ≥8:1 on the near-black background, e2e 69 passed,
   15 skipped.

Queue item 7 is this section. Its local commit follows item 6; remote
status is whatever the branch head shows when read — this ledger does
not claim a push it cannot see.

## Hybrid World branch (20 December 2026)

Omar approved exploring a hybrid 3D-portfolio direction on a branch rather
than as a separate project: Bruno Simon-style playfulness, audience routing
(Recruiter / Builder / Explorer) and Digital Mind's neural-world identity,
with a fast conventional path to work, recruiter view and contact.

Before branching, remote `phase-09b2-prototype` (head `db96c59`) was audited
against the local clone by Git blob SHA across every directory: all 161
tracked files identical, 0 missing, 0 extra, 0 mismatched. That closes the
earlier partial re-audit (46 of 149 text files before a rate limit).

Branch `hybrid-world-prototype` was created from `phase-09b2-prototype`.
The first-slice plan is `docs/hybrid-world-first-slice.md`: a parallel
`/world` route. Omar then confirmed the five plan decisions: click-to-travel
first (avatar-ready layout), mode-picker overlay with the world visible
behind it, a neural archipelago of Alongside/Rupo/Territory project islands,
a light story layer in the world with the full chapters staying cinematic,
and signal-pulse/memory-spark play plus one working Territory hex-claim
mini-demo. Homepage, `/mind`, `/work` and `/recruiter` stay untouched until
Omar judges the slice. No merge or deploy without his explicit go-ahead.

### Open Omar decisions

- Homepage visual verdict on the vision rebuild (Explore My Mind
  journey is approved; the homepage as a whole is not yet).
- Content approval pack: past roles (including whether client names
  may be published), skills, education, hobbies, values, Interruption
  wording and photos, headline/tagline wording, project links and
  screenshots (projects still building).
- Ask My Mind: provider (local-only, OpenAI or Anthropic), public /
  gated / preview-only, rate-limit and budget caps, disclaimer and
  suggested-question wording. Eval must rerun against any model
  provider before a public enable.
- Phase 10: host, domain and publication approval. Vercel is
  connected with nothing linked; no deploy without Omar's explicit
  go-ahead.
- Local follow-ups from his machine: regenerate binary stills, e2e
  rerun result there, mobile hero check on a physical device.
- Hybrid World: whether the neural archipelago becomes the homepage or
  stays a companion experience, whether click-to-travel is playful enough
  or free movement is worth its cost, and whether the Territory demo earns
  Rupo/Alongside demos next.

### Hybrid World first slice built (20 December 2026)

Omar authorised building the slice. `/world` now exists as a parallel,
unlinked route: mode-picker overlay (Recruiter / Builder / Explorer plus
fast exit, direct mode URLs, remembered mode), a procedural neural
archipelago around the Living Core (Alongside care ring, Rupo timeline
ribbon, Territory hex neighbourhood in local preview), click-to-travel
camera, signal pulse, one memory spark per island, a deterministic
Territory hex-claim mini-demo with rival pushback, score and reset, a
guided Recruiter tour, and a designed static fallback for reduced motion
or unavailable WebGL. Panels read only from `getSiteContent()`; island
geometry is assigned by content order, so production (no approved
projects) renders the archipelago with islands held for review and no
local-preview copy. Verified: `npm run check` (115 unit tests),
`npm run build`, production world e2e (10 passed, 8 preview-only skipped)
and dev-preview world e2e (16 passed, 2 production-only skipped), plus a
production bundle scan finding no local-preview summaries, concepts,
themes or role line. Screenshots were software-rendered (SwiftShader, low
tier); look, brightness and feel on a real GPU are Omar's call. Next
decision is his verdict on the slice before any homepage integration,
free movement, or further demos.

### Hybrid World composition polish (21 December 2026)

Omar chose polishing the composition before further demos, avatar work or
homepage integration. The archipelago is now a foreground arc — Living Core
elevated at the back centre, Alongside and Territory flanking, Rupo
centre-front — so no island hides behind the Core in overview or picker
states; Rupo's pathway bows sideways instead of projecting as a vertical
line. The picker is headline-top / cards-bottom with the world in the clear
middle band and a contrast veil behind the text only. The stage height now
accounts for the header and the local-preview ribbon, so the bottom island
selector, tour bar and Pause motion switch fit inside the viewport without
clipping or overlap (covered by a new e2e assertion); the identity block
has a veil pill for focused views, panel height is tied to the stage, and
narrow viewports pull the camera back by aspect so the whole arc stays in
frame. The static fallback mirrors the new layout. Verified:
`npm run check` (116 unit tests), `npm run build`, production world e2e
(12 passed, 8 preview-only skipped), dev-preview world e2e (18 passed,
2 production-only skipped), production bundle scan clean of local-preview
copy, and desktop/mobile screenshots inspected across picker, overview,
each island focus, recruiter tour and static fallback. Screenshots remain
software-rendered (SwiftShader, low tier, no bloom); brightness and feel
on a real GPU are Omar's call. Remaining limits: on phones the picker is
still card-dominated (Core visible in the band, islands glowing through
translucent cards), Rupo looms in the foreground of Alongside/Territory
focus views, and 3D island clicking on touch is still device-unverified.
No merge, deploy or navigation change; next step is Omar's verdict before
Rupo/Alongside demos, free movement or homepage integration.

### Hybrid World Rupo and Alongside demos (23 December 2026)

Omar chose building the Rupo and Alongside island demos next, ahead of
avatar free-roam and homepage integration. Each island now has play that
proves the product at Territory-demo quality. Rupo: pick a fictional meal
card, scan it to reveal a deterministic protein estimate range, adjust
portion and estimate within the range, and log it toward a fictional
75g day ring; the ribbon nodes light and an amber progress arc grows
around the island. Alongside: send a gentle check-in to five fictional
circle members (roles and initials only), each deterministic response
lights its care-ring node, and completing the circle is announced.
Both demos are pure tested rule modules with HTML panel controls synced
to the 3D island, keyboard-operable, resettable, labelled illustrative,
and usable in the static/reduced-motion fallback (static islands brighten
with progress). No real photos, APIs, messages, monitoring, medical or
nutrition advice, health claims, or personal data. Demo copy and data
live in `src/content/world-demo-content.ts`, dynamically imported by the
world page in development only — the same gate as local-preview content —
so production bundles and HTML contain none of the demo strings; when
project content is approved, demo content moves into the approved
dataset and the gate is revisited. Note the local-preview Rupo summary
still describes a personal-record timeline, so the meal-scan demo runs
ahead of the preview copy and stays preview-only until Omar approves
project wording. Verified: `npm run check` (126 unit tests, including
10 new demo-rule tests), `npm run build`, production world e2e
(12 passed, 12 preview-only skipped), dev-preview world e2e
(22 passed, 2 production-only skipped, single worker; one parallel-run
desktop timeout under dev-server load passed on targeted and
single-worker reruns), and a production scan of the whole `.next`
output finding zero local-preview or demo strings. Desktop/mobile
screenshots in `workspace/digital-mind-shots/hybrid-world/demos/` are
software-rendered (SwiftShader, low tier, no bloom); brightness and feel
on a real GPU remain Omar's call. Local only at this point: push waits
for a turn where Omar is present to approve, then remote audit before
he pulls. No merge, deploy or navigation change.
