# ADR 0007 — Engineering case studies and project evidence

17 December 2026 · Phase 07 owner review

## Content and routes

The project ID and slug already used by Work, the home chapter and Recruiter remain the common reference. The review JSON attaches case-study records by existing ID. The records hold stable category and technology references, evidence states, review dates, optional skill and related-project links, publication decisions and a separate graph decision. Unknown IDs and references fail validation. Technology claims require code evidence. Attributed contributions and released status require owner confirmation. Skill relationships require an existing career example tied to the same project.

`getSiteContent()` reads project review JSON only in the dedicated development process. The process is bound to loopback on port 4188 and has its own ignored build directory. It can include the existing local story and career inputs when present. Ordinary development retains the Phase 02 concept fallback. Production renders the approved dataset, which has zero project records. Guessed case routes return 404. Social metadata remains site-wide and indexing remains disabled.

For a future release, record approval of exact content and each evidence item, and cite a separate permission for any external link or authentic asset. A public case requires approved evidence and rejects unverified claims. A project cannot gain graph eligibility from preview access or public approval alone. Phase 07 adds no graph or AI reader.

## Rendering

The homepage reuses the existing Creations renderer preset and fallback. Server-rendered HTML links associate branch colours with named projects and categories. Work and its detail pages use HTML, CSS, lightweight illustrative previews and a single case layout. Each diagram is an ordered list with boundaries, incoming data and evidence status. It reflows vertically at narrow widths. Native disclosures present engineering detail without a separate client component. Recruiter keeps its existing navigation, print layout and career evidence.

The local source apps were inspected read-only. Their source and host details stay outside site datasets. The private evidence register records the source behind each claim. Synthetic previews avoid real traces and patient data. Authentic derivative support requires a separately approved content record, local hashed asset path, alt text and dimensions, and a deliberate update to the public asset inventory.
