# Phase 07 — Creations and engineering case studies

17 December 2026 · `phase-07-creations-case-studies` · **Private owner review**

## Scope and starting point

Strengthen Creations and make the three flagship projects independently discoverable from Work and Recruiter. Omar approved Phase 06 visual direction, functionality, experience and integration. The initial worktree was on `phase-06-interruption-reconnection` at `09bf16d` with 12 modified and 14 new Phase 06 files. The checkpoint rerun passed ESLint, TypeScript, formatting and 33 Vitest cases, plus the production build, 44 browser cases with two expected skips and a scan of 284 artifacts with zero matches across 33 private markers. Local commit `b347e50` records the approved phase. Staging excluded all ignored drafts, captures and the ZIP. Approval of personal disclosures and publication remains open.

## Implementation

- The existing Creations preset, static artwork and reversible chapter controller carry the new three-project introduction. Server-rendered links identify each branch by project, category and colour. Recruiter and Work are direct routes.
- Work identifies each product, its source-observed stack and its development stage. Case studies share one server-rendered template with native disclosures, an ordered architecture diagram, status and contribution context, and optional evidence and asset fields. The pages are readable without client JavaScript or WebGL.
- Recruiter renders the same short descriptions, stack references and status labels. Each case has a direct return link. The existing career evidence remains the source for skill attribution.
- Development-only JSON attaches draft details to existing project IDs. Production uses the approved dataset. A future public entry requires separate case and evidence approvals. Graph eligibility has an independent approval reference. See [ADR 0007](../decisions/0007-project-case-studies.md).

## Project findings

| Project   | Code and evidence inspected                                                                                                                                                                                                                             | Pending                                                                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alongside | Plan provenance and reminder resets, care-circle permissions, versioned account sync, a consent-gated draft helper and related tests. The cancer-specific brief and later broader direction are documented.                                             | Personal motivation, individual attribution, release status, live helper configuration and end-to-end enforcement of the linked snapshot boundary. |
| Rupo      | SQLite models plans and dose events separately. A pure schedule resolves local time and zone rules, including daylight-saving gaps and repeated times. Local reminders, the treatment ribbon and optional sync and sharing have source implementations. | Native delivery, beta/store status, restore and recipient flows, and individual attribution.                                                       |
| Territory | The source has device capture and retry, GPS validation, queued claims, transactional updates, trimmed shared routes and a PostGIS hex grid. H3 appears in the plan.                                                                                    | Pilot/distribution status, field accuracy, privacy and concurrency evaluation, and individual attribution.                                         |

The read-only source review referenced Alongside `32e3fb3`, Rupo `248c0d8` and Territory `3239271`. Alongside and Territory had existing local changes. Findings describe inspected source and test definitions. No source app tests, native builds, hosted services, user data, clinical outcomes or adoption were verified. Private registers carry claim-by-claim source references, verification dates and open decisions. The synthetic previews use no real patient or wellness records, location coordinates or project screenshots. Rupo's portfolio illustration draws on the source palette.

## Verification

| Command or check                                                                   | Result                                                                                                                                                                                             |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                                                                    | ESLint and strict TypeScript passed. 39 Vitest cases passed across six files. Six new cases cover case evidence, attribution, optional assets, release gates, relationships and graph eligibility. |
| `npm run format`, `git diff --check`                                               | Passed.                                                                                                                                                                                            |
| `npm run build`                                                                    | Passed with project, story and career draft variables set. Eight static entries and the existing résumé endpoint.                                                                                  |
| `npm run test:e2e` on ports 4180 and 4181                                          | 46 passed. Two expected desktop skips and ten private-only browser scenarios skipped in production. Each flagship route returned 404.                                                              |
| `npm run test:e2e -- tests/e2e/projects.spec.ts` with `DIGITAL_MIND_E2E_PREVIEW=1` | 10 passed. The two production assertions were skipped. The first concurrent run collided over a shared Playwright output directory. The retry passed with separate review output.                  |
| `node scripts/capture-projects.mjs`                                                | 17 desktop/mobile stills and two interaction recordings. 32 script-free width-and-route checks passed with no horizontal overflow at 320, 360, 390, 540, 768, 820, 1024 and 1440 px.               |
| `node scripts/scan-story-build.mjs --projects`                                     | Zero hits in 289 artifacts against 86 markers, including 53 Phase 07 markers. Existing public asset inventory passed.                                                                              |

