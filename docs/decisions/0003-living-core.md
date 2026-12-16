# ADR 0003 — Living Core renderer and motion

17 December 2026 · Approved by Omar · [Technical closeout](../phase-reports/phase-03-closeout.md)

## Context

Omar approved Phase 02 and authorized one transition from the homepage to Curiosity.
The experience must keep the HTML and publication boundary intact even if no canvas can run.

## Decisions

- Keep the two sections and all links in the server page. The scene is decorative. The client
  boundary reads motion preferences, observes visibility and lazily imports one renderer only
  when the homepage is in view. Other routes never mount it.
- Use the approved React Three Fiber 9.8.2 and Three.js 0.187.0 with matching development
  declarations from `@types/three` 0.187.0 for strict TypeScript. The fixed versions share one
  Three.js installation. Drei and additional scroll, animation and postprocessing packages
  were unnecessary for these two presets.
- One native scroll listener derives a clamped smoothstep from the distance between the hero
  and Curiosity. The camera depth, tilt, pulse strength and narrow layout position share
  that value. Anchors and history use the browser's normal navigation. Mouse input only
  offsets the sculpture's orientation on wide, fine-pointer devices.
- Seeded cubic paths meet at sixteen asymmetric knots. Branches, local cross-links and
  scattered points give the structure depth. Two GLSL materials share displacement and
  use additive highlights. Batched line segments and points avoid a separate draw per node.
  Per-frame values stay in refs, shader uniforms and the Three.js camera.
- The full view uses 22,400 points at up to 1.5 DPR. Narrow or coarse-pointer views start
  at 7,800 and 1.25 DPR. Four or fewer reported logical processors select 3,600 and 1 DPR.
  These are initial guesses. After 20 warm-up frames, two consecutive windows of at least
  1.8 seconds averaging over 36 ms per frame step down one tier. Repeated failure at low
  quality switches to static artwork. An explicit retry is available via Play motion.
- Stop the render loop offscreen and in hidden tabs. Unmount on route exit, static mode or
  failure. Let Fiber dispose declarative geometries, materials and the renderer. The boundary
  removes observers and listeners. Handle loading, creation, shader errors, draw errors and
  context loss with the local artwork. Reveal the live view after the first successful draw.
- Store only the explicit motion choice locally. When storage is unavailable, keep the choice
  for the current view. System reduced motion takes precedence. Static mode shows the original
  artwork and a separate crop in normal document flow.

## Consequences

The approved image adds a small initial transfer but covers loading, unavailable JavaScript,
unsupported graphics and static mode. The renderer adds a deferred script transfer only on
the animated path. No tracking or remote assets are required. The separate mind view remains
an HTML list. [ADR 0004](0004-cinematic-chapters.md) extends this arrangement to seven chapters.

The [Phase 03 report](../phase-reports/phase-03-living-core.md) records version checks,
resource measurements, the upstream clock warning and remaining device work.
