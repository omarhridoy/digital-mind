# Phase 04 — Full cinematic chapter system

17 December 2026 · `phase-04-cinematic-chapters` · **Approved by Omar**

[Review all frames and recordings](phase-04-review.html) · [Try the local experience](http://localhost:3000/) · [Preset and transition reference](../decisions/0004-cinematic-chapters.md) · [Phase 03 closeout](phase-03-closeout.md)

## Owner review

Watch the [desktop journey](assets/phase-04-desktop.webm), [390px journey](assets/phase-04-mobile-390.webm) or [360px journey](assets/phase-04-mobile-360.webm). The gallery includes the [approved storyboard](assets/phase-01-storyboard.png), seven rendered and seven static frames per size. The recordings show scripted native scroll and desktop pointer motion. Their 26-second pace is for review. Browsers follow the visitor’s scroll position.

Omar accepted all seven states, structural transitions, blue-to-amber progression, desktop and mobile compositions, static alternatives and the evolved Becoming sculpture. Keep the procedural renderer. This decision grants no content or release approval.

Non-blocking follow-up work includes disrupting selected connections more meaningfully in Interruption, clarifying individual project associations in Creations, adding depth within existing budgets, testing physical phones before production approval and revisiting the upstream Three.js Clock deprecation.

The review page loaded all 42 images across its controls and fit at 320, 360, 390 and 1440 pixels. All three WebM files played to completion together in local Chromium. Each contained 650 frames over 26 seconds. Simultaneous playback reported five dropped frames each on the desktop and 390px videos and zero on the 360px video. The renderer measurements below were taken separately. The captures precede a change to the home link’s accessible name that leaves these layouts unchanged.

## Implementation

- **PASS** — The [Phase 03 resource investigation](phase-03-closeout.md) preceded expansion. Repeated route and pause cycles showed tapering heap growth with stable backing storage and listener counts. No material leak was reproduced. The approved rendering architecture and dependency versions remain intact.
- **PASS** — One sticky renderer transforms the same sixteen junctions. Blue pathways approach the camera, organize into terraces, open gaps, then reconnect in amber. Three branches unfold into interwoven blue and amber lobes. The quiet state retains visible islands and slows movement to 8%. Directional pulses and local particles share the cable coordinates. No new chapter requires a geometry upload.
- **PASS** — `src/components/living-core/` contains the measured-offset controller, chapter menu, presets, form targets, seeded geometry and shared GLSL. `src/app/page.tsx`, `journey.css`, the shared header and global navigation styles keep the page semantic. The menu accepts keyboard, touch, Escape and browser history. Chapter links and work shortcuts remain native. Recruiter and Mind remain independent HTML routes.
- **PASS** — Existing approved Mind descriptions supply the six later sections. The production build retains the role and concept gates. Only the development captures show the draft role and Alongside, Rupo and Territory links. No medical account, personal image, job history, achievement or contact information was added. No dependency, paid service, content source, commit, push or deployment was introduced.
- **PASS** — The original poster and Curiosity crop remain. Five more local WebPs were exported from live WebGL draws. A static or reduced-motion visitor sees the poses in normal page flow. Pausing unmounts the renderer. Hidden and offscreen views suspend it. Missing WebGL and real context loss leave HTML navigation and artwork available.
- Context7 returned versioned Fiber 9.8.2 guidance. Three 0.187.0 and Playwright 1.66.0 were unindexed there. Current docs were cross-checked with installed source and actual browser runs. The installed Three BufferAttribute constructor defaults to unnormalized values, as required by the packed indices. No upgrades or extra animation controller were needed.

## Rendering profile

Production Chromium 160.0.8195.19 on Windows used AMD Radeon Graphics via ANGLE D3D11. The two phones are **touch and viewport emulation** on the same laptop with DPR 3. The 360px run also reports four logical processors to exercise low quality. No physical device or CPU slowdown is implied.

Each run collects point draw submission intervals after 25 initial draws while scrolling to Becoming and back over 24 seconds. Intervals include browser scheduling. GPU execution and physical presentation were not timed. Heap readings here are before and after the pass without forced GC.

| Viewport           | Tier   | First draw | Frames / calls |   fps | Median / p95 / p99 / max ms | JS heap KiB   |
| ------------------ | ------ | ---------: | -------------: | ----: | --------------------------- | ------------- |
| Desktop 1440 × 900 | High   |   941.5 ms |  1,439 / 2,878 | 59.92 | 16.7 / 17.2 / 17.5 / 33.6   | 8,420 → 8,537 |
| Emulated 390 × 844 | Medium |   566.8 ms |  1,441 / 2,882 |    60 | 16.7 / 17.2 / 17.5 / 28.9   | 8,106 → 8,354 |
| Emulated 360 × 800 | Low    |   564.9 ms |  1,441 / 2,882 |    60 | 16.7 / 17.3 / 17.6 / 18.2   | 7,726 → 8,552 |

**PASS** — No measured draw interval exceeded 50 ms and no tier dropped. The browser observed two main-thread long tasks on desktop (51 and 215 ms) and one on the low-tier page (50 ms) across startup and sampling. The separate frame window begins after startup. These readings cover the final renderer and mobile choreography before the accessible brand markup adjustment.

The [Phase 03 baseline](phase-03-living-core.md) covered only the opening transition and return in ten seconds. It measured 60 fps across all three Radeon sizes with 95th-percentile intervals of 17.2, 17.3 and 17.3 ms respectively. The longer journey has a different workload. Both tests use the same instrumentation and hardware.

| Quality | Backing pixels | Points | Line segments | Uploaded attribute bytes in both phases | Bytes uploaded during travel |
| ------- | -------------- | -----: | ------------: | --------------------------------------: | ---------------------------: |
| High    | 921 × 819      | 22,400 |        17,214 |                               1,591,184 |                            0 |
| Medium  | 487 × 546      |  7,800 |         6,258 |                                 568,848 |                            0 |
| Low     | 360 × 393      |  3,600 |         2,453 |                                 238,168 |                            0 |

The first Phase 04 prototype used 32 bytes per vertex, which exceeded the earlier working budget. Sharing a byte between cable position and pulse phase brought this back to 28. Every stable frame used two draws. A 24-second pass submitted no new attribute buffers during chapter changes. Measurements exclude textures allocated by the driver and do not represent total GPU memory.

## Loading and accessibility

Chrome DevTools MCP traced the final production homepage with cache bypass, Fast 4G selected and 1× CPU. These are localhost observations. LCP describes visible content loading. The first WebGL draw occurs separately.

| Viewport                 | Phase 03 → 04 LCP | Phase 04 CLS | Requests | Optimized image transfers |
| ------------------------ | ----------------- | -----------: | -------: | ------------------------- |
| Desktop 1440 × 900 DPR 1 | 122 → 149 ms      |         0.00 |       25 | 52,392 + 23,146 B         |
| Mobile 390 × 844 DPR 3   | 142 → 178 ms      |         0.00 |       23 | 61,508 + 27,160 B         |

- **PASS** — Both traces reported a live canvas, no console errors and no non-200 resource entries. Relative to the Phase 03 trace, each page fetched one additional image. Encoded JavaScript measured 396,877 B animated and 148,159 B reduced, up from 394,470 B and 147,389 B. Both remain within the 400 kB and 150 kB working budgets. Reduced motion mounted zero canvases.
- **PASS** — The final mobile Lighthouse run gave Accessibility 100 and Best Practices 100. The visible and accessible home link name was checked at 320, 360, 390, 768 and 1440 CSS pixels. None of those widths had horizontal page overflow.
- **Expected FAIL** — The private preview’s `noindex, nofollow` directive intentionally failed the crawlability audit. SEO was 63. The other 48 audited checks passed.

## Lifetime and disposal

`scripts/audit-lifetime.mjs` repeated the Phase 03 forced-GC method on the seven-state production build. One canvas was live at each animated checkpoint. The control never created one. The last Work navigation released the final context in each case. The subsequent mobile-only transform and text-shadow refinement leaves the lifecycle paths unchanged.

| Case               | Used JS heap KiB at 0 / 40 / 80 / 120 / 160 / 200 / 240 | Backing KiB from 40 onward | Nodes / listeners from 40 onward | Created / lost |
| ------------------ | ------------------------------------------------------- | -------------------------: | -------------------------------- | -------------- |
| Home → Work → Home | 5,623 / 7,963 / 8,307 / 8,466 / 8,714 / 8,897 / 8,945   |                      3,007 | 381 / 366                        | 241 / 241      |
| Pause → Play       | 5,342 / 7,180 / 7,421 / 7,592 / 7,681 / 7,865 / 7,897   |                      3,017 | 389 / 363                        | 241 / 241      |
| Reduced navigation | 2,892 / 4,063 / 4,286 / 4,422 / 4,515 / 4,572 / 4,599   |                        515 | 371 / 344                        | 0 / 0          |

**PASS within the measured window.** The last 40 iterations added 48, 32 and 27 KiB. The initial warm-up was much larger. Compared with the two-state route test, mounted DOM nodes rose from 188 to 381 and listeners from 348 to 366. Both measures stayed flat after warm-up. The larger HTML page and the control’s growth matter when interpreting these readings. Heap use did not return to cold-start levels. The data supports tapering without demonstrating a material leak or ruling out smaller long-term retention.

Each animated run allocated 1,446 buffers, 482 vertex arrays, 482 programs, 964 shaders, 964 textures and 723 framebuffers over 241 contexts. The new packed routing attribute adds two buffer handles per mount while keeping uploaded bytes constant. Explicit deletion was observed for all shaders and vertex arrays. The remaining handles became invalid with context loss. A separate final-build probe confirmed zero valid handles out of 21 per context across five exits. The scene’s scroll, pointer and visibility handlers were absent on Work. One additional pageshow listener over cold startup remained, consistent with the Phase 03 observation. No WebGL draws or page animation callbacks were recorded over eight browser frames after exit.

## Visual and interaction checks

| Check                                              | Result                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Desktop 1440 × 900, mobile 390 × 844 and 360 × 800 | PASS. Seven rendered and seven reduced-motion frames per size. The longest local copy and primary actions fit at all stops. The first heading retained its two-line composition.                                                                                                                                                                       |
| Reversibility and continuity                       | PASS. Tests sampled the actual shader chapter uniform at every stop and midpoint going forward and back and retained the same canvas element. Mobile tests also measure the visible space below departing text.                                                                                                                                        |
| Links and input                                    | PASS. Direct fragments, name aliases, Escape, keyboard, touch swipe, repeated menu jumps, back, forward, resize, route return and recruiter access were exercised in Chromium.                                                                                                                                                                         |
| Failure paths                                      | PASS. Pause and resume, saved preference, reduced-motion changes, offscreen suspension, real context loss including mid-journey, simulated WebGL absence and JavaScript-disabled home links were exercised.                                                                                                                                            |
| Publication controls                               | PASS. Production has no concept links or generated project detail paths. A draft slug returned 404. Role and all three descriptive strings were absent from the production scan. Existing illustration classes and slug comparisons still use project identifiers. Privacy pattern scans of source, scripts, tests and public assets found no matches. |

**Findings addressed.** A sticky pseudo-element extended past the journey and intercepted the footer link. Its bounds and pointer behavior are now constrained. A focus scroll could interrupt mobile smooth anchor navigation, so taps and keyboard links jump directly. Swipes continue to scroll normally. The touch test waits for the browser’s scrollend before opening the menu. The original mobile text veil hid most of the form in some intermediate frames. The form now moves into the space between text blocks while a lighter gradient and text shadows preserve legibility. Lighthouse still flagged an explicit home link label even when it matched the visible wording. Using the link’s own text and keeping the name accessible on very narrow screens resolved it.

## Reproduction

| Command            | Result                                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------------------------- |
| `npm run check`    | PASS. Runs `npm run lint`, `npm run typecheck` and `npm test`. Fifteen Vitest cases across three files. |
| `npm run format`   | PASS. Prettier check.                                                                                   |
| `npm run build`    | PASS. Seven static outputs. No public project slug generated.                                           |
| `npm run test:e2e` | PASS. 34 passed and two desktop skips for mobile-only checks.                                           |
| `git diff --check` | PASS. Existing Windows line-ending notices.                                                             |

Use `npm run dev` on port 3000 for the owner preview. On this Windows installation `node scripts/render-stills.mjs` replaces the five generated WebPs and `node scripts/capture-journey.mjs` replaces the Phase 04 media using Playwright and its bundled FFmpeg. Add `--stills` to the capture command for screenshots only. The gallery opens directly from disk.

For production measurements run `npm run start -- --port 4173` after building. Run the following separately in a second terminal. The first command traces all six transitions in each direction. The second checks releases and listener counts. The third inspects WebGL handles and listener types after five exits.

```powershell
node scripts/profile-core.mjs
node scripts/audit-lifetime.mjs
node scripts/audit-handles.mjs
```

The profiler also supports `--slice` for the earlier ten-second route and `--software` for the Playwright headless shell. Confirm the renderer in the output. The production comparison above uses the laptop GPU. Repeat Chrome DevTools navigation traces on the same URL with cache bypass, Fast 4G, default CPU and the stated viewports.

## Limits and handoff

- **WARNING** — Fiber initializes deprecated THREE.Clock internally. The exact installed versions and rationale for leaving this warning visible are in the closeout. Playwright also reported its non-blocking terminal color warning.
- **WARNING** — The fixed stills have softer filaments than the live renderer. Direct mobile navigation prioritizes immediate arrival. Use native scrolling to assess the full transitions.
- **DEFERRED** — Physical iOS and Android, Safari, sustained heat and battery behavior, manual assistive-technology review, field performance and driver-level VRAM reclamation remain unverified.
- No VS Code restart or installation is needed. Omar authorized Phase 05 separately after the private Git checkpoint.
