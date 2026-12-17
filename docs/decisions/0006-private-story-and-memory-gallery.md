# ADR 0006 — Private story and editorial memories

17 December 2026 · Implemented for Phase 06 owner review

The homepage retains the native chapter controller and the two-pass Living Core. Interruption quiets the periphery and separates selected filaments while connected clusters remain visible. Reconnection introduces amber on selected pathways and returns motion gradually. The two replacement static poses come from the same renderer. The same HTML and work links are available in live, paused, system-reduced and unavailable graphics modes.

## Editorial model and permission

- Use `src/content/story.ts` for chapter copy, bridge references and optional memory collections. The release model remains empty (`approvedContent.story = null`). The existing Mind descriptions are the public homepage fallback. A story in the release dataset requires an owner decision reference per chapter, project association and derivative. The model checks release bookkeeping. Exact text, asset contents and publication context require human approval.
- The designated development process loads the ignored story JSON at request time on `127.0.0.1:4186`. It uses a separate ignored Next output directory. The loader is called only on the homepage. Ordinary development and production use the release dataset regardless of private drafts on disk. Production also ignores the preview environment variables. The fixture server at `127.0.0.1:4187` uses its own build output and synthetic input.
- The bridge uses the existing Alongside project ID to resolve the actual destination and current preview status. The project entry retains its existing concept template. The engineering case study remains a Phase 07 decision.
- A separate `/story` route is deferred. The two proposed chapters provide a complete short reading experience. Revisit long form when Omar approves material with a distinct purpose and independently decides discoverability. Its route and metadata should remain separate from the homepage fragments.
- Publication decisions for page text, photos, dates, search, share cards, AI and knowledge graph access are recorded individually in the ignored worksheet. The existing generic metadata and noindex/nofollow remain. The story model supplies no Mind graph nodes, AI inputs, search index or social metadata. Future integration requires a separately approved data contract.

## Memory component

No collection is rendered for empty data. A populated gallery uses an ordered pair-column editorial layout, original portrait and landscape ratios, and semantic figures with optional ISO dates and captions. A visible image link remains usable without JavaScript. When enhanced, the native modal dialog provides focus containment, Escape support, explicit Close, arrow navigation and return to the original link. Image failure retains the textual alternative and caption. The gallery has no animation or dependency on the scene.

For a future release, keep all originals outside the repo. Only add individually approved and redacted WebP derivatives with stripped metadata under `/images/memories/<sha256>.webp` after matching their final bytes to the signed image decision. Check identifiers and people visually. Approve caption, alt text and date separately. Update the privacy scan's deliberate public asset inventory with the approved files and regression-test the built responses. This phase adds zero photo files to `public/`.

Native dialog keyboard and modal behaviour follow the platform contract. [MDN dialog reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)
