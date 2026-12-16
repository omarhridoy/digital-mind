# Phase 02 — Real HTML Website and Content Foundation

17 December 2026 · Approved by Omar · `phase-02-html-content`

Omar authorized Phase 03 on 17 December 2026. No commit, push, merge or deployment was performed.

**Result summary:** PASS for implementation checks, builds, route tests and browser verification.
The Lighthouse `is-crawlable` audit is an expected FAIL because this preview is intentionally
`noindex, nofollow`. WARNING: Chrome DevTools MCP did not permit saving the raw trace to the
repository, and the 4× CPU mobile trace attempt timed out; the 1× CPU trace completed and its
metrics are recorded below. DEFERRED: an Open Graph image and `metadataBase` await an approved
public domain. No other blocking check failed.

Context7's Next.js App Router documentation was reviewed for dynamic route parameters,
`generateStaticParams`, `generateMetadata`, `notFound` and robots metadata. Context7 did not have
the pinned 16.5.2 docs indexed and served its current documentation; the implementation follows
the documented async `params` and unavailable-route patterns.

## Scope and result

Implemented the approved Phase 01 direction as a semantic, server-rendered website with the existing
Next.js/React stack. The public production build contains approved name/headline content and empty,
explicit work states. The development preview adds the approved local-only role line and three
clearly marked project concepts. The project and role preview module is absent from production
server/static artifacts.

- `/` — Living Core static artwork, approved headline and direct Work/Mind actions.
- `/work` — purpose-led Alongside, Rupo and Territory concept cards in development; honest
  publication-review state in production.
- `/work/[slug]` — reusable concept detail template in development; unapproved slugs return 404 in
  production.
- `/mind` — six labeled chapters in three semantic clusters, with anchor links and no graph or
  canvas requirement.
- `/recruiter` — separate, HTML-first view without unpublished résumé, contact or career claims.

Navigation uses semantic links and a native `details` menu. All routes render without client-side
content or WebGL. The hero copy was reduced to the headline and local-preview role; redundant
supporting copy was removed. All routes include skip navigation, visible focus, reduced-motion
styles, title/description/Open Graph metadata and `noindex, nofollow`.

## Content and asset boundaries

- Added typed profile, navigation, project, experience, skill, story and mind-graph models, plus
  runtime checks for duplicate IDs/routes/slugs and dangling graph references.
- Approved production data contains no role, project, experience, skill or story draft. Draft role
  and project concepts live in a separate development-only module.
- The Living Core PNG remains in the Phase 01 design assets. Its 1536 × 1024 WebP derivative is
  167,730 bytes, down from 2,151,846 bytes (about 92% smaller).
- The approved local Space Grotesk and Inter Latin variable WOFF2 subsets are 22,288 bytes and
  48,368 bytes. Both SIL Open Font License texts are included in `public/licenses/`. No package or
  runtime dependency was added.
- The Open Graph title and description are present. An Open Graph image and `metadataBase` are
  deferred until a public domain is approved; no placeholder domain is emitted.

## Verification

| Check                               | Result                           | Evidence                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                     | PASS                             | ESLint and strict TypeScript passed; Vitest: 2 files, 7 tests passed.                                                                                                                                                                                                                                                                                    |
| `npm run format`                    | PASS                             | All files match Prettier.                                                                                                                                                                                                                                                                                                                                |
| `npm run build`                     | PASS                             | Optimized production build; `/`, `/mind`, `/recruiter`, `/work`, `/_not-found` and `/icon.svg` generated. The dynamic case-study route has no public slugs.                                                                                                                                                                                              |
| `npm run test:e2e`                  | PASS                             | 11 passed, 1 expected skip, 12 total across desktop Chrome and mobile Chrome 390 × 844. Includes route content, noindex/OG metadata, draft-content exclusion, case-study 404, overflow and keyboard menu checks. Playwright logged a non-blocking `NO_COLOR`/`FORCE_COLOR` environment warning.                                                          |
| Production draft-content scan       | PASS                             | Role line and the three draft project summaries were absent from `.next/server`, `.next/static` and the prerender manifest.                                                                                                                                                                                                                              |
| Playwright local preview            | PASS                             | Reviewed desktop 1440 × 900, mobile 390 × 844 and 360 × 800 home; Work, case-study, Mind and Recruiter routes at desktop/mobile where captured. The 360 px hero CTA ended at y=432 and artwork at y=716 within the 800 px viewport. No horizontal overflow. The 390 px layout also kept the primary action and full artwork within the initial viewport. |
| Local preview route and menu checks | PASS                             | Alongside, Rupo and Territory details rendered as concepts. The native mobile menu opened with Enter and exposed all links. Final Playwright console: 0 errors.                                                                                                                                                                                          |
| Chrome DevTools console/network     | PASS                             | Production console had no messages. All 18 mobile requests returned 200 and stayed on localhost; optimized image and both self-hosted fonts loaded. Reduced-motion emulation reported `scroll-behavior: auto`.                                                                                                                                           |
| Chrome DevTools desktop trace       | PASS                             | 1440 × 900, Fast 4G, 1× CPU: LCP 106 ms, CLS 0.00. The Living Core image was the LCP element; its WebP request returned 200 with no estimated LCP savings.                                                                                                                                                                                               |
| Chrome DevTools mobile trace        | PASS                             | 390 × 844, Fast 4G, 1× CPU, reduced motion: LCP 116 ms, CLS 0.00. No CrUX field data exists for this local page.                                                                                                                                                                                                                                         |
| Chrome DevTools Lighthouse mobile   | PASS with expected audit failure | Accessibility 100, Best Practices 100, Agentic Browsing 100, SEO 63. After correcting two visible-label/accessibility-name mismatches, the only failed audit was `is-crawlable`, expected because the preview intentionally sends `noindex, nofollow`.                                                                                                   |

**WARNING:** The DevTools trace was captured and its metrics are recorded above. Saving the raw trace
into the repository was blocked by the Chrome DevTools MCP workspace-path restriction. A mobile trace
attempt at 4× CPU timed out; the 1× CPU retry completed successfully. The MCP's window-resize action
was unsupported, so viewport testing used its device-emulation control. Playwright also logged a
non-blocking `NO_COLOR`/`FORCE_COLOR` environment warning during the E2E run.

## Preview artifacts

- [Home desktop, 1440 × 900](assets/phase-02-local-preview-home-desktop-1440x900.png)
- [Home mobile, 390 × 844](assets/phase-02-local-preview-home-mobile-390x844.png)
- [Home mobile, 360 × 800](assets/phase-02-local-preview-home-mobile-360x800.png)
- [Work desktop](assets/phase-02-local-preview-work-desktop.png) · [Work mobile](assets/phase-02-local-preview-work-mobile-390x844.png)
- [Case-study template](assets/phase-02-local-preview-case-study-desktop.png)
- [Mind desktop](assets/phase-02-local-preview-mind-desktop.png) · [Mind mobile](assets/phase-02-local-preview-mind-mobile-390x844.png)
- [Recruiter desktop](assets/phase-02-local-preview-recruiter-desktop.png) · [Recruiter mobile](assets/phase-02-local-preview-recruiter-mobile-390x844.png)

## Owner review and next action

Omar approved Phase 02. Start the development preview with `npm run dev`. The
development-only role line and clearly labeled project concepts appear there. The production build
intentionally omits that preview content and remains `noindex`. No new dependency or manual OS
configuration is needed. Phase 03 retains the same publication safeguards.
