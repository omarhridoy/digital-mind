# 0005 · Shared professional evidence and private review

17 December 2026 · Implemented for Phase 05 owner review

## Why

The profile must be useful without WebGL, motion or a tour of the site. The historical résumé summary is incomplete. Its date range and the owner's private product plans cannot establish current employment, measurable outcomes or permission to publish.

## Decision

Use the existing strict TypeScript content model and server-rendered HTML. `getSiteContent()` supplies the same records to the Architect chapter and recruiter route. Role order comes from the start month. Architect derives a compact label from the latest role and up to three associated skills. With no released role it retains the approved chapter description and a direct link.

- `src/content/career.ts` models employment, optional employer, distinct client and contract flag. Statements distinguish responsibilities, contributions and achievements. Each role and statement references evidence with a source, status and review date. Store sensitive proof separately from the publishable data.
- Skills link through a statement to work or an identified project. The reserved `portfolio` ID refers to this site's own demonstration. Empty groups are hidden. The index links to the newest matching role and first relevant project, prioritising the role under All. Related skills remain visible on each supporting statement. No proficiency scores.
- Screen filters use native radio controls and CSS. Anchor targets can receive keyboard focus. Print shows all groups and removes scene decoration, filters, navigation and control chrome. The only profile-specific client control invokes browser print.
- The recruiter route uses a static inline SVG. Home links opt out of automatic prefetch to avoid fetching the cinematic route on a profile visit. The renderer and scroll controller stay unchanged. While the sticky chapter menu has focus, use native immediate scroll so a pending focus movement cannot cancel a chapter jump.

## Publication boundary

1. Keep original evidence and unredacted documents outside the repository. The ignored private worksheet holds owner decisions and evidence references. Supply only minimal reviewed draft content to the separate loopback process. Its draft and development output remain in ignored directories. Anyone with access to the machine may be able to see it.
2. A proposed summary can be reviewed. Only documented or demonstrated evidence, or an approved record, may back a skill. The most recent unresolved date can appear as pending in review. Public content requires a valid end month. Do not infer ongoing employment. Keep unresolved records out of the public dataset.
3. Record approval of exact text, relevant dates, skill associations, attribution, visibility and verification date before adding a claim to `src/content/approved.ts`. The public validator rejects unapproved evidence, an unapproved role line, local-only projects, invalid dates, duplicate IDs, unsupported skills and dangling references. Software checks cannot verify a person's claims or grant permission.
4. Approved email and profile destinations must match the supported contact formats. Keep the résumé outside `public/`. Only place the explicitly cleared derivative at ignored `release/resume.pdf`. Record its version, evidence and SHA-256 digest in the approved dataset. Check metadata, accessibility and link safety before approval. Hash comparison establishes file identity only.
5. Rebuild after a document change. The static recruiter page shows download controls only when the approved PDF matches at build time. The dynamic endpoint checks the bytes again on every request. Missing, changed or unapproved files return a non-cacheable 404. A removed file may leave a link in older HTML until rebuilding. Test the downloaded bytes before any release.

No new dependencies, persistence service, submission form, external tracking, remote host or publishing permission were introduced.
