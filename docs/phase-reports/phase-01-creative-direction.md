# Phase 01 — Creative Direction and Design System

17 December 2026 · Approved by Omar

Omar approved the refined creative direction and authorized Phase 02, the HTML website and content foundation.

## Goal and scope

Complete one focused creative refinement round while preserving the Living Core homepage and Neural Universe mind-view pairing, dark cinematic palette, ice-blue and amber language, and separate recruiter experience. The work remains a static review artifact. No portfolio app route, final 3D experience, dependency, or Phase 02 implementation was introduced.

## Revised artifacts

- [Open the revised static concept board](../design/phase-01/index.html). Its comparison section includes before/after hero, work-card and mind-view studies.
- [Before/after board screenshot at 1440 × 900](assets/phase-01-refined-comparison-desktop-1440x900.png)
- Hero: [desktop 1440 × 900](assets/phase-01-refined-hero-desktop-1440x900.png), [mobile 390 × 844](assets/phase-01-refined-hero-mobile-390x844.png), [mobile 360 × 800](assets/phase-01-refined-hero-mobile-360x800.png)
- Project purposes: [desktop showcase](assets/phase-01-refined-work-showcase.png)
- Neural Universe: [desktop clusters and detail panel](assets/phase-01-refined-neural-universe-desktop.png), [mobile chapter-list alternative at 390 × 844](assets/phase-01-refined-neural-universe-mobile-390x844.png)
- [Three static keyframes and seven storyboard beats](assets/phase-01-refined-keyframes-desktop.png)
- [Type specimen comparison](assets/phase-01-refined-type-comparison-desktop.png)
- Original stills: [Consciousness](../design/phase-01/assets/keyframes/consciousness.png), [Interruption](../design/phase-01/assets/keyframes/interruption.png), [Becoming](../design/phase-01/assets/keyframes/becoming.png)

Earlier screenshots remain available for comparison: [original desktop hero](assets/phase-01-hero-desktop-1440x900.png), [original mobile hero at 390 px](assets/phase-01-hero-mobile-390x844.png), [original mobile hero at 360 px](assets/phase-01-hero-mobile-360x800.png), [original project cards](assets/phase-01-work-showcase.png), and [original mind map](assets/phase-01-mind-panel.png).

## Refinement results

### Desktop and mobile hero

The desktop hero now identifies Omar by name and uses the requested headline: **“I build with curiosity. I rebuild with purpose.”** Curiosity is ice blue and purpose is amber. The recruiter link stays in the primary desktop navigation; no survivor disclosure or unapproved personal detail was added to the hero.

At both mobile widths, the copy and two actions sit above the Living Core artwork. Playwright measured the primary CTA ending at y=361 and the artwork spanning y=375–611 at a 390 × 844 browser viewport. At 360 × 800, the CTA ended at y=354 and the artwork spanned y=367–584. The image and primary action fit in the initial viewport at both sizes.

The browser window includes a classic 17 px vertical scrollbar, so the CSS layout widths measured 373 px at a 390 px window and 343 px at a 360 px window. There was no horizontal overflow.

### Typography and licensing

The board compares the current Windows fallback, Segoe UI, with Space Grotesk, Manrope and Inter using the same headline. The installed Windows font inventory and registry contained Segoe UI and Segoe UI Variable; they did not contain Aptos, Space Grotesk, Manrope or Inter. All three candidate font files loaded successfully from local review-board assets in Playwright.

Each candidate is SIL Open Font License 1.1; the complete license text ships beside the local font file. References: [Space Grotesk OFL](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/OFL.txt), [Manrope OFL](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt), and [Inter OFL](https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt). Omar approved Space Grotesk for display and Inter for body/interface text, subject to Phase 02 readability and performance review. The font files in this report are still review assets; Phase 02 will use local licensed files only if those checks are acceptable.

### Neural Universe and mobile interaction

The desktop concept groups the mind-story chapters into three labeled regions: Curiosity & Craft, Interruption & Return, and Creations & Becoming. The six visible node labels are Curiosity, Architect, Interruption, Reconnection, Creations and Becoming. Fine blue links provide context; amber marks the return path.

At mobile widths the dense SVG is hidden and six large, labeled chapter buttons become the navigation alternative. Playwright clicked **Creations** at 390 px, confirmed the detail title and description changed, and observed the selected button's `aria-pressed="true"` state. A keyboard Enter on **Becoming** changed the selected detail and pressed state as well.

### Purpose-led project showcase

- **Alongside:** a synthetic care-circle illustration connects a person, Today/My Care information and chosen supporters. Copy describes a calm care companion; the card labels synthetic data and the medical-advice boundary.
- **Rupo:** a personal-record ring and timeline communicate prescribed-plan, symptom/check-in and care-team record keeping. The card says record and display only; it does not suggest diagnosis or dosing advice.
- **Territory:** a fictional neighborhood cell map and activity path communicate local groups and activity. It explicitly says no real routes and puts mobility participation first.

These are concepts based on PROJECT.md, not product screenshots or verified shipped behavior. No metrics, achievements, clinical claims or implementation claims were added. Project status and personal contributions still need owner verification before publication.

### Cinematic keyframes and Blender MCP

The board includes original static studies for Consciousness, Interruption and Becoming. Interruption shows a quiet, dispersed network with an open dark center; Becoming shows a more coherent, asymmetric blue network with amber paths reconnecting it.

