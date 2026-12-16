# Phase 03 technical closeout

17 December 2026 · **PASS** · Approved visual direction retained

Omar accepted the Living Core, composition, palette, fallback and Curiosity transition. The investigation found no reproducible material scene leak. Proceed with the approved Phase 04 scope using the existing renderer. No dependency or production workaround was required.

## Method

The production build on Windows used the installed Playwright Chromium channel at 1440 × 900. Run `npm run start -- --port 4173` and then `node scripts/audit-lifetime.mjs`. Each run used a fresh page. The audit exercised 240 Home → Work → Home iterations, 240 pauses and resumes on Home and 240 navigation iterations under system reduced motion. It took a forced-GC CDP heap reading every 40 iterations. In-page clicks and weak references limited retained test handles. The last exit to Work closed the remaining context.

| Case                  | JS heap KiB at 0 / 40 / 80 / 120 / 160 / 200 / 240 | Backing KiB at 40–240 | DOM nodes / listeners at 40–240 | Contexts created / lost |
| --------------------- | -------------------------------------------------- | --------------------- | ------------------------------- | ----------------------- |
| Routes                | 5257 / 7500 / 7827 / 8057 / 8277 / 8446 / 8404     | 2965                  | 188 / 348                       | 241 / 241               |
| Pause and play        | 5257 / 7078 / 7312 / 7491 / 7598 / 7786 / 7806     | 2974                  | 187 / 345                       | 241 / 241               |
| Reduced route control | 2902 / 3945 / 4126 / 4268 / 4372 / 4432 / 4466     | 489                   | 178 / 326                       | 0 / 0                   |

**Interpretation.** The original 80-cycle increase reproduces during warm-up. In the last 40 cycles the changes were −42, +20 and +34 KiB respectively. Growth tapered and the retained DOM, backing storage, listener and live-context counts settled. A static control also grew. The sample supports stabilization within the observed window. It cannot establish the exact attribution of all JS growth, exclude a smaller long-run leak or measure driver memory.

## Disposal and clock

- On final exit all cases had zero new WebGL draws and zero page animation callbacks over eight browser frames. Offscreen suspension and restart are also covered by the browser suite.
- Each animated run observed 964 buffers, 482 vertex arrays, 482 programs, 964 shaders, 964 textures and 723 framebuffers allocated across 241 contexts. Explicit deletion was observed for shaders and vertex arrays. Fiber disposes the renderer and forces context loss. Other GPU handles are invalidated with the context. A separate five-exit probe held the 19 handles per mount only through the loss event. All five contexts reported lost and each had zero valid handles using the WebGL object predicates.
- CDP listener inspection on Work after warm-up showed no remaining window scroll or pointermove listener from the scene, or document pointerleave or visibilitychange listener. One additional pageshow listener over cold startup remained after loading the route. Total listener counts stayed flat after warm-up. The component disconnects both observers and unregisters media, context and input handlers. Fiber unsubscribes useFrame on unmount.
- **WARNING** — Fiber 9.8.2 initializes its store with `new THREE.Clock()`. Three.js 0.187.0 marks Clock deprecated since r183. The app consumes Fiber's frame delta. Adding a second timer would leave the original warning. Keep the pinned versions, leave warnings visible and recheck on a future compatible Fiber update. Context7 supplied versioned Fiber docs and current Three and Playwright docs. The exact installed source confirmed the clock, root teardown, animation and renderer disposal paths.
- The measurements describe this local Chromium run. Physical phone thermals, driver reclamation latency and longer production workloads remain unmeasured.
