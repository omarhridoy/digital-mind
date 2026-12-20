# Hybrid World — first slice plan

Date: 20 December 2026
Branch: `hybrid-world-prototype`
Base: `phase-09b2-prototype` at remote commit `db96c59`

## Decision

Build the hybrid direction inside the existing Digital Mind repository, on its
own branch, as a parallel experience. Do not start a separate project and do
not replace the current homepage until Omar has judged the prototype.

The hybrid borrows three things:

- Bruno Simon's sense of play and discovery, without copying the car world.
- Sumanth Samala's audience routing, without copying the Netflix styling.
- Digital Mind's Living Core, neural-universe identity, approved content,
  Explore My Mind journey and Ask My Mind groundwork.

Base verification completed before branching: all 161 tracked files on remote
`phase-09b2-prototype` were compared with the local clone by Git blob SHA.
Result: 161 identical, 0 missing, 0 extra, 0 mismatched.

## Experiential criteria

The slice succeeds only if it feels like a place worth exploring while still
working as a portfolio:

- **First 5 seconds:** Omar's name, headline and a memorable neural world are
  immediately clear. No compulsory intro or fake loading sequence.
- **First 30 seconds:** a recruiter can reach selected work, recruiter view,
  contact and résumé (when an approved résumé is available) without learning
  game controls.
- **Around 3 minutes:** a visitor understands that Alongside, Rupo and
  Territory are three districts of one mind, connected by curiosity,
  resilience and purpose.
- **Play:** hovering, selecting and travelling between districts feels alive;
  at least one small playful interaction rewards curiosity.
- **Trust:** every project claim comes from the existing typed content system.
  Preview-only material stays preview-only. Nothing is invented to fill a
  panel.

## First slice scope

Build one parallel route, `/world`, leaving `/`, `/work`, `/mind` and
`/recruiter` untouched. Do not link `/world` from the main navigation until
Omar approves the direction.

### The world

- The Living Core sits at the centre of a compact neural city / mind world.
- Three project districts surround it, joined by fine ice-blue and amber
  pathways:
  - **Alongside — Empathy:** a warm care ring with orbiting chosen-circle
    nodes.
  - **Rupo — Understanding:** a precise timeline ribbon / stepped platforms.
  - **Territory — Connection:** a fictional hex-tile neighbourhood with a
    visible activity path.
- Geometry is procedural Three.js / React Three Fiber. No Blender assets, no
  stock models and no third-party game art in the first slice.
- District identity uses shape and label as well as colour. The existing
  near-black, ice-blue and amber palette remains dominant.

### Audience modes

The entry overlay shows Omar's identity first, then three mode choices plus a
fast exit. The picker is an invitation, never a gate.

- **Recruiter:** guided stop order — identity, strongest available proof,
  project districts, contact / résumé. Next, Back, Skip tour and Exit are
  always visible. Panels stay concise and outcome-led.
- **Builder:** same world, technical emphasis — architecture, stack,
  decisions and links to existing case-study routes when content approval
  allows them.
- **Explorer:** free selection of districts and story points, playful
  interactions and secrets. Ask My Mind joins this mode only after its
  existing provider/privacy/public decisions are made.
- **Just show me the work:** direct link to `/work`, with `/recruiter` also
  persistently reachable.

Modes change ordering, emphasis, guidance and panel depth. They do not fork
the content into three copies. Mode and focused district are reflected in the
URL (for example `/world?mode=builder&focus=rupo`) so links are shareable and
browser back/forward behaves sensibly. A visitor's last mode may be remembered
locally; no tracking is introduced.

### Interaction

- Click or tap a district, or choose it from an equivalent HTML list, to
  travel there. Camera movement is eased, bounded and reversible.
- Selecting a district opens an HTML panel: right side on desktop, bottom
  sheet on mobile. Escape closes it and returns focus to the control that
  opened it.
- Limited drag-orbit around the current focus is allowed in Explorer mode.
  Normal page navigation is never trapped.
- One playful interaction ships in the slice: sending a signal pulse along a
  pathway from the Core to a district, with a small collectible memory spark
  hidden in each district. Sparks are delight only; no content is locked
  behind them.
- No vehicle, avatar, WASD movement, physics engine, sound, multiplayer or
  visitor messages in the first slice. Those are later decisions, judged
  after the world itself works.

### Content rules

- Panels read from `getSiteContent()` and the existing typed content schema.
  No district copy is hard-coded in scene components.
- Production currently approves no project entries, while Alongside, Rupo and
  Territory exist as local-preview projects. The prototype may show them in
  local preview with their preview status visible; production output must
  continue to exclude them until Omar approves project wording, status,
  links and screenshots.
- Contact uses the already approved email and LinkedIn. Résumé download
  appears only when the existing approved-résumé path actually has a file.
