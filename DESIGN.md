# DESIGN.md — Digital Mind creative brief

**Status** — Omar approved the design, HTML foundation, Living Core and full seven-state journey on 17 December 2026. Retain the procedural renderer and the accepted desktop, mobile and static compositions.

## Identity

- Working title: The Digital Mind — a journey from curiosity to purpose.
- Name: Omar Salauddin.
- Approved hero headline: “I build with curiosity. I rebuild with purpose.”
- “Software Engineer · Product Builder” is approved for local preview only. Public role wording remains unapproved.
- Display type: Space Grotesk. Body and interface type: Inter, subject to Phase 02 readability and performance review.
- Values: curiosity (ice blue), resilience (quiet/dispersed connections), purpose (amber reconnection).
- Impression: exceptional, intelligent, humane, resilient, sophisticated. Do not reduce Omar to his medical history.
- Audience: recruiters, founders, engineers and collaborators.

## Signature: Living Core + Neural Universe

Build an original procedural abstract neural sculpture, not a literal brain or generic spinning orb. Use an organic ellipsoidal volume with intentional asymmetric branches, smaller fine points and clusters linked by sparse lines. Distinguish semantic nodes from ornamental particles. Subtle depth, soft highlights and generous near-black negative space. The core changes form as the story moves; blue and amber ultimately coexist.

A persistent WebGL scene on the narrative home route; accessible HTML typography and actual controls above/beside it. Distinct interactive graph route shares semantics and visual identity. No compulsory intro, scroll trap, heavy overlapping glows, camera sickness, sound autoplay, fake load percentages, generic floating technology logos or distracting decoration.

## Initial tokens (validate in mockup)

| Token | Initial value |
| --- | --- |
| Background | #080B12 |
| Surface | #101722 |
| Text | #F3F5F7 |
| Secondary text | #A9B5C6 |
| Ice accent | #76DBFF |
| Amber accent | #E8B76B |
| Border | #263343 |
| Focus | #A6E6FF |

Use responsive fluid type, comfortable reading widths, clear focus and button styles. Font files are self-hosted under SIL Open Font License 1.1; the corresponding license texts travel with the files.

## Phase 01 approved decisions

- Keep the Living Core as the homepage direction and the Neural Universe as the separate mind exploration direction.
- Keep the dark blue-and-amber identity, with the approved hero headline above and supporting copy consolidated to avoid repetition.
- Use the revised responsive hero composition, including visible Living Core artwork and primary action at 360 px and 390 px.
- Organize the Neural Universe into three labeled clusters. Use the six-chapter list as the mobile interaction alternative.
- Keep project showcases purpose-led for Alongside, Rupo and Territory. Treat illustrations and descriptions as concepts until project status and claims are verified.
- Keep the recruiter experience separate from the immersive homepage.
- Use seven cinematic chapters: Consciousness, Curiosity, Architect, Interruption, Reconnection, Creations and Becoming. Three approved static studies cover Consciousness, Interruption and Becoming.
- In the Phase 04 implementation, Interruption retains luminous blue knots while the centers of connections fade. Motion slows to 8% and amber returns in Reconnection. The owner can compare the [rendered and static chapters](docs/phase-reports/phase-04-review.html) with the original storyboard.

See [the Phase 01 report](docs/phase-reports/phase-01-creative-direction.md) and [decision 0002](docs/decisions/0002-phase-01-design-system.md) for approval and evidence details.

## Required Phase 01 reference screens

1. **Desktop homepage (representative 1440 × 900):** minimal clear header; editorial left text (name, role, tagline) and immediate View my work / Explore my mind; large complex neural core to right with depth/space. Resume/Recruiter link easy to find. Test longer title and visible focus/hover states.
2. **Mobile homepage (390px and 360px):** recompose hero vertically, place role and useful CTA high; smaller quality tier visual, no overlap/trapping or long intro. Normal nav/menu and motion/static setting.
3. **Scroll storyboard:** core formation in Consciousness; close focus in Curiosity; structured career clusters in Architect; quieting connections in Interruption; amber pathways in Reconnection; outgoing work branches in Creations; mature blue/gold composition in Becoming. Pair each with static fallback.
4. **Work index + case-study layout:** original genuine project screenshots, concise problem/solution, status, architecture diagram and verified contribution; private repo status honest. Distinct treatments: Alongside (warm, compassionate care network), Rupo (precise teal-blue timeline/data ribbon), Territory (fictional city/geospatial cells).
5. **Mind view:** clear original graph, distinct clusters with labels/shapes in addition to colour, selection/search/filter and a stable detail panel; keyboard-operable list equivalent; mobile detail drawer/inline panel with visible close/reset.
6. **Story:** reflective editorial copy, owner-approved genuine photographs only; skip to Work. No medical imagery manufactured to imply actual events. No sensitive imagery in landing preview by default.
7. **Recruiter mode:** fast, elegant HTML-only view, verified work/experience/skills/contact and approved résumé, print-friendly.

## Interactions

The Phase 08 review uses the six semantic domains in PROJECT.md with a central consciousness. The
graph uses restrained curves, a luminous core and a small number of labels. The detail panel sits
beside the stage on wide screens and follows it in normal flow on phones. List View uses the same
search, filters, links and details. Review the new composition separately from the Phase 01 studies.

- Animation earns attention without delaying useful actions. On desktop, restrained pointer response; on mobile, native touch without requiring orientation changes.
- Scroll is the source of progress. Interpolate camera/uniform presets; do not own the same camera/scroll value from competing controllers. Handle reverse scroll, resizing and direct links.
- Reduced motion and no-WebGL experience: static art still looks intentional; all routes and content remain reachable. List information is not a degraded or hidden version of the graph.
- Project imagery is genuine or explicitly illustrative. Architecture visualisations have readable labels, status and equivalent text — content lives in HTML, not solely inside the canvas.
- Optional effects and playground/AI features are hidden until a meaningful, tested implementation is ready.

## Review gates

Approve desktop and mobile hero composition, type, spacing, palette, chapter storyboard, work card, graph detail panel and recruiter reference before advancing to full site implementation. On each visual phase check: meaningful hierarchy, viewport reflow, long headings, focus and keyboard, accessible controls, contrast, no overlap/clipping, measured rendering performance and static fallback. Inspect screenshots at actual viewport size. Simplify rendering if performance or readability drops.

All original source specifications and personal photos are private until Omar chooses published derivatives. Do not include medical records or copied third-party art.

For the full scene/state model, project content, performance targets, and acceptance criteria, read PROJECT.md §§3–9 and the current phase in §12.
