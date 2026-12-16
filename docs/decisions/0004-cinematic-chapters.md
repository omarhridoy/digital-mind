# ADR 0004 — One continuous chapter system

17 December 2026 · Approved by Omar. Retain the procedural renderer.

## Context

Omar approved the Phase 03 visuals and requested seven states after the [resource closeout](../phase-reports/phase-03-closeout.md). This extends [ADR 0003](0003-living-core.md). The original master outline includes two additional editorial stops. The owner-approved seven-state sequence governs this implementation. Dedicated professional, personal, project, contact and graph content remains subject to its own gates.

## Navigation and composition

One sticky decorative renderer sits beside seven server-rendered sections in `src/app/page.tsx`. A native details menu links to section IDs. The home page also accepts the lowercase chapter names as fragments. Work and recruiter paths remain directly accessible. The final contact fragment only selects Becoming. No contact or career claims were added.

`experience.tsx` samples native scroll against measured section tops minus the sticky header and optional preview notice. ResizeObserver and pageshow refresh those measurements. Between adjacent offsets, the controller clamps the local fraction t and uses t²(3 − 2t). The integer part selects the pair. The nearest state identifies the current chapter in the menu. History, direct links, keyboard and touch use the same offsets. Mobile hash jumps are immediate to avoid a competing focus scroll. Nothing cancels a wheel, swipe or key event.

The camera, motion rate, palette and displacement share that progress. The clock and pointer add small independent variations, so revisiting a position restores its composition while particles keep moving. Mobile uses the original upward approach during the first interval. At later stops the sculpture sits above the text. Between them it dips into the gap below departing text to keep connections visible. Static alternatives live in normal section flow.

## Presets and forms

`chapters.ts` stores the order, labels, anchors, camera depth, offsets, roll, signal and speed. `forms.ts` stores three sets of sixteen spatial targets. The GLSL vertex program in `shaders.ts` interpolates neighboring forms. The order is significant and covered by unit and browser tests.

| Chapter       | Fragment      | Depth | Signal | Speed | Transition into this pose                                               |
| ------------- | ------------- | ----: | -----: | ----: | ----------------------------------------------------------------------- |
| Consciousness | `#home`       |  4.35 |    .18 |     1 | Seeded organic blue bundles, fine amber accents                         |
| Curiosity     | `#curiosity`  |  2.04 |      1 |     1 | Approach an offset junction and intensify travelling pulses             |
| Architect     | `#experience` |  4.28 |    .50 |   .42 | Route cables in steps across staggered terraces                         |
| Interruption  | `#story`      |  4.75 |    .02 |   .08 | Open gaps at cable centers, disperse tips and hold blue islands in view |
| Reconnection  | `#purpose`    |  3.82 |    .72 |   .63 | Bend organic paths back together with a staggered amber wave            |
| Creations     | `#work`       |  4.52 |    .62 |   .60 | Fold around a common origin into three branches                         |
| Becoming      | `#contact`    |  4.93 |    .32 |   .74 | Interleave two asymmetric lobes around a warmer central junction        |

The upper amber, middle cyan and lower blue-violet branches correspond to Alongside, Rupo and Territory in preview order. Their separate positions and labeled HTML links provide cues beyond color. The shapes carry no project metadata. Links use the existing content gate. Production currently shows only abstract branches.

## Resource contract

Two draws share a deformation function. Each vertex carries XYZ, three light floats and four unsigned bytes for two knot indices, cable coordinate and path ID. Path 0 denotes the knot family, 255 denotes field dust. The quantized coordinate doubles as cyclic pulse phase, preserving the previous 28 bytes per vertex. The controller changes uniforms and camera values without rebuilding buffers at chapter boundaries. New geometry is only required at mount or quality change. The initial tiers, adaptive thresholds, pause preference, offscreen suspension and context-loss behavior from ADR 0003 remain in effect.

The first two static poses reuse the approved poster. Five additional WebPs come directly from the renderer via `scripts/render-stills.mjs`. Regenerate them when changing the forms and check the mobile result. The stills are decorative and unsupported graphics leave every heading and link in HTML. No extra packages, external data or runtime services are required.