- No screenshots, demo links, GitHub links, metrics or release claims appear
  without the approvals the current content system already requires.

## Technical approach

Reuse the current stack: Next.js App Router, strict TypeScript, Three.js
0.187 and React Three Fiber 9.8. Add no dependency for the first slice — no
Drei, Rapier, GSAP or Zustand until a concrete need is proven.

Planned files:

- `src/app/world/page.tsx` — server-rendered shell, metadata, semantic
  fallback content and district list.
- `src/app/world/world.css` — overlay, mode picker, panel and responsive
  layout using existing design tokens.
- `src/components/world/world-experience.tsx` — client boundary, mode/focus
  state, URL synchronisation, panel and keyboard behaviour.
- `src/components/world/world-scene.tsx` — lazy-loaded R3F canvas, district
  geometry, pathways, signal pulse and camera presets.
- `src/components/world/districts.ts` — typed district/mode configuration:
  positions, camera targets, guided order and panel emphasis.
- `src/components/world/districts.test.ts` — deterministic tests for mode
  ordering, focus targets and URL parsing.

State rules:

- React state owns mode, focus and panel visibility. Per-frame values live in
  refs and uniforms, never in React state.
- One canvas only, lazy-loaded after the HTML shell. Pause when hidden or
  offscreen; dispose geometries, materials and listeners on unmount.
- Reuse the Living Core quality approach: tiered particle counts and pixel
  ratio, slow-frame downgrade, and a static fallback that still presents the
  districts and panels as a designed page.
- Reduced motion means instant camera cuts, no pulse animation and no idle
  drift. WebGL failure never blocks content or navigation.

## Build sequence

1. **Static shell first.** `/world` route with identity, mode picker, district
   list, panels and fast-path links, fully usable with no WebGL.
2. **World scene.** Core, three districts, pathways, hover/selection states
   and camera travel between overview and district presets.
3. **Mode choreography.** Recruiter guided order, Builder panel emphasis,
   Explorer free selection, URL state and local mode memory.
4. **Play and polish.** Signal pulse, memory sparks, quality tiers, mobile
   recomposition, reduced-motion and static fallback passes.
5. **Verify and hand over.** Checks below, desktop/mobile screenshots, push
   to `hybrid-world-prototype`, audit the remote branch file-by-file, then
   Omar judges look and feel on his real GPU.

Each step is reported with its verified push. Background work does not appear
as a task card in Omar's view, so progress arrives in chat with commit links.

## Acceptance checks

- `npm run check` and `npm run build` pass; relevant Playwright journeys pass.
- Unit tests cover district configuration, mode ordering and URL parsing.
- E2E covers: mode selection, district open/close by mouse and keyboard,
  Escape focus return, guided-tour next/back/skip, fast-path links, mobile
  viewport layout, reduced-motion/static fallback.
- Production build still excludes local-preview projects and draft content.
- Desktop and mobile screenshots inspected at real viewport sizes for
  overlap, contrast, label legibility and panel behaviour.
- Performance is measured, not assumed: hero text renders before canvas
  initialisation, one canvas only, quality downgrade and static fallback
  exercised. Software-rendered visuals are labelled as such; bloom and
  brightness remain Omar's call on real hardware.
- No merge, no deploy and no navigation change without Omar's explicit
  go-ahead.

## Out of scope for the first slice

- Replacing the homepage or retiring the seven-chapter journey.
- Free-roam avatar/vehicle movement, WASD controls or Rapier physics.
- Blender-modelled environments, sound design, multiplayer, whispers or
  achievements.
- Public Ask My Mind, analytics, contact backend or any paid service.
- New project claims, screenshots, links or personal-story material.

## Decisions for Omar after seeing the slice

1. Does the neural-city metaphor beat the current cinematic journey as the
   homepage, or should `/world` remain a companion experience?
2. Is click-to-travel playful enough, or is free movement worth its mobile,
   accessibility and asset cost?
3. Do Recruiter / Builder / Explorer feel like the right mode names and
   depths?
4. Which project leads the Recruiter route once project content is approved?
5. Are memory sparks the right kind of play, or should secrets carry story
   fragments instead?

## Risks

- **Content approval is the real bottleneck.** The world can be built before
  project panels can be published; preview labelling must stay honest.
- **Scope creep into a game.** Physics and free movement are attractive but
  multiply controls, collision, mobile and testing work. The slice proves
  place and travel first.
- **Branch divergence.** `phase-09b2-prototype` remains the frozen fallback;
  the hybrid branch either wins and becomes the release path, or is deleted.
  Do not maintain both experiences indefinitely.
- **Performance on real devices.** Procedural geometry and tiering keep the
  budget honest, but only Omar's hardware and a physical phone settle feel.
