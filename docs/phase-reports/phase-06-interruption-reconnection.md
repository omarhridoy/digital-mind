# Phase 06 — The Interruption and The Reconnection

17 December 2026 · `phase-06-interruption-reconnection` · **Implementation and UX approved by Omar**

Omar personally approved the Phase 06 visual direction, implementation, user experience and integration on 17 December 2026. He authorised its local checkpoint and Phase 07. Exact story language, personal disclosures, images and other publication decisions remain open.

## Phase 05 checkpoint

Omar personally reviewed and approved the Phase 05 visual design and user experience. Local commit `09bf16d` on `phase-05-architect-recruiter` records that implementation. Phase 06 branches from that commit. The checkpoint review passed lint, TypeScript, 28 unit tests, formatting, production build and 40 browser cases with two expected skips. The staged diff excluded ignored private inputs and artifacts. Dates, professional attributions and claims, confidential material, public contact destinations, résumé availability, physical phones, human screen reader testing and timed recruiter usability remain open. See the [Phase 05 closeout](phase-05-architect-recruiter.md).

## Experience and boundaries

The same sculptural form moves from Architect to a slower Interruption. Selected filaments disperse while blue junctions stay visible. Reconnection restores movement and introduces amber into part of the original network. Both transitions reverse under native scroll. Two new WebP poses are exported from the renderer. The chapter controller, draw count, adaptive quality, context management and navigation structure are shared with Phase 05.

The two chapters use the proposed first-person copy in the private review. The additional Alongside bridge is an editorial question about involving a chosen care circle and controlling what to share. It uses the existing project entry and its concept label. The finished case study and verification of the product belong to Phase 07. The discreet Skip to work link joins the existing direct Work and Recruiter links. The longer mobile Reconnection chapter scrolls in normal document flow. The motion toggle moves above the copy in those two mobile chapters.

The optional memory component is exercised with synthetic portrait and landscape examples. It supports authored or chronological order, optional dates and captions, native dialog expansion, keyboard or touch controls, focus return, image failure and direct links without JavaScript. The owner experience is text-only because there are no approved photographs. A distinct long-form `/story` is deferred pending approved material. See [ADR 0006](../decisions/0006-private-story-and-memory-gallery.md).

## Review package