Blender MCP was checked and its image-generation action was attempted. It returned that Images is disabled and requires a fal.ai key or Premium enablement. Blender image generation is therefore **DEFERRED**. The three static PNGs were created with the built-in image generator as a documented fallback. The live Blender scene was left untouched. The static story diagrams remain directional only; there is no animation, scene, camera choreography or full 3D implementation.

## Verification

| Check                              | Result            | Evidence                                                                                                                                                                                                                                                                        |
| ---------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop hero at 1440 × 900         | PASS              | Name, requested headline, both CTAs and Living Core visible; screenshot captured.                                                                                                                                                                                               |
| Mobile hero at 390 × 844           | PASS              | CTA and full artwork appear in the initial viewport; no horizontal overflow.                                                                                                                                                                                                    |
| Mobile hero at 360 × 800           | PASS              | CTA and full artwork appear in the initial viewport; no horizontal overflow.                                                                                                                                                                                                    |
| Hero text contrast over artwork    | PASS              | Canvas sampling composited the local hero image with its CSS object fit, mask, opacity and dark veil, then sampled text bounds at 2 px steps. Lowest sampled ratio was 4.75:1 for the large amber “purpose” word; white text 18.01:1, ice accent 12.51:1 and muted copy 9.48:1. |
| Primary CTA contrast               | PASS              | Dark CTA text on ice-blue background measured 12.17:1.                                                                                                                                                                                                                          |
| Neural Universe mobile alternative | PASS              | Selecting Creations changed the detail content and selected-state semantics at 390 px.                                                                                                                                                                                          |
| Fonts and local assets             | PASS              | Space Grotesk, Manrope, Inter and all visible PNG assets loaded; final static network entries returned 200. No external font request occurred.                                                                                                                                  |
| Links and browser console          | PASS              | No broken in-page anchors or images. Final fresh Playwright context reported 0 console errors and 0 warnings.                                                                                                                                                                   |
| Whitespace check                   | PASS with notices | `git diff --check` reported no whitespace errors. Git emitted LF-to-CRLF working-copy notices for `.gitignore`, `PROGRESS.md` and `README.md`; the existing Phase 00 working files were preserved.                                                                              |
| Responsive and visual review       | PASS              | Desktop and mobile screenshots reviewed at the requested sizes; no horizontal overflow was measured.                                                                                                                                                                            |
| App quality scripts                | DEFERRED          | No application source or dependency changed. `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run check` and E2E checks were not rerun; Phase 00 results remain recorded in their reports.                                                                |
| Blender-generated stills           | DEFERRED          | Blender MCP image generation could not run because its Images option is off and no fal.ai key/Premium enablement is available. Built-in ImageGen fallback produced the review stills.                                                                                           |
| Phase 02 / full 3D experience      | DEFERRED          | Not started, per the approval boundary.                                                                                                                                                                                                                                         |
| Failures                           | None outstanding  | The first preview briefly requested the three comparison screenshots before their files existed; after capture, a fresh final preview loaded all references without errors.                                                                                                     |

Preview was served locally from the repository at `http://127.0.0.1:4176/docs/design/phase-01/` and checked with Playwright MCP. The screenshots and reports are review evidence for this static concept board, not a production implementation. No tests were added.

## Files and boundaries

- Updated `docs/design/phase-01/index.html` and review-only assets under `docs/design/phase-01/assets/` (three PNG keyframes, three local font files and their three OFL license texts).
- Added refined Playwright screenshots under `docs/phase-reports/assets/`; prior screenshots were retained.
- Updated `PROGRESS.md` to record the completed refinement and pending final design approval.
- This refinement did not change app routes, application code, package files, dependencies, the Blender scene, project data, or existing Phase 00 working files. Those Phase 00 changes remain uncommitted and preserved. No commit, push, merge or deployment was performed.

## Owner decision and locked direction

On 17 December 2026, Omar approved Phase 01 and the focused refinement. The locked decisions are: Living Core homepage and Neural Universe mind-view pairing; dark blue-and-amber identity; the headline “I build with curiosity. I rebuild with purpose.”; Space Grotesk display headings and Inter body/interface text subject to implementation readability/performance checks; the revised responsive hero; three Neural Universe clusters and mobile chapter-list fallback; purpose-led project showcase concepts; separate recruiter experience; seven cinematic chapters; and the Consciousness, Interruption and Becoming static keyframe studies.

The role line “Software Engineer · Product Builder” is approved for the local preview only. Public role wording and all project implementation claims, employment history, contact/resume details and personal story remain unapproved. Supporting hero copy must be consolidated during implementation.

The Interruption keyframe's low visibility is accepted as a non-blocking refinement for the cinematic implementation phase (Phase 04). Blender MCP still-image generation remains deferred because its Images action was unavailable; the approved review stills came from the documented fallback. No live Blender scene was modified.

## Phase 01 checkpoint

The owner approval is recorded in [decision 0002](../decisions/0002-phase-01-design-system.md), [DESIGN.md](../../DESIGN.md), [PROJECT.md](../../PROJECT.md) and [PROGRESS.md](../../PROGRESS.md). No commit was made. Phase 02 is authorized and in progress on `phase-02-html-content`; Phase 03 remains gated on a later owner decision.
