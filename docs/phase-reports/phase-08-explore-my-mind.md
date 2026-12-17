# Phase 08 — Explore My Mind

18 December 2026 · `phase-08-explore-my-mind` · Private owner review

## Checkpoint and review

Omar approved the Phase 07 implementation, visual direction and user experience. Git showed 19 modified and 11 new files on `phase-07-creations-case-studies` at `b347e50`. The local checkpoint rerun passed 39 Vitest cases, lint, type checking, formatting and the staged diff check. The allowlisted checkpoint `ff1d0ab` excludes ignored drafts, review captures, archives, credentials and source applications. Phase 08 remains unstaged and uncommitted.

- [Homepage](http://127.0.0.1:4189/) · [Mind overview](http://127.0.0.1:4189/mind) · [Consciousness](http://127.0.0.1:4189/mind?node=omar) · [List View](http://127.0.0.1:4189/mind?view=list).
- [Alongside and its connections](http://127.0.0.1:4189/mind?node=alongside) · [Purpose](http://127.0.0.1:4189/mind?node=purpose) · [Empathy](http://127.0.0.1:4189/mind?node=empathy) · [Case study](http://127.0.0.1:4189/work/alongside).
- [C# evidence](http://127.0.0.1:4189/mind?node=csharp&view=list) · [Rupo](http://127.0.0.1:4189/mind?node=rupo) · [Territory](http://127.0.0.1:4189/mind?node=territory) · [Recruiter](http://127.0.0.1:4189/recruiter).

Start the preview with `node scripts/review-projects.mjs --mind`. Open `private/phase-08-review/index.html` or extract `private/phase-08-review.zip` and open its index. The review contains 30 desktop and mobile stills and six silent walkthroughs. Use `private/planning/phase-08-owner-review.md` to review the interaction and record content decisions independently.

## Architecture and graph content

The server constructs a graph projection from existing profile, chapter, career and case-study records. The loopback manifest selects the richer set and supplies relationship explanations and proposed concepts. The public baseline consists of editorial paths between the existing portfolio overview nodes. The builder validates sources, publication permission, links, evidence, positions and endpoints. Case-study and recruiter claims continue to come from their existing records. The graph adds editorial framing and exposes links back to the supporting page. See [ADR 0008](../decisions/0008-neural-universe.md).

| Environment                               |                    Nodes | Edges | Populated domains                                |
| ----------------------------------------- | -----------------------: | ----: | ------------------------------------------------ |
| Production build and ordinary development |  5, including the centre |     5 | Knowledge, Creations, Values, Future             |
| Private loopback                          | 28, including the centre |    32 | Knowledge, Experience, Creations, Values, Future |

The model supports six domains. Memories is empty in both environments because no personal milestone has the required exact wording and discoverability approval. The professional and project domains appear where existing records support them. Case-specific engineering nodes sit with their project. The two private Future directions are expressed as aspirations. Alongside links to Purpose and Empathy through proposed editorial explanations and to three architecture records through source evidence. C# connects to its applied professional example in Recruiter.

The layout uses fixed domain landmarks and curated offsets. Four WebGL draws render the central filaments, field points, edges and selectable nodes. A bounded camera and screen-space hit testing use the rendered positions. The homepage link leads into the same visual palette and centred composition, and both scenes read the same motion preference. The selected-node panel stays in HTML beside the graph on desktop and follows it in document flow on mobile.

The URL carries node, domain, submitted search and explicit List View. The browser loads valid links directly and preserves selection across reload and history. A filter clears a selection that falls outside its results. Selecting a related node outside the filter restores a view that includes that node. The keyboard path uses native links, a search form, live result counts and focus on selected details. Graph dragging uses mouse orbit or a horizontal touch gesture. Native scrolling and page pinch zoom remain available. The list supplies the same graph information without a canvas, including when JavaScript is disabled.

## Verification

| Command                                                                                                | Result                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                                                                                        | ESLint, strict TypeScript and 59 Vitest cases passed across seven files. Graph tests include duplicate IDs and positions, dangling/self edges, evidence, release permissions, layout, search, filtering, URL handling and related-node selection. |
| `npm run format` and `git diff --check`                                                                | Passed.                                                                                                                                                                                                                                           |
| `npm run build`                                                                                        | Passed with all four private input file variables set. The Mind route renders on request to support no-script deep links and search.                                                                                                              |
| `npm run test:e2e` with `DIGITAL_MIND_E2E_PORT=4192`                                                   | 62 passed, 14 expected skips. Ten project and two graph scenarios require the private preview. Two existing cases are mobile-only.                                                                                                                |
| `npm run test:e2e -- tests/e2e/mind.spec.ts tests/e2e/projects.spec.ts` with `DIGITAL_MIND_E2E_MIND=1` | 26 passed, four production-only checks skipped.                                                                                                                                                                                                   |
| `node scripts/capture-mind.mjs`                                                                        | 30 stills, six recordings, 16 responsive checks between 320 and 1440 px with no horizontal overflow. Reviewed desktop and phone-width stage composition, focused panels, filters and fallback in Chromium captures.                               |
| `node scripts/scan-story-build.mjs --mind`                                                             | Zero matches in 304 production artifacts against 173 markers. This includes 87 graph markers. Public asset allowlist passed.                                                                                                                      |
| Local HTTP response probes                                                                             | Zero draft markers across HTML and React Server Component responses for overview, valid and guessed node IDs, and a draft-technology search. Guessed private manifest and gallery routes returned HTTP 404.                                       |

Browser scenarios include desktop and touch node selection, zoom and orbit, scrolling over the stage, DOM focus, search and related paths, back/forward, reload, context loss, unsupported WebGL, reduced motion, saved static preference and JavaScript-disabled forms. Existing homepage cinematic, Recruiter and Work cases ran in the production suite. Private Work, Recruiter links and the Alongside path ran in the separate loopback suite.

The selected Alongside details stayed available on phone-width rotation to 844 × 390 with one canvas and no horizontal overflow. A 200% CSS zoom probe at an 800-pixel browser width also fit. Chromium's accessibility tree exposed the page heading, detail heading, relationship links, search landmark and filter navigation.

## Performance

The comparison machine used Windows, an AMD Ryzen 7 5800H and the AMD Radeon integrated GPU through ANGLE Direct3D 11. Playwright Chromium 160.0.8195.19 drove a 4.2-second bounded orbit with a 60 Hz display cadence. Mobile runs emulate touch, viewport and DPR on this GPU. The low-tier run emulates four reported logical processors.

| Mind run                      |   FPS | 95th-percentile frame interval | Draws per frame | Encoded / decoded script bytes |
| ----------------------------- | ----: | -----------------------------: | --------------: | -----------------------------: |
| Production, 1440 × 900 high   | 59.76 |                        17.1 ms |               4 |            400,942 / 1,433,623 |
| Private dev, 1440 × 900 high  | 60.00 |                        17.1 ms |               4 |          1,436,798 / 7,214,934 |
| Private dev, 390 × 844 medium | 60.00 |                        17.1 ms |               4 |          1,436,798 / 7,214,934 |
| Private dev, 360 × 800 low    | 60.00 |                        17.1 ms |               4 |          1,436,798 / 7,214,934 |

The transfer figures are browser-reported JavaScript resource body sizes from a fresh context. The development transfer includes Next.js development tooling. Production List View and reduced motion loaded 151,125 encoded and 495,195 decoded bytes, with no canvas. The production Work and Recruiter pages each used 146,853 encoded and 483,602 decoded bytes in the reduced-motion pass.

- The browser drew zero frames during a settled 700 ms idle window. Orbit uploaded zero new geometry or attribute bytes. Filtering uploaded 3,520 production attribute bytes over two frames. The richer graph uploaded 11,200–33,600 attribute bytes over one to three frames, with zero geometry allocations in each filter sample.
- The 120 screen-space hit tests per run measured at most 0.10 ms at the 95th percentile and 0.10 ms in any sample, at Chromium timer resolution.
- All three route cycles for each configuration removed the canvas when leaving, released the old WebGL context and restored one canvas on return.
- Server-side derivation, validation and deterministic layout were timed with 200 batches of 100 builds after 1,000 warmups. Median and p95 per build were 0.007 and 0.013 ms in production, 0.063 and 0.090 ms for the rich graph. Run `npx vitest run --config private/mind-layout.config.mjs` to reproduce the ignored benchmark.

The 24-second controlled Living Core scroll benchmark used the same browser, hardware and viewports as Phase 07. The desktop run moved from 59.88 to 59.96 fps. Both emulated phone runs reached 60.00 fps in Phase 08. The homepage retained two draws per frame and zero geometry uploads while scrolling. The desktop 95th-percentile frame time moved from 17.1 to 17.2 ms. Encoded homepage JavaScript moved from 404,143 to 405,923 bytes in live mode and from 154,807 to 155,343 bytes in reduced motion. The image transfer remained 21,538 bytes.

Lighthouse 13.6.0 used headless Chrome 122 with the default throttled mobile audit. Automated Accessibility and Best Practices were 100 across the audited routes.

| Lighthouse route                   | Performance |    LCP |    CLS | Total blocking time |
| ---------------------------------- | ----------: | -----: | -----: | ------------------: |
| Production /mind                   |          95 | 1.21 s | <0.001 |              255 ms |
| Production Mind List View          |          99 | 1.66 s | <0.001 |               36 ms |
| Private development Alongside node |          82 | 1.22 s | <0.001 |              742 ms |
| Phase 07 checkpoint homepage       |          81 | 3.10 s |      0 |              501 ms |
| Phase 08 production homepage       |          83 | 2.69 s |      0 |              540 ms |

These are local lab results. Both homepage LCP measurements exceeded the 2.5-second target. The
private server includes development tooling and the richer review dataset. Physical-device timing
and field interaction measurements remain open.

## Review limits and publication decisions

The current production projection carries only existing overview content. It preserves `noindex, nofollow`. The source claims, graph-specific wording and discovery permission are open for review. Verify exact individual attribution, project release status, professional claims and dates, authentic assets, branding, future aspiration wording and public links before clearing corresponding material. Private captures and draft files stay under the ignored `private/` directory.

Device and touch checks used Chromium emulation. Physical devices, Safari and Firefox, human screen-reader verification, field performance and the separate publication decisions remain open. The owner can review density, labels, camera feel, detail placement, accessible exploration and candidates for publishing through the questionnaire. Phase 09 remains gated.