- Live local preview at [The Interruption](http://127.0.0.1:4186/#story), [The Reconnection](http://127.0.0.1:4186/#purpose), [Creations](http://127.0.0.1:4186/#work) and [the Alongside concept entry](http://127.0.0.1:4186/work/alongside).
- Open `private/phase-06-review/index.html` directly or extract `private/phase-06-review.zip` and open `index.html`. It includes 26 stills, 36.56-second desktop and 35.76-second mobile recordings, paused and reduced-motion states, a text-only transcript, the Alongside entry, synthetic gallery states, questionnaire, image register and measurement files.
- `private/planning/phase-06-owner-review.md` records individual decisions. `private/planning/story-review.json` holds the exact proposed wording. Both files remain outside Git. The allocated audience is Omar on his computer.

## Verification and reproduction

| Check                                   | Result                                                                                                                                                                                                                                                                                                |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                         | ESLint and strict TypeScript passed. 33 Vitest tests passed across five files. New cases cover independent approval, bridge reference validation, photo rules and ordering.                                                                                                                           |
| `npm run format` and `git diff --check` | Passed.                                                                                                                                                                                                                                                                                               |
| `npm run build`                         | Passed with both private review file variables set. The release build remained separate and generated the existing eight pages.                                                                                                                                                                       |
| `npm run test:e2e`                      | 44 passed, two expected desktop skips. Includes forward/reverse transitions, fragments and history, touch and keyboard, motion controls, context loss and no-WebGL/static fallback, recruiter, Work and production content guards.                                                                    |
| `node scripts/capture-story.mjs`        | Desktop 1440 × 900 and phone emulation 390 × 844. Verified story, static/reduced modes, Alongside links, WebGL loss with readable narrative, dialog focus, captions and thumbnail/expansion failure. Script-free reading and Recruiter/Work bypass at 320, 360, 390, 540, 768, 820, 1024 and 1440 px. |
| Mobile Lighthouse                       | Accessibility 100 and Best Practices 100 on the private narrative and production homepage. Both scored 63 for SEO, with the indexing audit the only failure under the release hold.                                                                                                                   |

The captures were visually inspected on Windows desktop Chromium and phone emulation. The tests do not supply physical phone or tablet, human assistive-technology, cross-browser, or timed human recruiter sign-off. The existing Three.js Clock deprecation warning remains visible. See [testing commands](../testing.md).

The extracted ZIP opened in Chromium using a local file URL with HTTP requests blocked. All 26 screenshots decoded, both recordings played and could be scrubbed, and every local link in the index resolved. The offline layout reflowed at 320, 390, 768 and 1440 pixels.

## Production privacy

Production continues to render the approved generic chapter descriptions and `noindex, nofollow`. It serves no draft story, optional gallery or unapproved project entry. The named private input files, review outputs and ZIP are excluded from Git and public assets. Neither `/story` nor a guessed private file URL resolves. The existing metadata remains general. The Mind and future knowledge sources receive no story data from this feature.

The final scan examined 306 files across `.next/server`, `.next/static`, source maps, top-level production files and `public/` against 33 private markers. It found zero matches. The markers include 11 proposed story text blocks, shorter excerpts, the draft month, private and fixture filenames and available professional draft statements. `privacy.json` includes the counts. No photo derivatives were supplied for EXIF or visual review. Both updated WebPs are procedural scenes. The scanner checks the current release inventory and known material. Approval remains a separate owner decision.

## Performance and lifecycle

Same Windows laptop, AMD Radeon graphics, Chromium 160.0.8195.19, loopback production builds. Each run sampled 24 seconds of native scroll through all seven chapters and back. The phase numbers below are Phase 05 → Phase 06. The fixture gallery and owner copy were outside the production measurements.

| Viewport and quality              |           FPS | 95th-percentile frame time |           First draw |
| --------------------------------- | ------------: | -------------------------: | -------------------: |
| 1440 × 900 desktop, high          | 60.00 → 59.83 |             17.1 → 17.1 ms | 1,077.5 → 1,092.0 ms |
| 390 × 844 touch emulation, medium | 60.00 → 59.96 |             17.2 → 17.2 ms |     622.9 → 597.8 ms |
| 360 × 800 touch emulation, low    | 60.00 → 59.83 |             17.2 → 17.2 ms |     568.8 → 612.7 ms |

Both builds drew twice per frame and uploaded zero additional geometry bytes during scroll. Phase 06 measured 398,497 encoded JS bytes with live rendering, up 1,045. System reduced motion loaded 149,736 encoded JS bytes, up 1,002, with zero canvases. These are single-run lab comparisons. Differences in first draw are observable in this run. Physical-device rendering and field performance are unmeasured.

The lifecycle probe ran three 240-cycle cases. It released all 482 contexts created by route switches and motion toggles. The reduced-motion control created zero. No draws or animation callbacks remained after final exit. DOM, listener and backing-storage counts stayed flat from cycle 40 onward. Forced-GC heap grew through warm-up, moving by 58 KiB for route switching, 21 KiB for motion toggles and 29 KiB for the reduced-motion control in the last 40 cycles. The handle probe invalidated every sampled WebGL handle across five exits. These results describe the sampled window. Longer-running memory behaviour and GPU driver memory remain unmeasured.

## Owner decisions

Review layout, pacing, first-person language, exact disclosure and the Alongside motivation individually. Decide the public audience for each factual detail and piece of text. Select photos or approve a text-only story. Approve search visibility, social sharing, any later long-form content and any future graph or AI access separately. Resume Phase 05 publication and usability checks when the approved materials are available. These are the remaining Phase 06 content and publication decisions.
