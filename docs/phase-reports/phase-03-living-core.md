# Phase 03 — Living Core vertical slice

17 December 2026 · `phase-03-living-core` · **Visual direction approved by Omar. [Technical closeout passed](phase-03-closeout.md).**

[Open the review page](phase-03-review.html) · [Try the local homepage](http://localhost:3000/) · [Jump to Curiosity](http://localhost:3000/#curiosity)

## Original review recommendation

Omar subsequently approved this direction and authorized Phase 04 after the technical closeout.

**Recommendation — retain this design and rendering approach.** The laptop GPU met the 60 fps desktop target in the measured run. Before increasing mobile density, check sustained performance on a physical phone. The software desktop result is a reason to keep the lower tiers and static option.

Omar approved the Phase 02 HTML foundation and authorized this single transition. The review covered the shape and brightness of the core, the amount of pointer movement, the camera approach and the two static compositions. The original measurements below refer to that two-state build. No commit, push or deployment was made.

## Visual evidence

| Local preview | Recording                                 | Animated hero                               | Curiosity                                            | Static hero                                    | Static Curiosity                                          |
| ------------- | ----------------------------------------- | ------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| 1440 × 900    | [Desktop](assets/phase-03-desktop.webm)   | [Hero](assets/phase-03-desktop-home.png)    | [Close-up](assets/phase-03-desktop-curiosity.png)    | [Still](assets/phase-03-desktop-static.png)    | [Detail](assets/phase-03-desktop-static-curiosity.png)    |
| 390 × 844     | [Mobile](assets/phase-03-mobile-390.webm) | [Hero](assets/phase-03-mobile-390-home.png) | [Close-up](assets/phase-03-mobile-390-curiosity.png) | [Still](assets/phase-03-mobile-390-static.png) | [Detail](assets/phase-03-mobile-390-static-curiosity.png) |
| 360 × 800     | —                                         | [Hero](assets/phase-03-mobile-360-home.png) | —                                                    | [Still](assets/phase-03-mobile-360-static.png) | —                                                         |

Playwright recorded the running development preview with scripted desktop pointer input and page scrolling. Mobile recordings use touch emulation. Both silent WebM clips played through in Chromium at 25 fps, 225 frames over nine seconds each. They omit browser startup. A green line appeared when playing the original VP9 stream on this laptop. Re-encoding in VP9 4:4:4 with Playwright's bundled FFmpeg resolved it. The screenshots use the longest approved local hero copy. The stills use the system reduced motion setting.

## Implementation

- The original sculpture uses sixteen asymmetric knots, curved bundles, branching tips, dust, sparse cross-links and animated blue and amber signals. The camera moves toward the upper blue knot as the chapter changes. The motion and geometry run in WebGL. Blender and external generation services were unnecessary.
- `src/components/living-core/` holds the seeded geometry, shader code, quality rules, client boundary and renderer. `src/app/page.tsx` and `journey.css` keep both chapters in semantic HTML. The desktop headline occupies two lines. The bright mobile node rises above the incoming text. This resolves an overlap observed midway through the first mobile preview.
- Native scroll, anchors and browser history control the one reversible transition. Mouse parallax is limited to wide fine-pointer layouts. The stage stops offscreen or in a hidden tab. Pause motion stores the choice on the device when available. The approved WebP and its detail crop remain available with no JavaScript, unavailable WebGL, an error, context loss or reduced motion.
- The Curiosity sentence comes from the existing approved Mind dataset. No new personal account was written. The existing Work, project, recruiter and HTML Mind routes remain in place. No further chapters or interactive graph were added.
- [ADR 0003](../decisions/0003-living-core.md) records the technical decisions. Context7 served versioned Fiber 9.8.2 documentation. It supplied current docs for Three.js 0.187.0 and Playwright 1.66.0 because those exact versions were unindexed. Installed renderer, WebGL statistics and Fiber lifecycle source were checked locally. Registry checks confirmed the React and Three peer ranges. `npm list` showed one shared Three.js installation. Matching `@types/three` declarations support strict TypeScript. No extra renderer, effects or animation package was added.

## Rendering and memory

The production measurements used Chromium 160.0.8195.19 on Windows. Full Chromium reported **AMD Radeon Graphics through ANGLE D3D11**. The headless shell reported **SwiftShader**. All phone sizes ran on the same laptop. Mobile emulation used touch and DPR 3, with the canvas capped by the application. The low-tier probe also simulated four logical processors. No CPU slowdown or external network was used in these frame samples.

Each sample started after 25 point draws and covered a ten-second scroll to Curiosity and back. The probe measured successive WebGL point draw submissions and counted both WebGL draw calls. Frame intervals include browser scheduling. They do not measure GPU execution time or physical display presentation. Heap values are Chromium DevTools Protocol readings before and after each pass, without forced garbage collection.

| Renderer and viewport          | Tier   | First point draw | Frames / calls | fps   | Median / p95 interval | JS heap KiB   |
| ------------------------------ | ------ | ---------------- | -------------- | ----- | --------------------- | ------------- |
| Radeon 1440 × 900              | High   | 1,058 ms         | 601 / 1,202    | 60    | 16.7 / 17.2 ms        | 8,117 → 8,861 |
| Radeon 390 × 844 emulated      | Medium | 565 ms           | 601 / 1,202    | 60    | 16.7 / 17.3 ms        | 7,927 → 7,886 |
| Radeon 360 × 800 emulated      | Low    | 579 ms           | 601 / 1,202    | 60    | 16.7 / 17.3 ms        | 7,516 → 9,000 |
| SwiftShader 1440 × 900         | High   | 895 ms           | 407 / 814      | 40.55 | 24.7 / 27.7 ms        | 7,093 → 8,485 |
| SwiftShader 390 × 844 emulated | Medium | 559 ms           | 601 / 1,202    | 60    | 16.6 / 17.8 ms        | 7,525 → 8,629 |
| SwiftShader 360 × 800 emulated | Low    | 522 ms           | 601 / 1,202    | 60    | 16.7 / 17.7 ms        | 7,464 → 7,806 |

All six runs used two draws per frame and retained the starting tier. No measured draw interval exceeded 50 ms. The software desktop run logged four main-thread long tasks of 53–90 ms across startup and sampling. The other runs logged none. Automatic step-down was tested with deterministic slow-frame inputs. These device runs did not trigger it.

| Preset | Points | Line segments | DPR cap | Sampled drawing buffer | Vertex uploads |
| ------ | ------ | ------------- | ------- | ---------------------- | -------------- |
| High   | 22,400 | 17,214        | 1.5     | 921 × 819              | 1,591,184 B    |
| Medium | 7,800  | 6,258         | 1.25    | 487 × 546              | 568,848 B      |
| Low    | 3,600  | 2,453         | 1       | 360 × 393              | 238,168 B      |

Trimming unused line capacity reduced high-tier uploads from 2,591,232 to 1,591,184 bytes. These are uploaded buffer bytes. Total driver memory, framebuffer copies and physical VRAM residency are unknown. Initial working budgets for this slice are two draws, 1.6 MB of uploaded attributes at high quality, 0.6 MB at medium and 0.25 MB at low. Aim to keep encoded homepage JS under 400 kB animated and 150 kB reduced, with the original fallback under 170 kB.

**Route lifecycle.** A separate run cycled from Home to Work and back 80 times using in-page links and forced garbage collection before samples. Chromium observed 81 contexts created, 80 loss events and one live canvas. At returns 20, 40, 60 and 80 it reported 188 DOM nodes, 374 listeners and 2,976 KiB of backing storage each time. Heap rose from 8,661 to 9,232 KiB over that span. This warrants longer observation before adding more scenes. An initial run using Playwright locator handles showed rising DOM counts even with static rendering, so the repeatable probe uses in-page clicks to avoid retaining element references.

## Loading, access and safeguards

- **PASS** — Chrome DevTools production traces with cache bypass, Fast 4G selected and 1× CPU recorded LCP 122 ms on desktop and 142 ms at 390 × 844 with mobile emulation. CLS was 0.00 in both. These are localhost lab observations. LCP describes visible page loading. The separate first-draw measurements above show when the scene began rendering. No field INP or mobile hardware claim is made.
- **PASS** — DevTools listed 24 desktop requests and 22 mobile requests. The page resource entries had no non-200 responses. Optimized WebP transfers were 52,392 and 61,508 bytes. Encoded JavaScript measured 394,470 bytes animated and 147,389 bytes reduced. The 247,081-byte difference includes deferred renderer code. The reduced path mounted zero canvases.
- **PASS** — The keyboard menu, skip link, motion preference, history, direct entry, resize, reverse scrolling, offscreen clock pause and repeated navigation passed browser checks. Real context loss was exercised with `WEBGL_lose_context`. Missing WebGL was simulated separately by rejecting WebGL context requests. Links and artwork also worked with JavaScript disabled. Browser tests read the shader uniform at home, halfway and at Curiosity. A separate mouse sweep changed the model-view rotation in both directions.
- **PASS** — The longest development headline fit on two lines without horizontal overflow at 320, 360, 390, 720, 768 and 1440 CSS pixels. The CTA bottom and canvas bottom were 349 and 752 px at 360 × 800, and 359 and 796 px at 390 × 844. Short 320 × 640 and 720 × 600 views need some scrolling to see the entire scene. A Playwright check sampled background pixels behind text ranges with text temporarily hidden. Sampled minima for the highlighted words were 4.96:1 amber and 11.38:1 ice. The role line stayed above 9:1. The measurements cover sampled frames only.
- **PASS** — Mobile Lighthouse reported Accessibility 100 and Best Practices 100. The production scan of `.next/server`, `.next/static` and the prerender manifest found no role string or concept summaries. One server source map contains the variable name `localPreviewRole` without its draft value. Credential and sensitive-content pattern scans of implementation, scripts, tests and public assets found no matches.
- **Expected FAIL** — Lighthouse crawlability failed because the private preview intentionally retains `noindex, nofollow`. SEO was 63. The other 48 audits passed.
- **WARNING** — DevTools reported no console errors. Fiber 9.8.2 internally creates a deprecated `THREE.Clock`. Three.js logs the warning at initialization. Keep the approved versions pending a compatible upstream change. npm also repeated existing ESLint peer warnings. Playwright logged a non-blocking terminal colour warning.
- **DEFERRED** — Physical iOS and Android testing, heat and battery behaviour, manual screen-reader assessment, field metrics and extended memory testing remain open. The zoomed fallback detail is softer than live rendering. The local review page and clips were verified in Chromium.

## Commands and reproduction

The approved installs were `npm install --save-exact @react-three/fiber@9.8.2 three@0.187.0 --no-fund --no-audit` and `npm install --save-dev --save-exact @types/three@0.187.0 --no-fund --no-audit`. The single npm lockfile was updated. Installed versions were checked with `npm list three @react-three/fiber @types/three`.

| Command            | Result                                                                                                                  |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `npm run check`    | PASS. Runs `npm run lint`, `npm run typecheck` and `npm test`. Thirteen Vitest cases passed across three files.         |
| `npm run format`   | PASS. Prettier check.                                                                                                   |
| `npm run build`    | PASS. Static HTML routes generated, no public project slugs.                                                            |
| `npm run test:e2e` | PASS. 27 passed, one desktop skip for the mobile-only menu. Routine screenshots go under ignored `test-results/routes`. |
| `git diff --check` | PASS. Git reported Windows line-ending notices.                                                                         |

Use `npm run start -- --port 4173` after the production build. In a second terminal run these commands separately with other rendering workloads idle.

```powershell
node scripts/profile-core.mjs --slice
node scripts/profile-core.mjs --slice --software
node scripts/profile-core.mjs --routes
```

The software option selects Playwright's headless shell. Verify the reported renderer on each machine. For Chrome DevTools, navigate to the production homepage, emulate 1440 × 900 at DPR 1 and 390 × 844 at DPR 3 with touch, then record a navigation trace for each using the conditions above.

The Phase 04 profiler retains the original route length and sample duration via `--slice`. Running this option on the current worktree measures the updated renderer. Keep the approved two-state captures as historical evidence. The original Windows run used `npm run dev` on port 3000 with `node scripts/capture-core.mjs` and bundled FFmpeg 1013. This command replaces Phase 03 media. Use [the Phase 04 instructions](phase-04-chapters.md) for the seven-state journey. No VS Code restart is required.