The cases, Work and Recruiter were checked through actual Playwright navigation with keyboard and touch. The browser suite exercised history, deep links, native disclosure, accessible diagram order, missing screenshots and evidence, blocked static artwork, reduced motion, unavailable WebGL and one persistent canvas through Reconnection and Creations. See [testing commands](../testing.md).

The first private Recruiter print check spilled to two pages. The print stylesheet now omits the extra stack rows and applies the approved description typography. The final tagged A4 print check rendered one page with all three project links.

## Performance and accessibility

Mobile Lighthouse scored 100 for Accessibility and Best Practices on the private Creations, Work, all three cases and Recruiter, and on the production homepage. The homepage results match Phase 06. The crawlability audit was the only failure after restoring a generic description on the detail routes. Chromium exposed each diagram as an ordered list with a caption, labels, status and flow text. Keyboard navigation exercised visible focus. Device emulation and automated checks leave human assistive-technology verification open.

Ran the existing 24-second native-scroll profile on both loopback production builds on Windows, Chromium 160.0.8195.19 and the same AMD Radeon graphics. The viewport values below compare a fresh Phase 06 checkpoint run with the Phase 07 rerun.

| Viewport and tier                 |           FPS | 95th-percentile frame time |         First draw |
| --------------------------------- | ------------: | -------------------------: | -----------------: |
| Desktop 1440 × 900, high          | 59.88 → 59.88 |             17.2 → 17.1 ms | 1,397.8 → 995.1 ms |
| Touch emulation 390 × 844, medium | 59.88 → 60.00 |             17.3 → 17.1 ms |   574.5 → 558.4 ms |
| Touch emulation 360 × 800, low    | 60.00 → 60.00 |             17.3 → 17.2 ms |   581.6 → 587.5 ms |

The first Phase 07 pass measured 58.83, 59.46 and 59.17 fps while a Lighthouse browser tab remained open on the live homepage. After closing it, the full pass ran at 59.88–60.00 fps, and 99th-percentile frame times returned from 28.5–33.5 ms to 17.4–17.5 ms. Both Phase 07 passes used two draws per frame, uploaded zero geometry bytes during scroll and recorded zero frame intervals over 50 ms. Encoded production homepage JS measured 398,497 → 404,143 bytes with live rendering, up 5,646 bytes. Reduced-motion JS measured 149,736 → 154,807 bytes, up 5,071 bytes, and created zero canvases. The encoded image transfer was 21,538 bytes in both live builds. Work and case pages render without a canvas. The final Recruiter print adjustment came after this measurement. Physical-device vitals and field performance remain open.

## Privacy and owner review

The production build was made with all three private review file environment variables set. The approved production dataset serves the generic Work state and no flagship detail pages. The review routes, draft content, private files and registries remain withheld. The site keeps `noindex, nofollow` and generic social metadata. Phase 07 adds no tracking, external project URLs, graph ingestion or AI access.

- Loopback review server runs at [Creations](http://127.0.0.1:4188/#work), [Work](http://127.0.0.1:4188/work), [Alongside](http://127.0.0.1:4188/work/alongside), [Rupo](http://127.0.0.1:4188/work/rupo), [Territory](http://127.0.0.1:4188/work/territory) and [Recruiter](http://127.0.0.1:4188/recruiter#projects). Restart using `node scripts/review-projects.mjs`.
- Open `private/phase-07-review/index.html`, or extract `private/phase-07-review.zip` and open its index. Use the local questionnaire and the accompanying technical evidence and asset registers for review.
- Chromium opened the original and extracted galleries offline. All 29 file links resolved, 17 stills decoded and both recordings played and accepted seeking. The gallery fit 320, 390, 768 and 1440 px.
- Separate owner decisions remain for exact project copy and status, individual contribution, architecture and trade-offs, branding and authentic assets, approved links, search and sharing metadata, graph eligibility and any later AI access. Phase 06 disclosure and Phase 05 professional publication decisions remain independent.

## Scope decisions and definition of done

Creations uses the three branches that were already part of the approved single scene. For the case studies, structured CSS and HTML diagrams and independently authored illustrations give three visual treatments without a map SDK or new dependencies. Work uses direct access to three cases without filters. Product testimonials, usage metrics, public demos and unapproved media and attribution were omitted because supporting evidence or permission was unavailable. The Alongside narrative describes the product's documented origin. Omar’s personal motivation stays in the separate approval workflow.

Omar personally reviewed and approved the Phase 07 implementation, visual direction and user experience. He authorised a local checkpoint and Phase 08. Individual content, source attribution, assets, project status, graph discoverability and publication still require explicit clearance. Physical-device, human screen-reader, cross-browser and timed recruiter review remain open.
