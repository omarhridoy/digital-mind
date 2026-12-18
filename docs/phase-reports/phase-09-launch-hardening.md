# Phase 09 — Launch hardening

18 December 2026 · `phase-09-launch-hardening` · Private candidate for owner review

The Phase 08 implementation, design and experience were approved by Omar and checkpointed locally
at `fd58c4a7ce80cc538c9e375dc35843e6564bb598`. Phase 09 refines the existing seven chapters, Recruiter,
Work, case studies and Mind. Public release stays on hold. Review the outstanding findings in the
[QA register](phase-09-qa-register.md).

## Preview

- [Private Home](http://127.0.0.1:4189/) · [Recruiter](http://127.0.0.1:4189/recruiter) ·
  [Work](http://127.0.0.1:4189/work) · [Mind](http://127.0.0.1:4189/mind) ·
  [List View](http://127.0.0.1:4189/mind?view=list)
- [Production-shaped Home](http://127.0.0.1:4199/) ·
  [Production Mind](http://127.0.0.1:4199/mind) ·
  [Living Core sharing image](http://127.0.0.1:4199/images/living-core-social.jpg)

Offline review files are under `private/phase-09-review/index.html` and `private/phase-09-review.zip`.
The owner questionnaire lives at `private/planning/phase-09-owner-review.md`. The publication
register lives at `private/planning/phase-09-publication-register.md`.
The source and extracted galleries passed offline checks for 149 file links, 132 decoded stills,
six playable and seekable videos, and reflow at 320, 390, 768 and 1440px.

## Implementation

- Home preloads responsive static WebP derivatives of the original Living Core. Curiosity shares
  the same resource. The live scene waits for a poster decode or error, then a paint opportunity.
  Early route prefetch no longer competes with the first view. Native scroll, the seven chapter
  presets and the static art remain available.
- Both header menus use the same native disclosure component, with Escape-to-summary behavior,
  bounded panel height and closing on navigation or focus departure. Chapter anchors have
  keyboard-visible target focus, and the skip link has an explicit tab stop in WebKit. Mind keeps
  focus in the search field and restores a useful detail heading after clearing a selection.
  Next.js can manage route restoration independently of native chapter jumps.
  [Next.js smooth scroll behavior](https://nextjs.org/docs/messages/missing-data-scroll-behavior)
- The Work empty state states its status once and retains the direct Recruiter link. Missing
  routes have a dedicated 404 path, and an unexpected route exception can retry or return Home.
- Route metadata derives canonical and Open Graph URLs from a verified HTTPS origin when present.
  No production origin is assigned. The original Living Core social image is 1200 × 630. HTML,
  response headers and crawler policy maintain the release hold. The sitemap and résumé are
  withheld during the hold. Draft case studies use generic Work metadata in the private preview.
  The favicon and intended internal links resolve. Structured data awaits approved public claims.
- Production restricts resource origins and embedding, disables unused browser permissions and sends
  a referrer policy. The CSP allows App Router inline bootstrap and existing inline styles. Read
  [ADR 0009](../decisions/0009-release-candidate-boundaries.md) for the rendering and release decisions.

App changes are in `src/app` route, metadata, layout and stylesheet files, plus
`src/components/navigation-menu.tsx`, `site-header.tsx` and the Living Core experience/chapter
menu. Supporting changes are in `src/lib/page-metadata.ts`, `next.config.ts`, the four Living Core
image derivatives, the served privacy scanner, the lifecycle harness, and the relevant unit and
browser specs. The package and lockfile remain at their prior versions.

## Performance

Lighthouse 13.6.0, headless Chrome 122, Windows, Ryzen 7 5800H, loopback production builds and
default simulated mobile throttling. Home uses three interleaved measurements of the Phase 08
checkpoint on port 4200 and the final candidate on port 4199. The benchmark index for those runs
ranged from 2257 to 2391. Mind and List use one paired navigation each. Work and Recruiter use
single supplemental candidate runs. TBT is a lab blocking metric. No field INP was available.

| Route          | Performance score before → candidate | LCP before → candidate | CLS before → candidate | TBT before → candidate |
| -------------- | -----------------------------------: | ---------------------: | ---------------------: | ---------------------: |
| Home, median   |                              84 → 79 |          2.69 → 2.91 s |                  0 → 0 |           493 → 681 ms |
| Mind           |                              96 → 93 |          1.21 → 1.21 s |        <0.001 → <0.001 |           232 → 322 ms |
| Mind List View |                            100 → 100 |          1.21 → 1.21 s |        <0.001 → <0.001 |             33 → 65 ms |
| Work           |                               — → 99 |             — → 1.23 s |                  — → 0 |             — → 133 ms |
| Recruiter      |                               — → 99 |             — → 1.22 s |                  — → 0 |              — → 95 ms |

The Phase 08 report recorded 2.69 s LCP and Performance 83 on Home, 95 on Mind and 99 on List View.
In the interleaved repeat, simulated Home LCP regressed by 0.22 s and missed the 2.5 s goal.
Observed, unthrottled trace LCP moved from 348 to 360 ms. Median main-thread script boot-up time
moved from 1836 to 1743 ms. Script transfer moved from 410,892 to 409,207 bytes, initial image
transfer from 43,280 to 43,809 bytes, and font transfer from 71,256 to 72,050 bytes. Cold poster
delivery now uses a static file. Lighthouse observed Home server response at 2–4 ms in the final
candidate and 3–4 ms in the interleaved baseline. Hosting, cache and physical-device behavior
remain verification items.

The supplementary applied-throttling run, using Lighthouse's DevTools method and the Phase 08
checkpoint on port 4200, measured Home LCP of 2.25 s before and 2.27 s after. Those single
observations use a different throttling model. An isolated stylesheet-inlining experiment still
measured 2.88 s simulated LCP, so the candidate keeps cacheable stylesheets.
[Next.js stylesheet inlining](https://nextjs.org/docs/app/api-reference/config/next-config-js/inlineCss)

The performance evidence includes the LCP element and breakdown, transfer size, execution,
first response, CLS and blocking per run. Browser traces group framework bootstrap, hydration
and rendering work. A hydration-only cost remains unmeasured.

### Interactive rendering

Playwright Chromium 160 used the integrated AMD Radeon GPU through ANGLE Direct3D 11. The
Living Core ran the existing 24-second controlled scroll. Mind ran a bounded 4.2-second orbit.
Phone widths and low reported CPU concurrency were emulated on the same GPU.

| Renderer                                 | Phase 08 → Phase 09 FPS | Phase 09 p95 interval | Draws per frame |
| ---------------------------------------- | ----------------------: | --------------------: | --------------: |
| Living Core desktop 1440 × 900           |           59.96 → 59.04 |               17.1 ms |               2 |
| Living Core emulated 390 × 844           |           60.00 → 59.92 |               17.1 ms |               2 |
| Living Core low-tier emulation 360 × 800 |           60.00 → 59.92 |               17.1 ms |               2 |
| Production Mind desktop 1440 × 900       |           59.76 → 60.01 |               17.1 ms |               4 |
| Private Mind emulated 390 and 360 px     |           60.00 → 60.00 |               17.0 ms |               4 |

The desktop Living Core first draw moved from 963 to 1323 ms while the poster served first.
Living Core geometry uploaded zero bytes during the scroll. Mind recorded zero idle draws,
zero geometry uploads during orbit, 0.10 ms p95 screen-space picking and release of the old
context on each of three route exits. The static production path created zero canvases.

## Verification

Exact commands and preview setup are in [Testing](../testing.md#phase-09-release-candidate).
Full result JSON and rendered evidence are in the private package.

| Check                                                                                                  | Result                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                                                                                        | ESLint and TypeScript passed. 64 Vitest cases passed.                                                                                                                                                                                                                                                                                                                                   |
| `npm run format`, `npm run build`, `git diff --check`                                                  | Passed. Build included all four private review variables for the isolation check.                                                                                                                                                                                                                                                                                                       |
| `npm run test:e2e`                                                                                     | 69 production cases passed and 15 expected skips. Twelve require the private preview and three are mobile-only on the other project.                                                                                                                                                                                                                                                    |
| `npm run test:e2e -- tests/e2e/mind.spec.ts tests/e2e/projects.spec.ts` with `DIGITAL_MIND_E2E_MIND=1` | 26 passed. Four production-only checks skipped.                                                                                                                                                                                                                                                                                                                                         |
| `npm run test:e2e -- tests/e2e/living-core.spec.ts -g 'context loss'`                                  | Two passed after adding verification of live renderer recovery on navigation back.                                                                                                                                                                                                                                                                                                      |
| `node scripts/scan-story-build.mjs --mind --origin=http://127.0.0.1:4199`                              | Zero matches against 175 markers across 328 clean-build artifacts and 70 live responses. A warm-cache pass covered 370 artifacts.                                                                                                                                                                                                                                                       |
| `npm audit`, isolated `npm ci`                                                                         | No reported vulnerabilities. Locked install succeeded with existing ESLint peer warnings. The local workflow checks used Windows. The repository has no remote, so Ubuntu CI has no remote result.                                                                                                                                                                                      |
| Accessibility and reflow                                                                               | Chromium rendered 66 private route/state combinations at 320, 360, 390, 768, 1024 and 1440px and 33 production combinations at three widths. No overflow, page errors or axe violations in the tested states. Contrast entries where layers or gradients prevent automated determination still require human checking. Audited Lighthouse pages scored 100 for automated accessibility. |
| Asset and content integrity                                                                            | Ten public visual assets checked for EXIF, XMP and IPTC, with none present. Five earlier procedural stills contain ICC color profiles. The production registry audit and tracked credential-pattern scan found no matching keys.                                                                                                                                                        |

Keyboard coverage includes skip, chapter menu Escape, mobile menu Escape, Mind search, result and
selection focus, back/forward, list equivalence and story bypass. Browser tests exercise failed
poster and optional images, blocked WebGL, actual WebGL loss, new context on re-entry, no JavaScript,
motion preference, print, internal links and invalid or withheld paths. The browser matrices
describe the tested viewports and versions. Physical iOS Safari and Android Chrome, a human
screen-reader pass, and a timed human recruiter session remain open.

| Browser on Windows                | Rendered route and state checks | Interaction checks                                                                                    |
| --------------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Playwright Chromium 160.0.8195.19 | 66 rich and 33 production       | Full production and private Chromium browser suites. Desktop, touch emulation and fallback.           |
| Microsoft Edge 159.0.4402.55      | 33 rich                         | Keyboard skip, menu Escape, Mind search and selection, history, landscape resize and case navigation. |
| Playwright Firefox 162.0          | 33 rich                         | Same interaction matrix.                                                                              |
| Playwright WebKit 27.2            | 33 rich                         | Same interaction matrix. Explicit skip-link tab stop verified at 390, 768 and 1440px.                 |

All matrices use desktop hardware. The 390 and 768 px runs emulate touch. The seven principal
routes also passed 200% CSS-zoom reflow checks at an 800px viewport and separate 320px runs with
JavaScript disabled. Physical browser zoom and assistive-technology output require owner review.
Sample token contrast ratios are 18.01:1 for primary text on the base background, 8.66:1 for
secondary text on the surface, and 14.42:1 for the focus colour against the base background.
Image and translucent backgrounds need the visual and human checks in the owner questionnaire.

### Renderer lifetime

The 1440 × 900 Chromium audit exercised 240 Home–Work–Home cycles, 240 motion toggles and 240
reduced-motion navigation cycles. Live runs created and released 241 contexts each. Reduced
motion created zero contexts. Final Work state recorded zero draws across all three runs.
Backing storage stabilised after warm-up at about 3 MiB in live runs and 0.5 MiB in the static
control. Retained DOM and listener counts stayed level after initial route warm-up.

Forced-GC JS heap grew from 5.3 to 9.1 MiB during navigation, from 5.0 to 7.5 MiB during toggles,
and from 2.6 to 4.7 MiB in the static control. Context counts and buffer backing show no retained
renderer in the measured route-exit states. The rising JS heap remains an observation for longer
sessions. The probe measures browser heap and allocations and does not read driver VRAM.
The separate handle probe found zero valid handles after each of five lost contexts. Scene
pointer and visibility listeners detached. The generic `pageshow` count moved from one to two
after navigation warm-up.

## Release recommendation

Review the candidate and its remaining performance and device gates locally. Resolve or explicitly
accept the simulated homepage LCP gap before moving to Phase 10. Confirm publication permissions
for the story, career, graph, case descriptions, social assets and external destinations before
changing the release hold. Phase 09 is awaiting Omar’s decision.
