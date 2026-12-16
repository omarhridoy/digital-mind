# Phase 05 · The Architect, skills and recruiter mode

17 December 2026 · `phase-05-architect-recruiter` · **Visual design and user experience approved by Omar**

The private draft demonstrates the complete profile. The production build deliberately omits the draft timeline, skill claims, contact details and résumé. Approval of those items and real-user validation remain open.

## Review materials

- [Live recruiter profile](http://127.0.0.1:4185/recruiter) and [Architect](http://127.0.0.1:4185/#experience) on the owner's computer.
- [Desktop and phone gallery](../../private/phase-05-review/index.html) with the private draft and production build. [A4 print preview](../../private/phase-05-review/print-1.png).
- [Private owner questionnaire](../../private/planning/phase-05-owner-review.md) with the historical timeline, separate employer and client questions, claim IDs, proposed copy, technology and outcome prompts, confidentiality, résumé and contact approvals.
- [Decision 0005](../decisions/0005-professional-evidence.md) documents the evidence model, print behavior and release process.

The gallery, captures, personal worksheet and draft input are local and Git-ignored. They will be absent in a fresh checkout. Do not publish or forward these review files.

## Approved local checkpoint

**PASS.** The Phase 00–04 branches shared the original `a4e7e3b` specification baseline. No remote was configured. The working tree had five modified files and 188 untracked files. Reviewed the accumulated application, configuration, lockfile, tests, renderer assets, reports, decisions, designs and recordings. The largest recording was about 11.4 MB. Keeping 103 review assets and 11 design studies on disk excluded roughly 55 MB from Git.

The approved strategy was one integrated local checkpoint because the earlier phase branches had no intermediate implementation commits. After checking the candidate paths, size, credentials, private references and staged diff, the owner authorized that checkpoint. Commit `3d65bf2` on `phase-04-cinematic-chapters` contains 79 changed files. The pre-existing private master specification includes sensitive planning material and must stay private. No source résumé, credentials or private raw evidence were added.

Phase 05 began on a separate branch at that commit. The Phase 05 checkpoint is the tip of `phase-05-architect-recruiter` when Phase 06 branches from it. No remote, push or deployment.

## Professional profile

- **Timeline.** Newest start month first, with machine-readable dates, separate employer and client fields and contract status. The draft shows four roles with five linked statements. The most recent end month is unresolved. The interface makes no inference about ongoing employment.
- **Evidence.** Each responsibility, contribution or achievement references a reviewed source. The skill index resolves to statements through IDs. The draft has 14 work-backed entries from the historical summary and four supported by this portfolio's implementation. All 18 have a concrete link. A portfolio demonstration alone does not establish commercial experience.
- **Seven categories.** Backend, frontend, data, infrastructure/cloud/DevOps and architecture/testing have review examples. The infrastructure examples cover support and deployment. AI/LLM and enterprise/ERP remain empty until the owner can substantiate a shareable example. Empty categories are hidden. No ratings or invented outcomes.
- **Architect.** The approved chapter, renderer and transitions remain intact. A link opens the professional profile. The draft derives the latest title and up to three associated skills from the same records. With no approved role, the chapter keeps its original description.
- **Recruiter.** Static HTML with section links, timeline, skill evidence, projects, print, contact and résumé controls. A lightweight isometric SVG echoes the Architect. Desktop shows experience and skills side by side. Narrow screens stack the sections. Work and Recruiter remain direct actions. An unavailable document has a text explanation and no download button.
- **Content boundary.** The private process loads the ignored review JSON only in development. The ordinary preview has the existing local role and concept copy. The production dataset is validated independently. A fixed server-side PDF path, approved version and SHA-256 match are required. The download endpoint rechecks bytes and returns a non-cacheable 404 when unavailable.

## Claim and permission register

| Material                                     | Evidence state                                                        | Permission or next decision                                                                 |
| -------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Display name and approved headline           | Confirmed                                                             | Existing approved site content                                                              |
| Professional role line                       | Owner accepted for local preview                                      | Explicit public wording still needed                                                        |
| Career summary                               | Proposed copy derived from the historical summary                     | Confirm or replace                                                                          |
| Four role periods and five statements        | Documented in PROJECT.md §2.2, no independent employment verification | Confirm exact dates, role and organisation boundaries, client permission and each statement |
| Portfolio example and four skill links       | Demonstrated by local code and browser tests                          | Approve precise personal attribution before inclusion                                       |
| Alongside, Rupo and Territory                | Concept summaries only                                                | No claim of release, implementation, usage or outcomes                                      |
| AI, ERP, commercial achievements and metrics | Additional evidence required                                          | Withhold until corroborated and cleared for disclosure                                      |
| Public email, profile URLs and résumé        | No approved destinations or file                                      | Confirm each destination and a redacted, accessible file version separately                 |

The named historical references appear only in private planning material. Blank questionnaire fields grant no permission. Significant changes to wording, file contents or audience need renewed review.

## Verification

| Check                                                    | Actual result                                                                                                                                                                                                                                                             |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                                          | PASS. ESLint, strict TypeScript and all 28 Vitest cases across four files.                                                                                                                                                                                                |
| `npm run build`                                          | PASS. Next.js 16.5.2 produced eight static pages. The recruiter profile is static and the PDF endpoint is dynamic.                                                                                                                                                        |
| `npm run test:e2e`                                       | PASS. 40 cases passed. Two mobile-only cases skipped on desktop by design. Includes native scroll, all seven states, deep links, history, context loss, motion control, static artwork, keyboard and script-free paths.                                                   |
| Desktop keyboard retest                                  | PASS. Six consecutive runs of the deep-link, menu, Escape and history test after the correction below.                                                                                                                                                                    |
| `node scripts/capture-recruiter.mjs`                     | PASS. Eight viewport widths from 320 to 1440 px. Full screenshots at 1440 × 900, 390 × 844 and 360 × 800. Verified anchors, focus, native radio filters including JavaScript disabled, absence of a profile canvas and the link from the live chapter.                    |
| Build isolation                                          | PASS. Scanned 291 files in `.next/server` and `.next/static` against 27 draft markers. No matches. Production route checks also exclude private claims, role, draft project content, document and contact links.                                                          |
| Résumé and contact                                       | PASS for synthetic fixtures and actual missing-file state. Valid and unsafe contact formats, missing evidence, changed PDF bytes and download headers tested. Direct request returned 404. No real file or destination was available for end-to-end release verification. |
| Print                                                    | PASS. Chromium generated a tagged one-page A4 draft. Visually checked the rasterized page. All skills print even with Projects selected. Private review status remains visible.                                                                                           |
| Lighthouse mobile                                        | PASS for automated accessibility and best practices, both 100 on production and the populated private preview. SEO 60. The only failed audit was crawlability, expected under `noindex, nofollow`.                                                                        |
| Physical phone, assistive technology and timed usability | DEFERRED. Phone captures use Chromium emulation on Windows. A human screen reader session and the under-30-second task need separate review with approved content.                                                                                                        |

One intermediate desktop run stopped between chapters after a menu jump. The trace showed focus scrolling while the fragment changed. Immediate native scrolling while the sticky chapter menu has focus removed the competing movement. Repeated checks and the final full suite passed. Native wheel, touch and browser history remain in use.

### Chrome DevTools measurements

Production `/recruiter`, loopback, cache bypass, Fast 4G network emulation. One navigation trace per viewport. These measurements describe the current withheld-content build. They do not forecast a deployed site or physical phone.

| Viewport                         | Largest contentful paint | Layout shift | Requests | Encoded JavaScript |
| -------------------------------- | -----------------------: | -----------: | -------: | -----------------: |
| 1440 × 900 desktop, DPR 1        |                   228 ms |         0.00 |       19 |      141,273 bytes |
| 390 × 844 touch emulation, DPR 3 |                   231 ms |         0.00 |       17 |      141,273 bytes |

The initial run prefetched unused journey CSS and logged a warning. Disabling prefetch on links back to the journey removed the warning and four requests per viewport. Both final traces showed no console warnings or errors, failed requests or canvas. An additional reduced-motion development check surfaced a Next.js loading hint for the pre-existing homepage artwork. The recruiter traces were clean.

Context7 supplied current guidance for Next.js and Playwright because the exact installed patch versions were not separately indexed. Local types, the locked build and browser behavior verified compatibility. No dependency or lockfile changes.

## Reproduction

**PASS.** `npm run format` and `git diff --check` passed. The final review covered 30 new or modified paths. No credentials or new private history appeared in the candidate changes. The contact test uses a reserved example address. The ignored preview, answers, print and image files were excluded. The Git index was empty.

Run the build and browser suite before capturing because the test runner resets its output directory.

```powershell
npm run check
npm run format
npm run build
npm run test:e2e
npx playwright test tests/e2e/chapters.spec.ts --project="Desktop Chrome" -g "deep links" --repeat-each=6
git diff --check
git status --short --branch
```

Start the dedicated preview with `node scripts/review-career.mjs` and the production build with `npm run start -- --port 4173` in separate terminals. With both running, execute the following. The last two commands use local Poppler tools from their installation directory or PATH.

```powershell
node scripts/capture-recruiter.mjs
pdfinfo test-results/phase-05-print.pdf
pdftoppm -r 110 -png test-results/phase-05-print.pdf private/phase-05-review/print
```

The print check uses an intermediate browser-generated profile PDF. It is separate from the owner's downloadable résumé. No VS Code restart or additional package installation is needed for the app.

## Owner approval and remaining decisions

Omar personally reviewed the implementation and approved its visual design and user experience on 17 December 2026. He authorised the local Phase 05 checkpoint and Phase 06. Professional role dates, attributions, claims, confidential information, contact destinations and a redacted résumé still need separate confirmation and approval. Physical-device testing, human screen reader testing and the timed human recruiter task remain open. Retain the existing publication safeguards.

Closeout reran `npm run check` (28 tests), `npm run format`, `npm run build`, `npm run test:e2e` (40 passed, two expected skips) and `git diff --check`. The browser suite used desktop Chromium and phone emulation. The checkpoint review excluded the ignored owner worksheet, review input, generated captures and local environment file.
