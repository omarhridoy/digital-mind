# THE DIGITAL MIND — Personal Portfolio Project

**Owner:** Mohammad Omar Salauddin (public display name: Omar Salauddin)  
**Working title:** The Digital Mind  
**Narrative:** A journey from curiosity to purpose  
**Primary headline:** I build with curiosity. I rebuild with purpose.

**Version:** 1.13 — Phase 09 private candidate, 18 December 2026

**Status:** Phases 00–04 approved. Phase 05 visual design and user experience approved. Phases 06–08 implementation and UX approved. Phase 09 candidate awaiting owner review. No public release approved.

**Development workflow:** Omar + OpenAI Codex VS Code extension, working locally; one bounded phase at a time.  
**Repository:** New, dedicated portfolio repository; name and deployment domain to be confirmed.

> This document is the master product and engineering specification. It describes the intended portfolio, not an already-built website. It also records which content and project claims are supported by the supplied materials and which require Omar's verification. Update this file as decisions and implementation progress evolve.

---

## 0. How to use this document

### The decision: phased delivery, not one-shot generation

Build a strong, small vertical slice first: an accessible homepage, a real interactive neural core, one seamless scroll transition and direct access to work. Then extend the same foundation. Do not generate the entire website in a single prompt. This project combines storytelling, a rendered 3D world, content and potentially AI; building everything together makes debugging, visual consistency, performance and verification unnecessarily difficult.

Each phase below has its own goal, bounded scope, deliverables, acceptance criteria and review checkpoint. A phase may take more than one development session. If it becomes too large, split it without changing its user-facing contract. The 3D spine and ordinary HTML site must always be independently usable.

- Read this entire file and existing repository instructions before implementation.
- Work on a feature branch for one phase. Inspect existing work; do not re-scaffold a working repository.
- Make a short implementation plan; clarify any blocker or owner decision before irreversible work.
- Build only the selected phase. Implement actual interactions, not visual mockups shown as working features.
- Run and document the checks specified for that phase. Review screenshots at desktop and mobile sizes.
- Update the status ledger, screenshots or test evidence and decisions. Report anything mocked, untested, deferred or uncertain.
- Stop for Omar's review. Merge only when the phase acceptance criteria are satisfied or Omar explicitly accepts named exceptions.
- No personal medical records, credentials, private project code, private client information or unapproved photos enter the public repository or public site.

**Use this as the source of truth.** Separate design references, asset files, content data and detailed technical decisions into focused documents inside the portfolio repository. Do not duplicate or copy the full private app specifications into public code.

### 0.1 Decision vocabulary

| State | Meaning |
| --- | --- |
| Agreed | Omar approved the creative and product direction in our discussion. |
| Recommended | A proposed implementation choice; may change after a prototype or owner review. |
| Documented | Supported by a supplied résumé, a project plan, or Omar's own account. This does not establish code execution or production use. |
| Verify | Needs owner confirmation, code/demo evidence, approval or updated project details before publishing. |
| Deferred | A useful extension that is not needed for initial release. |

---

## 1. Product vision and audience

The Digital Mind is an original, immersive portfolio that lets visitors explore the mind, work, values and life journey of a software engineer, product builder and cancer survivor. It is not a standard résumé template with a decorative 3D background. The central living neural network is both a visual metaphor and a navigable representation of relationships between knowledge, experience, projects and purpose.

Omar's professional identity and technical evidence must remain easy to find. His life experience is not a spectacle or a substitute for professional competence. The site tells a human story while demonstrating the ability to build thoughtful, technically sophisticated products.

### 1.1 Intended reaction

| Visitor time | Minimum result |
| --- | --- |
| First 5 seconds | A memorable visual, clear name and role; the site feels distinctive. |
| First 30 seconds | Understand his capabilities; reach selected work, résumé and contact immediately. |
| Around 3 minutes | Understand the connection between curiosity, resilience and purpose. |
| Around 5 minutes | Explore a project architecture or the mind graph; feel motivated to connect. |

Primary audiences: recruiters and hiring managers, potential collaborators/clients, founders, software engineers and creative technologists.

Desired impression, in Omar's words: visitors should feel they have discovered a strong, smart, resilient person on his hero's journey. The narrative is ongoing rather than a claim that recovery or personal growth is finished.

### 1.2 Brand pillars and purpose

| Pillar | Meaning | Visual motif |
| --- | --- | --- |
| Curiosity | The impulse to understand how things work and turn ideas into reality. | Ice-blue signals; expanding connections. |
| Resilience | What shaped him through unexpected adversity. | Connections quiet, separate, then reconnect. |
| Purpose | The desire to use technology to make a meaningful difference to people. | Warm amber pathways integrated into the original network. |

Project values: **Empathy** (Alongside), **Understanding** (Rupo), **Connection** (Territory).

Professional positioning: **A software engineer building technology around human needs.** Commercial engineering, AI and product work belong together in this identity.

### 1.3 Design principles

1. Curiosity earns attention; evidence earns respect; genuine storytelling earns trust.
2. One consistent visual world instead of unrelated animated scenes or glowing technology logos.
3. Every important 3D node has meaningful content or a relationship. Decorative particles must never masquerade as controls.
4. Work, experience, résumé and contact are directly accessible from every major view.
5. Prefer a small number of exceptionally polished interactions over dozens of shallow demos.
6. Progressive enhancement: the full portfolio works without animation, WebGL or AI.
7. Compassionate, evidence-based presentation. Do not imply medical advice, clinical validation, user outcomes, employer endorsement or completed functionality without evidence.
8. No default sound, scroll hijacking, long compulsory intros, dramatic medical effects, fake loading counters or decorative text that adds no information.

### 1.4 Scope and releases

**Release 1 (portfolio launch):** homepage with cinematic neural core, complete accessible HTML navigation and narrative, professional experience and validated skills, featured project case studies, approved survivor story and photos (or text-only if photos are not ready), explorable mind graph, recruiter mode, contact/résumé, robust fallbacks, SEO and production quality.

**Release 1.1 (signature demonstrations):** one or more thoroughly tested interactive engineering demos, starting with Territory's synthetic map simulation; additional project visual worlds; 'Ask My Mind' if evidence, cost, privacy and security gates pass.

**Release 2 (enhancements):** richer scene choreography, optional soundscape, more playground experiments, owner-approved public development activity, additional completed projects and case studies. These are not reasons to delay a usable release.

---

## 2. Content, personal narrative and sources

### 2.1 Owner-provided facts and draft voice

Omar explained that he has always been curious, and software showed him that curiosity could come to life. His will to help people going through a similar experience kept him motivated during treatment. His perspective changed: he is now less focused on chasing a career and more focused on making a real difference. He wants to help people in life. He is open to using real photographs from his cancer journey.

Draft brand statement, for owner approval before publication:

> I've always been curious about how things work. Software engineering gave me the ability to turn that curiosity into something real.
>
> My journey through cancer changed how I think about success. Today, I want to build things that make a meaningful difference in people's lives.
>
> Through engineering, creativity and lived experience, I'm exploring how technology can help us understand ourselves, support one another and live better.

Public display name: **Omar Salauddin**. Use the full legal/professional name in the actual résumé as supplied or updated. Location: Adelaide, South Australia, Australia (can be shown if Omar approves). Draft hero role line: **Software Engineer · Product Builder · Cancer Survivor**. Use the tagline in the hero, not repeated as filler throughout the site.

Confirm the final wording of the medical story and all dates. Omar has described a diagnosis of T-cell acute lymphoblastic leukaemia on 27 June 2024 and completion of maintenance chemotherapy in August 2026. These are candidate milestones for the owner's approval, not permission to publish his complete medical history. Do not make prognosis, cure or clinical-status claims. Public disclosure of serious illness can expose the owner to unintended attention or recruitment bias; give Omar explicit approval over which details are searchable, shared with the AI and published in the story.

### 2.2 Professional background — résumé snapshot

The supplied résumé is titled `2025 Omar Resume(Software Engineer).pdf`. It provides the following experience; the latest role still says “Present” and must be updated before publication.

| Period in source | Role / organisation | Content angle supported by résumé |
| --- | --- | --- |
| Jul 2017 – Feb 2018 | Diploma of Information Technology, La Trobe University | Foundations. |
| Mar 2018 – Oct 2020 | Bachelor of Information Technology, Software Technology major, La Trobe University | Learning to turn ideas into software. |
| Nov 2019 – Feb 2021 | Desktop Support Engineer, Hewlett-Packard Enterprise, Sydney | Support, networks, remote access, asset management, scripting, incident communication. |
| Feb 2021 – Apr 2022 | Technical Business Analyst, APCD; CBA Digital Payment Dashboards client work | Payments process mapping, requirements, Kanban, UAT, integration coordination, workflows and ETL design. |
| Apr 2022 – Oct 2022 | System Engineer, DXC contract; SA Health client | Endpoint deployment, imaging, user administration, infrastructure and support. |
| Nov 2022 – end date to confirm | Software Developer, Aptus Business Solutions, South Australia | Backend systems, REST APIs, SQL/TSQL, database design, C# WinForms, .NET, EF, application integrations, legacy maintenance, security and SDLC. |

Avoid implying direct employment by CBA or SA Health. Company names can appear as text when approved; use no company logos or internal material without appropriate permission. Do not publish unsupported metrics. Earlier conversations described additional commercial work involving Sage ERP, payroll/API integrations, Azure OpenAI, LangChain, Marvin, Asito, MCP, agent permissions, SQL, CI/CD, Docker and infrastructure. Treat those as candidate supplemental achievements; confirm role, contribution, details and what may be shared. A confidential architecture can be represented only by owner-approved abstract diagrams rather than actual client code or data.

University projects from résumé: Data Center Monitoring System (team project using Spring Boot, registration/login, notifications and catalogue), Android Tic-Tac-Toe (minimax). Optional archive content, not primary featured work.

Personal interests from résumé (optional About only): hiking, rock climbing and music production using FL Studio. Include only if still accurate and helpful; they are not required for launch.

### 2.3 Proof and publication rules

- Professional claims: extract verified résumé details and owner-confirmed examples; avoid inflated seniority, arbitrary years-of-experience numbers or invented results.
- Application claims: clearly label “in development”, “implemented per project plan”, “prototype/demo”, “planned”, “completed” or “released” based on evidence. An item checked in a project document is documentation, not an independent source-code review, device test or public launch.
- Collect one evidence record per substantive claim: source, owner approval, implementation status, screenshot/demo if relevant, last verified date, permission to publish.
- Public health examples: synthetic/fictitious data only; no screenshots containing actual patient records, personal routes, medication details from real users, identifiable test subjects or staff.
- Real owner photos: collect only the selected images; confirm personal comfort, third-party consent or redact/crop people, badges, document text, addresses and clinical labels. Strip EXIF/geolocation from derived public copies. Do not modify originals. Add captions, dates if approved, and useful alt text. No treatment photographs in social previews by default. Provide an optional expandable gallery and a clear warning before particularly sensitive images if needed.
- Treat résumé PDF as a separate release asset. Review phone/email, old employment dates, metadata, links and formatting before publishing. Never expose personal contact details simply because they were in the uploaded CV.
- Keep a private evidence register outside public deployment; public content contains only approved wording/links/assets. A draft must not become accessible by guessing an unpublished slug.

### 2.4 Source register (private working inputs)

| Source | Relevant material |
| --- | --- |
| Omar's portfolio discussion | Approved Digital Mind concept, Living Core + Neural Universe, desired impact, three pillars, willingness to include photos, five project links. |
| `2025 Omar Resume(Software Engineer).pdf` | Name, education, employment history, existing technical experience. Aptus end date and résumé revision need confirmation. |
| Alongside — `project_plan.md` | Initial cancer brief and later §17 expansion; milestones 1–3 documented as built 11 Dec 2026; phases A/A2/B/C/D. |
| Rupo — `PROJECT.md` (Rupo document, not this portfolio spec) | Product, privacy boundaries, local-first stack, phase checklist. Version dated 12 Dec 2026. |
| Territory — `PROJECT(1).md` | Product, H3/geospatial architecture, alpha iterations, phase 32 explicitly documented as built with checks open, phase 37 tasks open. Draft 2 Dec 2026 with updates through 15 Dec. |
| Clocktower and Emotional Receipts | Private repo URLs and prior discussion; plans and current implementation evidence pending. |

The private repositories have not been inspected. Keep these inputs in a private planning location; this specification is a private working document until personal disclosures and private-repo details are removed/approved.

---

## 3. Narrative and site map

**Approved Phase 04 sequence.** The seven states in [ADR 0004](docs/decisions/0004-cinematic-chapters.md) govern the current homepage. The nine-part editorial outline below remains planning context for later content decisions. The two additional stops do not add cinematic states or authorize disclosure.

Work is introduced after the personal story for the emotional narrative, but visitors must never have to follow that order to reach it. Use normal accessible HTML headings and actual routes/anchors. Chapter numbers are planning labels.

| Chapter / anchor | Purpose | 3D state | Content and CTA |
| --- | --- | --- | --- |
| 00 / `#home` — Consciousness | Establish identity immediately. | Fine particles assemble into the Living Core; ice-blue pathways breathe subtly. | Name, role, tagline; View my work, Explore my mind; résumé in nav. |
| 01 / `#curiosity` — Curiosity | Why software appealed to Omar. | Camera approaches an illuminated node; connected pathways expand. | Short first-person origin and values. |
| 02 / `#experience` — The Architect | Prove professional evolution and technical competence. | Core reveals interconnected career and skill clusters. | Chronological experience; relevant evidence; selected technical domains. |
| 03 / `#story` — The Interruption | Human perspective: cancer diagnosis and interruption. | Movement becomes quiet; blue connections gently drift apart, never a violent visual. | Approved milestone, reflective copy, optional real photos, continue/skip. |
| 04 / `#purpose` — The Reconnection | Explain how adversity changed his ambitions. | Gold pathways reconnect the network, while some blue connections remain. | Purpose statement and bridge to Alongside. |
| 05 / `#work` — Creations | Showcase engineering evidence. | Three distinct graph branches lead to project worlds. | Alongside, Rupo, Territory; additional completed apps after review. |
| 06 / `/mind` — Explore My Mind | Free exploration of the knowledge graph. | Camera pulls out to an interactive network with distinct clusters. | Click or keyboard-select nodes; show related paths and detail panel; list view. |
| 07 / `/playground` — The Playground | Make engineering visible through experiments. | Isolated demo canvases on demand, not simultaneous heavy renders. | Interactive algorithms/shaders/architecture, with explanation and reset. |
| 08 / `#contact` — Becoming | Show ambition and make connection easy. | Reassembled blue-and-gold core, relaxed and complete. | “Still curious. Still creating. Still becoming.” Contact, LinkedIn, GitHub, résumé. |

Chapter 03–04 must not be a compulsory emotional experience for recruiters. Include a direct Work link at the top and a discreet way past the personal chapter. Avoid dramatizing hospitals, suffering or faux medical readings. Use the genuine photographs as memory fragments within an editorial HTML gallery, not rendered textures containing sensitive details.

### 3.1 Draft copy (review as a whole; do not automatically publish)

**Hero:**  
Omar Salauddin  
Software Engineer · Product Builder · Cancer Survivor  
Driven by curiosity. Shaped by adversity. Guided by purpose.

**Curiosity:** “I've always been curious about how things work. Software showed me that curiosity could become something real. An idea can become an application. A question can become a solution. A line of code can make someone's life a little better.”

**The Architect:** “From supporting people and infrastructure to understanding business problems and building software, each stage taught me a different way to turn complexity into solutions.”

**The Interruption:** “In June 2024, life presented me with a problem I couldn't solve with code. I was diagnosed with acute lymphoblastic leukaemia.” Candidate date and more-specific diagnosis may appear only after approval. Avoid inventing scenes, emotions or quotes.

**The Reconnection:** “What kept me going was the will to help people navigating experiences like mine. My curiosity hasn't changed. My purpose has.” Follow with owner-approved recovery milestones; connect the story to Alongside and other humane product ideas.

**Creations:** “I build technology around human needs.” Project descriptions should explain their distinct problems, not repeat this tagline.

**Becoming:** “I'm still curious. Still creating. Still becoming. The next chapter is just beginning. Let's build something that matters.”

These are editorial drafts inspired by Omar's words, not attributed literal quotations unless he approves.

### 3.2 Routes and navigation

| Route | Function |
| --- | --- |
| `/` | Full cinematic story with real HTML content and links. |
| `/work` | Direct, filterable work index; visible project status and case study links. |
| `/work/[slug]` | Deep-linkable case study with static/accessible architecture and optional interactive demo. |
| `/mind` | Explore My Mind: 3D knowledge graph + equivalent list/detail view. |
| `/story` | Optional extended approved survivor story and gallery; implement only once material ready. |
| `/playground` | Engineering demos and experiments; do not publish empty or dead links. |
| `/recruiter` | Fast, concise, HTML-only professional résumé view using same data. |
| `/privacy` | Explain any analytics, contact handling or AI conversation processing actually enabled. |

Header: name/wordmark → Home; Work; Experience; My Story; Explore My Mind; Contact; Resume. Adapt into an accessible menu on narrow screens. **Recruiter view** is a persistent, discoverable alternative, not a hidden toggle. Reserve “Ask My Mind” until real functionality exists. Controls for reduced motion/experience mode must be visible and persist locally; no tracking cookies required. Deep links, hash changes, browser back/forward and initial navigation must work without running the 3D scene.

---

## 4. Art direction and design system

### 4.1 Signature visual: Living Core + Neural Universe

Agreed hybrid: a recognizable abstract neural sculpture on the homepage and a freely explorable universe of meaningful connected nodes on the mind page. The core is not a literal anatomical brain and does not simulate biological brain activity. It is a bespoke computational sculpture.

- Near-black, expansive environment; luminous ice-blue nodes and fine connections. Avoid a neon-purple cyberpunk aesthetic.
- Particle density and geometry should feel organic and intentional, with focal depth and pockets of negative space.
- Thin warm amber lines progressively appear as the journey reveals purpose. Gold is a meaningful visual cue, never the sole carrier of information.
- Movement is slow and deliberate: subtle breathing, controlled camera easing, gentle pointer parallax on desktop only, intentional focus transitions.
- The core can separate into clusters or quiet during the personal story; then resolves into an evolved form, not a literal “broken person” visual.
- Compose the hero so text remains legible at every screen width; core occupies the opposite side or background with a contrast veil. Reserve appropriate visual space rather than layering unreadable text on bright particles.
- Build the original 3D graphic procedurally using particles, instancing and GLSL shaders. Use original owner-provided screenshots/photos, original design assets and appropriately licensed illustrations when needed. No copied reference-site layouts or proprietary game artwork.
- Use optional ambient sound only as a separate opt-in enhancement with visible mute/pause; do not autoplay audio.

### 4.2 Suggested initial tokens (design prototype will validate)

| Role | Token | Value |
| --- | --- | --- |
| Canvas background | `--bg` | `#080B12` |
| Alternate surface | `--surface` | `#101722` |
| Primary text | `--text` | `#F3F5F7` |
| Secondary text | `--muted` | `#A9B5C6` |
| Curiosity, graphics | `--ice` | `#76DBFF` |
| Purpose, graphics | `--amber` | `#E8B76B` |
| Subtle border | `--border` | `#263343` |
| Focus ring | `--focus` | `#A6E6FF` |

These are proposed starting values, not a final visual identity. Test actual contrast on backgrounds and overlays. Use dark text on light filled CTA buttons where it improves contrast. Provide named categories, shapes and labels as well as colour. Typography: premium, editorial geometric sans for titles; highly readable sans for body; small monospaced labels only where meaningful for code or architecture. Select and approve actual fonts in Phase 1; prefer local or self-hosted font files with confirmed licence. Establish type scale using fluid clamp sizing with readable line lengths and responsive layouts; no essential microtext. Buttons must have visible hover/focus/active states and adequate target size.

### 4.3 Desktop/mobile design

Desktop: immersive core + clear two-column editorial layout, spacious content blocks and pinned visual moments only where natural scrolling remains usable. Project cards should be editorial, with large genuine screenshots, status, a concise problem statement, technical links and distinct visual treatments. Avoid dashboard-design clutter.

Mobile: prioritize the name, role, work CTA and readable content; use smaller particle budgets, no pointer-based interactions, native touch and standard document scroll. Recompose instead of squeezing desktop. Case study architecture can switch to a step-by-step diagram or text. Graph details become a bottom sheet or inline panel, accessible to keyboard and screen readers. Do not require device orientation changes.

Recruiter view: single-column or compact two-column normal page, clear work/experience/skills, no GPU-dependent visuals, story optional. Include print styling and a validated resume download when ready. It must be equivalent in factual information to the cinematic experience.

---

## 5. Project portfolio specification

### 5.1 Shared case study template

Every public case study uses the same underlying content model while having an individual presentation:

1. Name, tagline, status and last updated; context and Omar's actual role/contribution.
2. Human problem and product motivation.
3. Solution, screenshots and concise user journey; indicate synthetic/demo content.
4. Features divided into implemented/documented, planned and deferred where helpful.
5. Architecture diagram (components, data flow, boundaries and important decisions).
6. “Behind the build”: a concrete challenge, alternatives/trade-off, chosen approach, tests or observed outcome; no invented evidence.
7. Privacy, accessibility and reliability where pertinent.
8. Current state and next milestone. Intended impact is not measured impact.
9. Public demo/GitHub links only if verified and accessible; external links get descriptive labels. If a repo remains private, state “Private repository — case study available” rather than leaving a broken public GitHub button.
10. Related skills, experience, values and projects, navigable via graph.

### 5.2 Alongside — Empathy / Human-centred care technology

- **Repository (private):** https://github.com/omarhridoy/alongside-app
- **Origin:** Omar's lived experience made it difficult to retain medical conversations, understand reports, eat/move well and coordinate support during cancer treatment.
- **Initial tagline:** Clarity and support through cancer treatment.
- **Broader approved product direction:** Alongside you, whatever the journey.
- **Portfolio headline:** Built from experience. Designed for those who come after me.
- **Current work:** Active development. The original brief says concept; §17 dated 11 December reports milestones 1–3 built on the accounts/sync branch. Treat as a documented prototype, not a clinically reviewed or launched app. Verify current branch/screens and actual completed phases.
- **Product:** A calm companion that helps people and their chosen care circles organise day-to-day care. The original cancer pack remains central to its origin, while the newer plan extends the core to different health/care journeys. Four app tabs in latest plan: Today, My care, Wellbeing, Support.

| Capability | Status as supported by plan |
| --- | --- |
| Personal care plan, day/timeline, appointments, round notes, report library, optional wellbeing/check-ins, stories and practical support | Foundational prototype areas described; confirm which are implemented and which use synthetic/demo data. |
| Patient-entered versus confirmed vs reference plan | Foundational product rule; visually demonstrate provenance and permission boundaries if verified. |
| Accounts, sync, caregiver invitation and permission controls | Milestone 3 reported built; confirm actual auth/storage and revocation behaviour with demonstration. |
| Journey packs (Cancer, Pregnancy, Long-term condition, Recovering from surgery, Caring for an older parent, Something else) | Planned phases A/A2 in newer direction; verify current progress. |
| Sprout animated companion and milestone path | Planned phase B; SVG/Reanimated animation with reduced-motion support. |
| Reaching your circle via a phone-native text/WhatsApp/call/email flow | Planned phase C. |
| Consent-based AI helper: draft capture, language explanations, messages and visit prep | Planned phase D; off by default, user reviews drafts; no autonomous medical advice. |

Engineering evidence candidates: Expo/React Native/TypeScript, Expo Router, reducer/domain safety and permission logic, persisted-state migrations, Supabase auth and sync, SVG/Reanimated, typed journey-pack configuration, unit tests, privacy-aware notifications, source provenance and privacy boundaries. Supabase Edge Functions + Claude helper are **future/pending verification**; do not present them as currently operating.

Proposed architecture illustration:

```text
Patient / chosen supporter
        │
Expo app — Today / My care / Wellbeing / Support
        │
Domain layer ── reference content vs. personal care plan
        │        permissions, state restoration, audit/provenance
        ├── Device-only data/settings
        └── Auth + sync (Supabase; verify deployed configuration)
                  └── Optional future AI drafts (consent, review, no advice)
```

**3D world: The Human Heart.** Warm amber paths spanning a patient node and their care circle, with an approved screenshot of Today and optional permission/plan-provenance demonstration. Use a synthetic patient journey, never a real report or dose. A simple interactive access-boundary diagram is safer and more meaningful than a clinical assistant demo. No clinical validation or partner endorsement implied. Feature this as the bridge between The Reconnection and Creations.

### 5.3 Rupo — Understanding / Treatment-companion technology

- **Repository (private):** https://github.com/omarhridoy/rupo
- **Tagline:** Become more you. Your personal health and wellness companion.
- **Portfolio headline:** Bringing clarity to a complex health journey.
- **Product:** Cross-platform personal record for people using prescribed GLP-1 medication. Tracks prescribed plan, dose history, symptoms/check-ins, body measures, nutrition, medicine cabinet and shareable reports designed for care-team conversations. Record and display, never diagnose or advise treatment.
- **Market plan:** Australian closed beta first; Australia and US later. Planned release tiers not yet confirmed live.
- **Current work:** Active development; checklist reports many features complete but release and device-verification gates remain. The plan does not prove actual app store availability or real-world outcomes.

Documented implementation evidence candidates (confirm with owner/repo/demo):
- Phase 1–6 checked: strict TypeScript Expo shell, design system and CI, SQLite repositories and migrations, schedule engine with timezone/DST tests, onboarding, dose/inventory and symptom/measurement/check-in flows, treatment timeline and dose ring.
- Phase 7 reports sign-in, local-first sync/encryption, export/delete, backup/restore and CSV import with preview/undo checked, but AU/US Supabase projects and RLS setup remain unchecked. Do not claim production regional hosting or a validated sync deployment.
- Phases 8–10 report reports, expiring/revocable links, RevenueCat entitlements, health integrations, encrypted photos and widgets checked; verify actual device and service behaviour.
- Phase 11 records accessibility and performance checks still open; Phase 12 closed testing/TestFlight open.
- Phases 13–15 report body silhouette, editable AI meal estimate and weekly recap tasks checked; verify production model/service configuration and actual functionality.

Planned/recorded stack: Expo, TypeScript, Expo Router, SQLite local-first, Supabase (Postgres/Auth/Storage/Edge Functions; region and policies to verify), RevenueCat, Reanimated, SVG or Skia, HealthKit/Health Connect, Expo Notifications/Print/Image/SecureStore, Jest/CI, privacy-filtered telemetry. Validate exact selected libraries before naming them as implemented.

Proposed architecture illustration:

```text
Mobile UI / native permissions / optional health imports
             │
 Local typed repositories + SQLite (source of truth)
             ├── Pure schedule engine; unit tests
             ├── Logging, treatment ribbon, inventory
             ├── On-device reports/export and backup
             └── Optional sync → Supabase → scoped expiring report snapshot
                                │
                                └── Entitlements and rate-limited services
```

**3D world: The Intelligent System.** Cool teal-blue abstract data ribbon, dose-event ring and timeline of synthetic events. Visitors can scrub sample events to see how a recorded plan change relates to logged data, and inspect the local-first architecture. Keep this a data-visualisation demo, not a dosing tool; avoid weight-loss predictions, medication calculations, clinical claims, presented health targets or collection of visitor health data. Include label “Illustrative sample data”.

### 5.4 Territory — Connection / Geospatial and social engineering

- **Repository (private):** https://github.com/omarhridoy/territory-app
- **Tagline:** Move together, take ground together, and meet your people.
- **Portfolio headline:** Turning everyday movement into meaningful human connections.
- **Product:** Local walking, running and cycling groups, GPS activity recording, separate territory leagues, group events and gamified ways to form connections. Walking and mobility-aid participation are first-class; no speed rewards. Pilot concept: Adelaide, Australia.
- **Current work:** Active development / documented alpha iteration. The project document has extensive checked items, alpha fixes, and explicitly records Phase 32 built on 10 Dec 2026 with device checks/screenshots/art still open; Phase 37 guided onboarding tasks are unchecked. Verify latest completed phase, tester scope, exact deployed stack, and public-release status.

Core planned/documented capabilities:
- Crews, events/RSVP, accounts, privacy settings; friendly takeover nudges, consent-based friendships/chat, reporting and moderation.
- Background/offline GPS capture, activity validation, optional native workout imports and privacy-zone route trimming.
- Separate activity leagues, H3 hex grid, path-buffer neutral-cell capture, closed-loop rival-cell capture, caps/protection/decay and atomic ownership history updates.
- Configurable ranks/XP, leaderboards and progression, optional steps/challenges and sharing. Later/expanded roadmap includes cycling, dog-walking league, onboarding practice board, OTA updates and premium features; verify what is active before listing.
- No public raw routes/live location and no speed competition; moderation and public launch gates remain owner-verified.

Architecture and technical evidence candidates: Expo/React Native/TypeScript, MapLibre (map repair notes reference MapLibre; SDK choice was originally MapLibre or Mapbox), H3 spatial indexing, GeoJSON, Postgres/PostGIS, Supabase Auth/Realtime/Storage/Edge Functions and processing queue, transactional territory ownership, offline-first recording/upload, deduplication/validation, native health integrations, APNs/FCM push, EAS Update and synthetic test fixtures. H3/PostGIS/queue are architecture described by plan, not verified live operation.

Proposed architecture illustration:

```text
Expo mobile app / offline recording
        │ upload activity (not public raw GPS)
        ▼
Supabase API ── Auth / crews / events / social
        │
        ▼
Processing queue → validate → identify league → H3 cells / loop
                                            │
                                            ▼
                                  Postgres + PostGIS
                                  atomic ownership + history
                                            │
                               privacy-filtered map / opted-in notifications
```

**3D world: The Connected World.** A miniature fictional city/grid with z-depth, hex cells and animated route. Candidate flagship playground simulation: user selects a predetermined walk path or draws a small synthetic loop; passing through neutral cells claims them, passing through rival cells does not, and closing a valid loop claims eligible cells. Protected cells remain unchanged. Visualize before/after state, explain the algorithm, reset, support keyboard buttons for preset paths. No real locations, tracking permissions, external map services or user data. Use original abstract geometry and a pure deterministic toy implementation; label it as an illustrative algorithm demo, not the live Territory engine, unless verified against the real implementation.

### 5.5 Additional projects (pending evidence)

| Project | Repo (private) | Initial positioning and open information |
| --- | --- | --- |
| Clocktower Companion | https://github.com/omarhridoy/clocktower-app | Prior discussion: Storyteller companion with real-time session management, digital player circle, lifecycle states and tooling; React/Vite + TypeScript and Firebase described. Confirm actual scope, implementation, release status and feature evidence. Demonstrate generic original social-deduction tooling and owner-approved screenshots; do not reproduce specific existing game assets, scripts, character text or levels. |
| Emotional Receipts | https://github.com/omarhridoy/emotional-receipts-next | Name and URL only are confirmed here. Request the project plan, motivation, role, screenshots, stack and implementation status. Do not infer functionality merely from the name or repository suffix. |

Omar said these projects include work he has already finished. Confirm completion status specifically for each. Do not publish placeholder cards for missing details: omit until reviewed, then integrate with the same graph and case-study schema. Professional AI and enterprise work (Marvin, Asito, Sage integrations, MCP work) may receive additional approved abstract case studies where permissions allow; currently no detailed public evidence packet has been supplied.

---

## 6. Skills and credibility model

Do not use skill bars, percentages, broad “expert” claims or arbitrary ratings. A skill is valuable when selecting it reveals a related project, role, or concrete demonstration. Keep the conventional professional foundation visible even as the new product-engineering direction expands.

| Cluster | Established résumé / prior experience candidates | New evidence from current app plans to validate |
| --- | --- | --- |
| Backend | C#, .NET Framework/Core, ASP.NET Core/Web Forms, REST, Node.js, Python, Java, legacy VB6/VBA | Edge Functions, typed repositories, queue-based jobs, modular domain logic |
| Frontend | React, JavaScript/TypeScript, HTML/CSS/Razor, Vue, Alpine, Blazor and Next.js (prior work) | Complex timelines, interactive visualisations and design-system implementation |
| Mobile | University Android project; React Native/Firebase/Expo from prior projects | Expo Router, React Native, Reanimated, SVG/Skia, background recording, notifications, widgets, EAS, HealthKit/Health Connect |
| Data | SQL/TSQL, SQL Server, MySQL, Oracle, SQLite, Entity Framework; PostgreSQL/Firestore from prior discussions | Local-first SQLite, migrations, Postgres/Supabase, sync conflicts, optional encrypted file sync, import deduplication |
| Geospatial | New project domain | H3, PostGIS, MapLibre/GeoJSON, GPS processing, spatial queries, loop capture, privacy zones, activity validation |
| AI | Azure OpenAI, LangChain, LLM integration, topic modelling, MCP and agent access work (owner verification) | AI drafts and consent boundaries, structured approved retrieval, vision estimates, AI feature rate limits (confirm which exist) |
| Security/privacy | Security and API work, Git/SDLC; infrastructure/user admin | RLS/access control, revocable scoped links, granular permissions, encryption, no sensitive telemetry, moderation design |
| Infrastructure/DevOps | Git, Visual Studio, VS Code, SCCM, Azure, CI/CD; prior AWS, Docker, Bamboo, CloudFormation, Vault | GitHub Actions, EAS delivery, managed backend, monitoring and release gates |
| Product and design | Business analysis, process mapping, requirements, UAT, Kanban, stakeholder coordination | Product strategy, phased delivery, acceptance criteria, entitlement logic, subscriptions, privacy-by-design, accessible UX, pilot planning |
| Creative engineering | Portfolio implementation is the proof | Three.js, React Three Fiber, WebGL, GLSL, scroll choreography, interactive knowledge graph, GPU optimisation. Claim only once demonstrated. |

Keep public filters concise: full-stack, AI, mobile, data & geospatial, cloud, product & UX, creative engineering. Record each skill as documented/approved/applied/planned with relationship(s). Confirm all newly added technologies by a specific project demo, relevant code evidence or owner's explanation. Do not claim years of experience from a dependency list.

---

## 7. Explore My Mind — interactive graph (signature feature)

### 7.1 Graph ontology and relationships

A curated data-driven graph, not a random “brain” animation. Six major clusters:

1. **Knowledge:** technical disciplines and applied skills.
2. **Experience:** education, roles, contributions and career lessons.
3. **Creations:** active and completed projects, approved case studies and demos.
4. **Memories:** approved personal milestones and optional photographs.
5. **Values:** curiosity, resilience, empathy, understanding, connection and purpose.
6. **Future:** goals, ambitions and clearly labelled work in progress.

Central node = Omar. Key relationship examples:
- Omar → values → Curiosity.
- Curiosity → motivates → Engineering.
- Aptus → demonstrates → C#/.NET, SQL, APIs (specific approved evidence).
- Diagnosis → part_of → personal journey; survivor story → shaped → Purpose.
- Purpose → motivates → Alongside; Alongside → embodies → Empathy.
- Rupo → embodies → Understanding; Rupo → uses → SQLite (after owner approval).
- Territory → embodies → Connection; Territory → designed_with → H3/PostGIS (status documented until validated).
- Each project → links_to → case study; each skill → related_to → relevant evidence.
- Future → explores → creative engineering and human-centred products.

Avoid connecting nodes solely because they share a keyword. The path from cancer experience ⇒ desire to help ⇒ Alongside ⇒ privacy/permission/sync architecture illustrates what this experience means. Use semantic relationships and display a plain-language explanation (e.g. “This project uses…” or “This experience inspired…”).

### 7.2 Interaction requirements

| ID | Requirement |
| --- | --- |
| MIND-01 | Enter via header or explicit link with clear instructions for orbit/pan/zoom when applicable. |
| MIND-02 | Graph has a stable curated layout with cluster distinction and meaningful edges; no chaotic physics on initial load. |
| MIND-03 | Hover (pointer) and focus (keyboard/list) preview node; click/tap/Enter opens detail, highlights related nodes and incident connections. |
| MIND-04 | Details show title, concise description, relationships, supporting evidence/status and links to real content. |
| MIND-05 | Search/filter by name or cluster; results are normal keyboard-operable controls; selection updates the graph and side panel. |
| MIND-06 | Selecting related nodes is navigable; reset view, clear filters, return home. Optional URL state via stable node ID enables deep links; browser back/forward works. |
| MIND-07 | Isolate selected paths; lower unrelated geometry and glow, preserve context and accessible control state. |
| MIND-08 | Offer an equivalent HTML list grouped by cluster; users can navigate every published node/relationship without canvas, motion or mouse. |
| MIND-09 | Touch supports orbit/select without trapping page scroll; zoom buttons and reset available; avoid gesture conflicts. |
| MIND-10 | Only published/approved data can be included in any client bundle or AI retrieval index; absent projects or sensitive milestones must not leak via node metadata. |

Suggested data models (adapt after stack discovery):

```ts
type ContentState = 'draft' | 'approved' | 'archived'
type EvidenceStatus = 'documented' | 'owner-verified' | 'demonstrated' | 'planned'
type Cluster = 'knowledge' | 'experience' | 'creations' | 'memories' | 'values' | 'future'

interface MindNode {
  id: string; cluster: Cluster
  title: string; summary: string
  contentState: ContentState
  evidenceStatus?: EvidenceStatus
  href?: string
  tags: string[]
  position?: [number, number, number]
  relatedContentIds: string[]
}

interface MindEdge {
  id: string; from: string; to: string
  relation: 'motivates' | 'uses' | 'designed_with' | 'demonstrates' |
    'shaped' | 'embodies' | 'part_of' | 'related_to'
  explanation: string
}

interface ProjectContent {
  slug: string; title: string; tagline: string; summary: string
  state: ContentState
  status: 'in-development' | 'prototype' | 'completed' | 'released'
  lastVerified?: string; contribution: string
  features: { title: string; status: EvidenceStatus; details: string }[]
  skillIds: string[]; valueIds: string[]
  assets: { src: string; alt: string; caption?: string; kind: 'screenshot' | 'photo' | 'diagram' }[]
  publicRepoUrl?: string; publicDemoUrl?: string
}
```

Implement schema validation at build time (e.g. Zod or equivalent): unique IDs/slugs, no dangling or duplicate edges, allowed status values, approved links/assets, no published nodes referencing unpublished content. Drafts are stored separately from generated public artifacts. Use a deterministic seeded layout or manually curated cluster anchors with local offsets; reserve meaningful node positions across sessions. Add labels only for key/focused nodes; screen-space occlusion and density rules prevent clutter.

### 7.3 Rendering and visual language

Semantic nodes are small, stable set separate from decorative particles. Use instancing or Points for decorative fields; selectable nodes can use an efficient instanced raycast or a small number of semantic meshes. Labels and details belong in HTML outside the canvas to remain accessible and avoid unnecessary draw calls. Curved edges/pulses only when needed; selected path has bright accents and a written explanation. Bilateral category markers/shape/text distinguish clusters beyond colour.

---

## 8. 3D system and scroll choreography

### 8.1 Core technical direction

- Three.js through React Three Fiber; WebGL primary. “3GL” in the discussion is interpreted as GLSL for shaders alongside WebGL rendering. WebGPU is not needed for release one; evaluate later only with a concrete benefit.
- A persistent canvas on the cinematic home route; share the scene/data primitives but load mind and case-study/demo canvases separately and only when entered. Do not keep multiple expensive canvases running simultaneously.
- Use Drei utilities where helpful and compatible. Start without heavy postprocessing; enable subtle bloom or depth effects only after profiling, making them quality-tier dependent.
- Shader-driven motion using a few uniforms and GPU interpolation (time, pointer, scroll state, transition progress, palette mix); avoid updating React state or reallocating arrays every frame.
- Stable procedural seed; maintain logical core geometry. Use point buffers/instanced meshes, fine line geometry and shared resources before exotic effects.
- All critical content and controls in server-rendered/static HTML; client-only 3D boundary with lazy loading, fallback image/visual and an error boundary.

### 8.2 State and scroll ownership

Use a data-driven chapter configuration with camera targets, palette, core form, visual intensity, cluster emphasis and fallback. GSAP ScrollTrigger is the recommended scroll orchestration tool; native scroll remains the source of progress. Start with native scroll, then consider Lenis only if a tested improvement justifies it; do not have multiple libraries drive the same scroll or camera value.

```text
Normal DOM sections / links
          │ IntersectionObserver + scroll progress
          ▼
chapter controller (single source of truth)
          ├── active chapter for navigation/accessibility
          └── target scene preset: camera, core, palette, edge emphasis
                      │
                interpolated uniforms & camera
                      ▼
              React Three Fiber scene
```

Prefer scroll position mapped to continuous progress, rather than a timeline that plays independently and lags after anchor jumps. Account for reverse scrolling, viewport resize, anchor navigation, tab visibility changes and initial deep links. Use eased interpolation clamped to target ranges; no motion if reduced-motion preference is set. Keep camera controls isolated to explicit Explore mode; don't prevent normal page navigation.

| Preset | Camera / motion | Core and lighting | Static fallback |
| --- | --- | --- | --- |
| Home | Wide three-quarter composition, subtle mouse influence | Dense blue core, breathing and faint peripheral field | Original hero still |
| Curiosity | Approach a focus node | Expanding nodes and fine ice-blue paths | Focused branch diagram |
| Architect | Track across grouped components | Structured clusters and selected professional nodes | Accessible career/skills visual |
| Interruption | Stable, slower movement | Dimmer connections, gently dispersed particles | Calm editorial story/photo |
| Reconnection | Gradual outward motion | Gold links integrate into blue structure | Combined blue-gold core |
| Creations | Focus outgoing branches one at a time | Project accents; related connections | Real project images/diagram |
| Becoming | Pull back into full composition | Balanced blue-gold network | Final core still |

Graph route begins at wide fitted network; focus target moves only when user selects a node and motion is allowed. Close/reset restores user context. Avoid disorienting camera spins. For any procedural transform, ensure selected positions do not drift away from accessible labels.

### 8.3 Quality and failure handling

Initial *budgets to benchmark*, not hardware guarantees: prototype desktop ~10k–30k decorative GPU points and mobile ~3k–8k; semantic graph far smaller. Keep pixel ratio capped (suggest 1.5 desktop and 1–1.25 constrained), low tier disables heavy glow, reduces lines, particles and ornament. Measure before increasing density. Reduce render work when effect is static, offscreen, backgrounded or route not active. Dispose created geometries, render targets and event listeners; test repeated route switches and WebGL context loss. Use a stable static fallback on context errors, unsupported hardware, user request or repeated low performance. No visible “enable WebGL to continue” blocker.

---

## 9. Recommended architecture and implementation conventions

### 9.1 Stack (baseline to validate in Phase 0)

| Layer | Proposed tool | Reason / rule |
| --- | --- | --- |
| App | Next.js App Router, strict TypeScript | Routing, server-rendered SEO/HTML, client-only visual islands. |
| Styling | Tailwind CSS + CSS custom properties | Consistent tokens and responsive editorial styling; use component CSS where clearer. |
| 3D | Three.js, @react-three/fiber, Drei | Original scene and shared graph rendering. |
| Shaders | GLSL (WebGL) | GPU-efficient particle morphing and signals. |
| Motion | GSAP + ScrollTrigger; native scrolling first | Carefully coordinated scroll presets. Lenis optional after measuring accessibility/feel. |
| State | React local state and Zustand only for cross-scene/shared UI state | Keep per-frame data in refs/uniforms, not global store. |
| Content | Typed JSON/TS + optional MDX for long editorial case studies | One source for recruiter view, project pages, graph and approved AI index. |
| Validation | Zod or equivalent | Build-time schemas, runtime input validation for APIs. |
| Tests | Vitest + React Testing Library; Playwright | Pure domain tests, UI and journey regression, accessibility tests (axe integrations). |
| Quality | ESLint, Prettier, TypeScript, GitHub Actions | Reproducible checks and lockfile. |
| Design/assets | Procedural geometry; Blender optional; optimized original photos/screenshots | Avoid dependency on huge pre-rendered scenes. |
| Deployment | Vercel or equivalent Next-compatible host; provider/domain confirm | Deploy accessible core first. |
| Optional AI backend | Next.js server route initially; FastAPI optional if separate Python service or richer retrieval demonstrably useful | Keep first release inexpensive and simple; no new backend until needed. |

Confirm compatible versions, framework licensing and current documentation when scaffolding; lock dependencies, pin Node LTS via version file, and verify Windows + CI compatibility. Do not hardcode speculative framework version numbers in this master spec. Use npm unless the new repo already establishes another package manager.

### 9.2 Directory layout (recommended)

```text
portfolio/
  PROJECT.md                  # master spec (private working repo unless sanitized)
  AGENTS.md                   # persistent Codex repo rules
  DESIGN.md                   # concise design brief and review criteria
  PROGRESS.md                 # phase status and acceptance log
  README.md                   # setup, commands, demo
  docs/
    decisions/                # short ADRs as choices are made
    phase-reports/            # check results and review notes
    design/                   # approved references, storyboards, tokens, reviews
  src/
    app/                      # routes, metadata, loading/error boundaries
      page.tsx
      work/[slug]/page.tsx
      mind/page.tsx
      recruiter/page.tsx
      playground/page.tsx
      story/page.tsx
      privacy/page.tsx
    components/
      layout/                 # navigation, footer, mode controls
      sections/               # HTML story chapters
      projects/               # case study components/diagrams
      graph/                  # list/detail/filter UI
      ui/                     # accessible primitives
    content/                  # approved public content only
      profile.ts
      experience.ts
      projects/
      skills.ts
      graph.ts
      story.ts
    scene/
      canvas/
      core/                   # particles, edges, shaders
      choreography/           # chapter presets/controller
      graph/                  # layout, semantic node meshes/selection
      quality/                # GPU quality and lifecycle
    features/
      playground/territory/   # deterministic demo domain logic
      assistant/              # optional after separate approval
    lib/                      # content schemas, utilities
    state/                    # shared preferences/selection
    styles/                   # tokens/global styles
  public/
    media/                    # only publish-approved derived assets
    resume/                   # sanitised, updated résumé
  tests/
    unit/
    e2e/
  .github/workflows/
  .env.example                # placeholder variable names, never secrets
```

For static or client-bundled routes, importing an unpublished draft “but not rendering it” is not sufficient. Keep private sources outside `src/content`, `public` and any public repo; publish an allowlisted dataset only. Avoid duplicating project content across routes. Design system and data types are shared; expensive components dynamically imported.

### 9.3 ADRs and repo workflow

Record architectural decisions for: SSR+client boundary, scroll controller, shader state/layout, graph schema, fallback/quality policy, publication workflow, AI provider and hosting/analytics. Each ADR states context, options, decision, implications and date.

Proposed scripts: `npm run dev`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:e2e`, `npm run build`, `npm run check` (lint/typecheck/unit tests; add appropriate route build check in CI). CI runs clean install from lockfile, check and production build; e2e tests on a production-like preview. Use branches `phase-00-discovery`, `phase-01-design`, etc. No automatic dependency additions without clear purpose, no large binary history, no committed secrets.

### 9.4 Non-functional acceptance targets

These are proposed performance/quality targets; report actual observations on named devices, network conditions and tools. Do not claim a benchmark until measured.

- **Accessibility:** WCAG 2.2 AA design target. Normal/large text and focus contrasts; screen reader landmarks, one page h1, semantic buttons/links, visible focus, native scrolling, appropriate touch targets, accessible menus/dialogs, escape/return focus, keyboard access to all content, no colour-only cues, zoom/reflow at 200%. No flashing. Respect system and in-site reduced motion; turn off scroll camera movement and loops in static mode. Automated axe plus manual keyboard/screen-reader checks.
- **Performance:** target LCP ≤ 2.5 s, CLS ≤ 0.1 and INP ≤ 200 ms on representative devices for core HTML; treat these as goals and distinguish lab versus real-user metrics. Keep hero text rendered immediately, intro optional; do not let canvas initialization block content. Target smooth 60 fps on capable desktop where plausible and stable ~30+ fps or automatic static fallback on constrained mobile. Test frame time, long tasks, memory/context loss and device overheating; pause when hidden. Budget first-view media and JS separately; measure bundle sizes and lazy-load graph, demos, AI and photo gallery. Optimise real images via responsive modern formats and dimensions; preserve alt text and photo metadata policy.
- **SEO/sharing:** server-visible name, work, experience and content; title/description; canonical URLs, sitemap/robots, social image (core art not medical photo), optional person/project structured data with only approved fields. Public pages indexable; previews/drafts must not be public. No canvas-only essential text.
- **Reliability:** static mode and page structure usable with WebGL unavailable, context lost, JS slow/disabled where feasible, offline assets missing, AI down, slow network. Use explicit error/loading/empty states only where meaningful.
- **Security:** no keys in frontend, no private repo credentials or raw private content; validate/sanitize data, safe links, CSP/security headers suited to actual features, maintain dependencies. Rate-limit public API endpoints if added; avoid collecting sensitive visitor data. No contact form or analytics by default (see §10/11).
- **Compatibility:** Chromium desktop, Firefox, Safari desktop/iOS when available, Android Chrome; representative 360–390 px phone, tablet and 1440 px desktop widths. Check actual hardware where possible; distinguish simulation from device testing.
- **Content integrity:** no broken links or false public availability, no placeholder claims/screens, no unapproved private assets, no misleading “live” statuses, case studies have accessible text and clear status.

---

## 10. Ask My Mind — optional post-launch AI feature

This is a signature enhancement, not a prerequisite for a compelling portfolio. It must be a real evidence-grounded assistant rather than a decorative chatbot that invents facts.

User enters a question such as “What is Omar's .NET experience?”, “Why did he build Alongside?”, “How does Territory capture cells?” or “Which mobile technologies has he worked with?” The response is grounded in approved public case studies, profile and graph metadata. Relevant validated node IDs are returned; those nodes illuminate and link to their evidence. Visitors can still browse all information without AI.

### 10.1 Architecture

```text
Question UI + suggested questions
          │ bounded request
          ▼
Server-side endpoint / rate-limit / validation
          │
          ▼
Retrieve approved public content (small curated index first)
          │
          ▼
Model generates answer from retrieved content
          │
          ▼
Validate structured response → text + source links + known public node IDs
          │
          ├── Render answer with supporting links/status
          └── Select/illuminate related nodes (optional, user-controllable)
```

Start with deterministic keyword/semantic-field retrieval over approved JSON/MDX; evaluate embeddings or vector database only if the corpus and tests justify complexity. An optional dedicated FastAPI service is not needed for a tiny corpus unless Omar specifically wants to demonstrate a Python AI backend. Provider, model, region, retention, budget and rate limits require owner approval before deployment. Use server-side credentials; no GitHub private access, medical documents, private planning notes or sensitive photos in the index. No autonomy, tools that modify accounts, or claim to speak as Omar.

### 10.2 Safety, trust and costs

- Clear label that this AI answers about the portfolio, not the person in real time; not medical advice.
- Refuse/redirect questions asking for private medical records, treatment recommendations, personal contact not already published, confidential employer details or unsupported assertions. Do not infer diagnoses or outcomes.
- Answer from retrieved approved passages, clearly say when information is unavailable, cite local page/section links; don't send draft text to model.
- Treat visitor input and retrieved text as untrusted data; system instructions remain separate; validate model output via schema and reject unknown node IDs or arbitrary outbound URLs. Escape rendered content; no arbitrary HTML.
- Bound prompt length, response size, timeout, daily/provider budget and per-session/IP quotas; add abuse controls and graceful “browse portfolio” fallback. Minimal logs without prompt bodies by default; privacy notice accurately describes processing.
- Test hallucination, prompt injection, sensitive questions, invalid graph IDs, provider failure, spam, timeout, cost limits and accessible keyboard/streaming experience.
- No persistence of conversations by default. Respect user choice; site and recruiter view work if AI disabled.

---

## 11. Integrations, deployment and maintenance

- **GitHub:** private repos are not public demos. Default to manually maintained project metadata with a last-reviewed date. Optional later public development activity may use cached public-only GitHub data, with explicit owner approval and server-side rate limit/caching. Never request a user's private repo credentials for this feature, publish private commits/branches, or fabricate counts/recent activity. Hide failed/unavailable data.
- **LinkedIn/GitHub/contact:** verify intended public links (candidate GitHub profile https://github.com/omarhridoy). Confirm canonical LinkedIn URL, preferred public email or contact method, and whether portfolio should link to updated PDF. Start with simple approved contact links; no message collection or backend without a requirement. If contact form added later, use validation, anti-spam, retention notice and accessible feedback.
- **Analytics:** disabled by default. If Omar wants measurement, prefer privacy-respecting aggregate counts of page visits and work/contact clicks with consent/privacy controls where applicable. Do not collect story-reading habits as sensitive profiling, medical information, AI questions, identifiable routes or inputs. Publish only necessary analytics details.
- **Hosting:** set up preview deployment via chosen provider; protect previews containing unpublished content. Verify environment variables, canonical domain, HTTPS, routing and fallback. Approve domain name, metadata, images, privacy and content before production cutover.
- **Maintenance:** content updates through typed files/MDX, validated in CI. Keep actual project statuses and links current; review monthly or when milestones change. Run dependency review and regression checks on upgrades. Maintain backup/rollback of last successful build.
- **Success measures:** no fabricated awards, employer response rates or user counts. Practical measures: time to find work/resume/contact; completion of graph tasks; mobile usability and performance; recruiter feedback; clarity of project status and story. Track outcomes only if approved and actually measured.

## 12. Phased implementation roadmap

Phase IDs are stable; do not renumber completed phases. Phase 0 is the starting point. All checkboxes below refer **only** to this portfolio, not the mobile applications. All are initially unchecked. Each phase includes a review artifact and a testable definition of done. An implementation phase may contain several sessions, but never run concurrent phases that modify shared foundations without coordination.

| Phase | Outcome | Dependency | Release |
| --- | --- | --- | --- |
| 00 | Repo discovery, evidence and setup | None | 1 |
| 01 | Creative direction and two responsive design previews | 00 | 1 |
| 02 | Accessible, conventional website and public content models | 01 | 1 |
| 03 | Living Core + homepage vertical slice | 02 | 1 |
| 04 | Scroll chapters and full scene choreography | 03 | 1 |
| 05 | Professional experience, technical skills, recruiter view | 02, 04 | 1 |
| 06 | Survivor story + photo approval and purposeful transition | 04 | 1 |
| 07 | Flagship project case studies + architecture diagrams | 02, 04, 05; 06 for Alongside narrative link | 1 |
| 08 | Explore My Mind knowledge graph | 05–07 | 1 |
| 09 | Final responsive, performance, accessibility and security hardening | 02–08 | 1 |
| 10 | Preview review, production release and maintenance setup | 09 | 1 |
| 11 | Territory playground and deeper project-world demonstrations | 07–08; stable launch baseline | 1.1 |
| 12 | Ask My Mind AI assistant | 08; approval of provider and safety model | 1.1 |
| 13 | Additional projects, public updates and experiments | 10; specific verified inputs | 2 |

Optional sequencing: after Phase 02, individual content writing and approved asset gathering can happen while the neural core is prototyped, but no phase should duplicate the same content models, runtime state or CSS components. The safest baseline is sequential implementation as listed. If a feature risks the launch quality or cannot meet a privacy/approval gate, keep it unpublished rather than shipping a fake/demo-labelled control without useful behaviour.

### Phase 00 — Project discovery and foundation

**Goal:** Create a dedicated portfolio repo and establish a clean baseline plus evidence/decision register. Do not build the 3D experience yet.

- [x] Confirm intended workspace/new repo; read existing `AGENTS.md`, `CLAUDE.md`, README, package files and current Git status before editing.
- [x] Copy this spec into the private project root; preserve uploaded plans in a separate private reference location, not the public app bundle. Make a sanitised spec if later making the repository public.
- [x] Choose compatible Next.js, React, TypeScript, Three/R3F versions via current official docs; record initial architecture decisions. Scaffold or adapt Next.js App Router, strict TS, CSS/tokens, ESLint, Prettier, Vitest, Playwright; no unnecessary services.
- [x] Add package lock, Node version/config, README local Windows/VS Code setup (and CI instructions), `.gitignore`, environment template, check/build scripts and CI workflow. Avoid a second lockfile.
- [x] Create private claim/asset approval checklist, project status register and outstanding owner questions from §§2, 5, 14. Record confirmed and unverified content.
- [x] Record two routes for the initial smoke test (home and recruiter or work) and baseline viewport/device plan.

**Done when:** clean install works, local dev and production build start, baseline route renders, lint/typecheck/tests and CI pass or are honestly documented as pending a configured remote. No sensitive data in tracked files. Omar can run the repo from VS Code.  
**Review artifact:** repo tree, setup commands, decision log and initial preview screenshot.  
**Needs decision:** repo name; whether it stays private; final package manager if differing; owner-approved publication defaults.

### Phase 01 — Creative direction and design system

**Goal:** Agree the art direction before implementing shaders or all pages.

- [x] Translate the Living Core + Neural Universe direction into one key desktop hero and one mobile hero reference; design with original art/procedural sketches, not copied sites.
- [x] Design Work index/card and one mind detail panel in the same visual system. Preview cinematic chapter rhythm and recruiter layout, with actual longest content and statuses.
- [x] Choose typography, tokens, spacing, responsive grid, media aspect ratios, focus and button styles; test contrast against bright 3D backgrounds.
- [x] Storyboard the major camera/colour changes (home, curiosity, architect, interruption, reconnection, creations, becoming) with static versions. Establish visual intent for Alongside/Rupo/Territory.
- [x] Agree navigation labels, concise copy tone and mobile layout. No forced intro or redundant design text.

**Done when:** Omar approves hero/overall identity and mobile trade-offs; text remains legible on the reference images; visual hierarchy and CTA placement are clear; static mode is credible.  
**Review artifact:** desktop/mobile comps, tokens, chapter storyboard, approved font/source notes.  
**Owner decision:** Approved 17 December 2026. Locked details are in DESIGN.md and ADR 0002. Interruption keyframe visibility is a non-blocking refinement for Phase 04.

### Phase 02 — Real HTML website and content foundation

**Goal:** Build a functional, conventional skeleton that will remain usable if the 3D experience fails.

- [x] Implement typed approved-only content schemas for profile, experience, project, skills, story, navigation and proposed graph. Content validation tests; draft data excluded from public builds.
- [x] Build accessible header/nav, responsive menu, page sections, direct anchor/deep links, recruiter route skeleton, Work index and case study template. No empty public links: only route to approved available content.
- [x] Build static hero and fallback artwork, Work CTA and footer; keep contact details unpublished until verified.
- [x] Add initial title/description/Open Graph, semantic landmarks, focus/skip navigation and reduced-motion preference support. Start with normal scrolling.
- [x] Add page/route tests and basic accessibility/keyboard checks; test no-WebGL route rendering. Use explicitly marked demo data in local previews only.

**Done when:** the local preview renders the approved name, headline and preview-only role without waiting for JS/3D; every available link navigates correctly; route templates and schemas support the approved concepts; mobile menu and keyboard work; checks pass. The production build contains no unapproved role or project content.

**Review artifact:** working accessible preview at 360px, 390px and 1440px, route map, validated content schema and [Phase 02 report](docs/phase-reports/phase-02-html-content.md).

**Owner review:** Approved 17 December 2026. Public role wording, public project claims and publication remain gated.

### Phase 03 — Living Core vertical slice

**Goal:** Nail the signature visual and performance before adding nine cinematic states. Deliver one memorable, fully working interactive scene, one scroll transition, and the same Work CTA as Phase 02.

- [x] Add a lazy client-only R3F canvas with error boundary and static fallback. Render procedural original living core with deterministic seed, efficient point/instanced geometry and shader-based motion.
- [x] Establish camera preset and blue palette, restrained glow, depth and desktop pointer response. Disable pointer input on touch and reduced motion.
- [x] Add a single home → Curiosity transition using a chapter controller. Keep native scroll functional in either direction. Validate direct jump, resize and browser back.
- [x] Detect reduced motion and support explicit static/experience preference. Stop unnecessary animation on tab visibility, route changes and static mode.
- [x] Benchmark quality presets on desktop and emulated mobile. Profile draw calls, frame time and memory. Add a lower tier and context-loss fallback. Record initial GPU and JS budgets. Physical phone results remain outstanding.
- [x] Write tests for core configuration, interpolation/clamping, fallback and scroll targeting. Inspect visual screenshot with longest hero copy.

**Done when:** the hero captivates and the actual page instantly communicates role and work; transition is smooth without trapping scroll; no WebGL path remains beautiful and usable; measured quality report provides a go/no-go for expanding scene.  
**Review artifact:** short capture of desktop and mobile, performance notes, static-mode capture, list of remaining visual issues.  
**Owner decision** — Omar approved the Living Core composition, sculpture, colors, static alternative and first transition on 17 December 2026. The [technical closeout](docs/phase-reports/phase-03-closeout.md) passed before expansion.

### Phase 04 — Full cinematic chapter system

**Goal:** Extend the proven core into the narrative journey using one controller and tested scene presets.

- [x] Implement all seven presets, camera targets and reversible palette and structure transitions.
- [x] Implement Architect branching, Interruption quieting, Reconnection gold integration, Creations branches and Becoming full network.
- [x] Keep content and action controls accessible with direct native anchors and a chapter menu.
- [x] Skip transitions for reduced motion, keep recruiter mode independent, and adapt rendering on mobile.
- [x] Keep frame logic in refs and uniforms. Clean up observers and input listeners. No ScrollTrigger dependency.
- [x] Test repeated jumps, history, route switches, resize, direct hash load, no-WebGL, reduced motion, keyboard and emulated touch.

**Done when:** the complete journey can be scrolled naturally, transitions support the content instead of competing with it, and all route/anchor paths work with both visuals on and off.  
**Review artifact:** storyboard versus actual scroll recording; visual/motion QA checklist.  
**Owner decision** — Omar approved all seven states, structural transformations, palette progression, responsive and static alternatives and the evolved Becoming sculpture on 17 December 2026. Retain the current renderer. Follow-ups are recorded in the Phase 04 report.

### Phase 05 — The Architect, skills and recruiter mode

**Goal:** Make the evidence of professional engineering immediately understandable.

- [ ] Validate employment dates, client/employer distinction, approved professional claims and résumé version. Confirm publishable case-study achievements from past AI/ERP work.
- [x] Build career timeline with chronological dates, concrete contributions and links to skill/project evidence. Use expandable details only if useful.
- [x] Build skills taxonomy and filters with status/evidence. Show no proficiency scores. Validate skills against supplied material or owner confirmations.
- [x] Build the HTML-first `/recruiter` view with the shared professional profile, selected projects, contact and résumé handling. No scene is required.
- [x] Add accessible print styles and test PDF link/missing-asset handling. Keep shared data as sole source of truth.
- [x] Confirm Work and Recruiter links take at most one direct navigation action.
- [ ] Approve public wording, contact destinations and the specific downloadable PDF. Test the actual file and links after approval.
- [ ] Confirm physical phone and screen reader usability and run the timed recruiter check with approved material.

**Owner decision** — Omar personally reviewed and approved the visual design and user experience on 17 December 2026 and authorised Phase 06 after a local checkpoint. The [report and claim register](docs/phase-reports/phase-05-architect-recruiter.md) records the outstanding publication and human verification decisions. Private draft records stay outside production.

**Done when:** Omar can accurately explain every published claim; a recruiter can find his work, verified career and contact/resume in under 30 seconds in a timed usability check; view is usable via phone and screen reader; no stale “Present” or confidential client content.  
**Review artifact:** recruiter preview/print capture and approved claim table.  
**Needs decision:** updated Aptus end date, résumé PDF, professional claim approvals, contact fields.

### Phase 06 — The Interruption and The Reconnection

**Goal:** Tell the survivor story with dignity and consent; connect it naturally to Alongside.

- [ ] Omar reviews/edits draft narrative, dates and intended medical disclosure. Explicitly decide whether diagnosis details, treatment completion timing and story should appear in search previews/AI index.
- [ ] Collect selected photos and captions; check third-party permissions, remove private metadata and identifying clinical details from public derivatives. Keep original files private. If no photos are ready, use approved text-only story.
- [x] Implement accessible editorial memory gallery with contextual captions and optional expansion, responsive images, dismissible overlay and focus management. Verify with synthetic fixtures. Provide skip/direct Work.
- [x] Connect the quiet core and gold transition to the provisional private story. Preserve text alternatives and existing navigation.
- [x] Evaluate extended `/story` and defer until distinct approved content is available. Link from Reconnection to the existing Alongside concept in private review.
- [x] Test with reduced motion, keyboard/touch, synthetic image loading failure and story skip.
- [ ] Review actual images, final wording and any social metadata with Omar before release.

**Done when:** Omar approves the exact publicly visible story/images and their discoverability; site works if visitors bypass it; no identifiable medical records or unapproved third parties.  
**Review artifact:** final story transcript, approved image manifest, two responsive captures.  
**Needs decision:** actual selected photos, degree of disclosure, final voice and accessibility captions. Publication cannot proceed with guessed dates or consent.

### Phase 07 — Creations and engineering case studies

**Goal:** Build the three flagship case studies with credible, differentiated technical presentation.

- [ ] Work with Omar to verify active phase/status, actual architecture/stack, his personal contribution, feature evidence, synthetic screenshots and case-study permissions.
- [ ] Implement Work index with project statuses, categories, descriptions, screenshot previews, accessible navigation and relevant evidence links.
- [ ] Build Alongside case study first; foreground its cancer origin and later broader care-journey direction. Explain care-plan provenance, consent, role boundaries and safe AI roadmap without medical advice.
- [ ] Build Rupo case study with local-first architecture, schedule/log data, treatment ribbon, privacy/report sharing and clear pending release gates. Use synthetic sample data.
- [ ] Build Territory case study with fictional map preview, GPS/privacy/validation and spatial/queue/transaction architecture, and clearly documented implementation status.
- [x] Use distinct but coherent visual treatments for each. Keep high-information diagrams as accessible HTML/structured diagrams; optional 3D illustration progressive enhanced. No expensive simultaneous project canvases.
- [x] Define architecture diagrams with readable labels and explicit “design” vs “implemented” status. Add at least one verified behind-the-build challenge per project, or clearly mark that not yet supplied and omit from public claims.
- [ ] Additional completed app cards only after plans and approval. Repo links private unless they become publicly accessible; verify demo availability.

**Private implementation review:** Creations, Work, Recruiter links and all three case pages render in the loopback review. The distinct presentations and accessible architecture layouts are implemented. Owner confirmation and publication gates in the checklist above remain open. The [Phase 07 report](docs/phase-reports/phase-07-creations-and-case-studies.md) records evidence and deviations.

**Done when:** all three pages work on desktop/mobile, tell visitors what the product does and what Omar contributed, separate documented implementation from future features, use approved original assets, and include understandable diagrams. One project can be explored without knowing the cinematic narrative.  
**Review artifact:** project screenshots/case-study review, technical evidence list and working links.  
**Needs decision:** current phase and screenshots for each project, real engineering trade-offs and permission to share design details. Unverified items stay draft or marked as intended architecture.

### Phase 08 — Explore My Mind

**Goal:** Implement the signature semantic 3D graph as a genuine interactive feature with an equivalent HTML path.

- [ ] Finalize curated public graph from validated profile, approved milestones, project and skill evidence; create deterministic layout and ensure data schema constraints.
- [x] Build `/mind` normal grouped search/filter/list/detail UI first, with related paths and deep links.
- [x] Implement semantic selectable nodes, efficient connections, labels and cluster emphasis; separate decorative background from actual nodes.
- [x] Wire pointer/keyboard/touch selection, search, filters, related-node navigation, reset and URL state. Ensure list and canvas selection always agree.
- [x] Add selected-node/focused-path explanation, relationships and route links. Provide explicit alternate list mode and visible instructions.
- [x] Test graph content validation, selection/filtering, unknown node IDs, browser back/forward, touch, keyboard, no-WebGL and reduced motion. Profile layout and screen-space picking.

**Private implementation approval:** Omar approved the six-domain implementation, visual direction, functionality and user experience on 18 December 2026. Exact public nodes, relationship wording and allowed evidence remain open. See the [Phase 08 report](docs/phase-reports/phase-08-explore-my-mind.md).

**Done when:** a visitor can select Alongside, see Empathy and the approved story/purpose path, then visit the corresponding case study; skill nodes reveal real evidence; no unpublished content enters the graph; every operation works from the HTML list; performance remains within agreed tier budgets.  
**Review artifact:** interactive graph demo + keyboard/list walkthrough, node/edge validation and visual screenshots.  
**Needs decision:** exact public nodes, relationships, professional evidence, personal milestones and assets.

### Phase 09 — Launch hardening

**Goal:** Ensure the Release 1 baseline is beautiful, fast, robust and safe before adding optional complexity.

- [x] Review complete site as a coherent experience; improve visual rhythm, typography, CTA visibility, diagram legibility, project cards and responsive states. Remove filler text, fake metrics and unused UI.
- [ ] Test main routes on target browsers/viewport sizes, manual keyboard navigation, screen readers where available, zoom/reflow, contrast, no-motion and touch. Resolve accessibility and clipping issues.
- [ ] Measure page load, JS bundles, render performance, GPU memory and repeated navigation; tune particle quality, lazy-load, media formats and font display. Record named test conditions and any limits.
- [x] Test 3D context loss, unsupported GPU, slow/failed assets, direct entry, long content, error boundary, reduced motion, JavaScript disabled where feasible.
- [x] Verify canonical configuration, headings, social card, page descriptions, the release hold and current 404 behavior for sitemap and résumé.
- [x] Review public assets/permissions/metadata; grep build and tracked files for secrets/publicly unapproved content. Verify links, dependency audit and headers.
- [ ] Run CI, production build, all unit and e2e checks; fix regressions. Document actual results and exceptions.

**Done when:** all launch blocking accessibility/performance/security/content defects resolved; no known broken flows; representative browser/device results recorded (including untested hardware); owner accepts only explicit non-blocking exceptions.  
**Review artifact:** release candidate QA report and desktop/mobile captures, actual measurements not target claims.  
**Needs decision:** if a visual effect misses the quality budget, choose simplification/static fallback rather than delaying the release for aesthetic complexity.

**Private candidate:** The [Phase 09 report](docs/phase-reports/phase-09-launch-hardening.md) records
the completed checks and readiness limits. The 2.5-second homepage LCP target, field performance,
physical devices, human assistive technology and remote CI remain open. Unchecked gates require
follow-up or owner acceptance before Phase 10.

### Phase 10 — Deployment and first release

**Goal:** Publish the usable baseline only after Omar's content and deployment approval.

- [ ] Configure chosen host, environment variables and preview/staging access. Confirm public domain, contact/LinkedIn/GitHub links, résumé, content approvals and indexing settings.
- [ ] Run production build from clean lockfile and verify preview across desktop/mobile; test all final links and direct routes including reload.
- [ ] Verify privacy page reflects actual functionality; no optional AI/API or analytics silently enabled.
- [ ] Capture final screenshot and run smoke tests; create rollback point/tag and deployment runbook.
- [ ] After explicit owner approval, publish and verify HTTPS, custom domain/DNS if configured, public indexability, assets and key conversion paths.
- [ ] Establish maintenance checklist: project status updates, evidence reapproval, links, dependency updates and feedback from initial reviewers.

**Done when:** public or owner-approved preview URL opens correctly, tested release commit is recorded, owner can update content, rollback process exists, and only verified public content is visible.  
**Review artifact:** live/preview link, release notes, deployment and rollback instructions, known limitations.  
**Needs decision:** domain/host, publication authorisation, privacy and contact details. If not approved, stop at a secured preview.

### Phase 11 — Engineering Playground and project worlds

**Goal:** Extend a stable site with tangible engineering demonstrations instead of generic animations.

- [ ] Launch one polished Territory fictional-grid simulation. Implement pure deterministic neutral capture, closed-loop rival capture and protection cap rules over synthetic fixtures. Build test fixtures for path-only, closed loop, invalid loop, capped and protected cells.
- [ ] Add interactive 3D map or progressive layer rendering and accessible preset controls/step-by-step explanation, result count and reset; no real location, map API, or tracking.
- [ ] Link from Territory case study, label it accurately as an illustrative demo. Add architecture explanation of authoritative server logic vs visual simulation.
- [ ] Optionally add Rupo synthetic timeline scrubber (no real meds, dose calculations or recommendations) and Alongside permission/provenance diagram (no patient data). Implement as separate subphases 11B/11C only after Territory quality review.
- [ ] Add playground index without empty items; lazy-load one demo at a time; test context loss, keyboard, touch, fallback and measured performance.

**Done when:** one demo shows a genuine comprehensible algorithm and works without external data; edge case tests pass, controls work without canvas, performance is acceptable. Additional demos are optional, not required to mark 11A done.  
**Review artifact:** algorithm tests, before/after simulation capture and accessible controls recording.  
**Needs decision:** exact demo boundary; whether the owner wants to share live source logic or keep this intentionally separate.

### Phase 12 — Ask My Mind (separately approved)

**Goal:** Ground a real AI feature in the approved portfolio and wire responses to the graph.

- [ ] Approve provider/model, architecture (server route or optional Python service), region/retention settings, privacy statement and cost limits. Start with a local deterministic retrieval/evaluation prototype from published content only.
- [ ] Implement bounded API, server-side auth for provider, rate limit/timeout, input/output schema, known node IDs, source links and safe non-answer. No access to private sources or real patient records.
- [ ] Build accessible question UI with examples, result/citation links, cancel/timeout/fallback; optional controlled highlighting of graph nodes. Mark answers as AI-generated.
- [ ] Evaluate questions about .NET, AI projects, Alongside motivations and Territory design. Include unverified achievements, clinical advice requests, prompt injection, private repo details, malicious URLs/node IDs and unavailable provider.
- [ ] Document actual token/use budget and ensure analytics/logging do not retain sensitive input by default. Run load/abuse tests against rate controls and disable feature flag if budget or safety gate fails.
- [ ] Only publish when evaluation results show reliable grounded answers; continue offering normal navigation.

**Done when:** responses are sourced to approved pages, planned vs implemented status is preserved, unsupported claims produce a truthful unknown answer, validated relevant nodes illuminate, security/privacy/cost/error tests pass and the site is independent of AI.  
**Review artifact:** evaluation table with expected vs observed response, API/config docs, costs and privacy disclosure review.  
**Needs decision:** provider, model, budget, approved index scope and actual use of AI. Keep disabled rather than deploy a fake assistant.

### Phase 13 — Ongoing additions and continuous refinement

- [ ] Review Clocktower and Emotional Receipts plans and confirm actual completion/release status. Populate verified project data and original visual assets; no protected third-party game content.
- [ ] Add approved enterprise/AI experience case studies as permission permits; update skill evidence and graph relationships.
- [ ] Consider optional public GitHub activity, additional visual experiments, sound or a richer mind universe only after usability feedback. All extensions remain optional and undergo the same quality gates.
- [ ] Review site feedback, content accuracy, device measurements, dependency/security updates and accessibility regularly.

**Done when:** new material satisfies the same verification, accessibility, performance and privacy checks as Release 1. This is an ongoing roadmap, not a claim everything will be implemented.  
**Review artifact:** updated project/change evidence, incremental release notes.

---

## 13. Testing and launch checklist

### 13.1 Verification matrix

| Category | Verification | Primary phase |
| --- | --- | --- |
| Content schemas | Unique IDs, valid edges/status, approved-only content, no dangling links | 02, 08 |
| Narrative | Direct work/story skip, deep links, no forced intro, approved wording | 02, 04, 06 |
| Rendering | Core deterministic seed, state transitions/reverse, context loss, static fallback, cleanup, tier budgets | 03–04, 09 |
| Accessibility | Keyboard/focus, menu, landmarks, text resize, reduced motion, list alternative, contrast, manual screen-reader checks | All, final 09 |
| Professional credibility | Dates verified, project statuses, role/contributions and skill evidence | 05, 07 |
| Photos | Owner approval, consent/redaction, stripped metadata, responsive alt/captions, social preview | 06 |
| Graph | Search/filter/select, known IDs, related paths, detail links, list parity, deep links, reset | 08 |
| Case studies | Diagrams readable, synthetic screenshots, private repos handled, status and evidence valid | 07 |
| Recruiter usability | Direct access to Work/resume/contact, phone/desktop, print test | 05, 09 |
| Performance | First view, bundle, lab page metrics, sustained frame time, low-tier fallback | 03, 09 |
| Privacy/security | Approved-only build, no secrets, safe URLs/headers, minimal collection, dependency review | 00, 09–10 |
| Playground | Pure geometry rules, reset/edge cases, synthetic data only | 11 |
| AI | Grounding, citations, injection, sensitive questions, rate limits, invalid node ID, cost/failure | 12 |
| Production | Clean install/build/CI, HTTPS, canonical/social metadata, route reload, links/rollback | 09–10 |

### 13.2 Key user journeys (end-to-end)

1. Recruiter enters the site on a mid-range phone, skips animation, finds current project/experience, opens résumé, contact and recruiter view.
2. Desktop user enters home, scrolls through curiosity, architect, story and reconnection; jumps directly Work then returns via browser back. Scene matches section.
3. User with reduced-motion preference enters; core appears still, no camera travel or autoplay, all links and story copy function.
4. User with no WebGL visits home, Work and Mind. Fallback artwork and list provide complete information.
5. Visitor selects an approved application in Mind, follows a related skill or value, reads its status and reaches project page; browser back restores graph state.
6. Visitor using only keyboard opens menu, filters graph through list, selects node then exits a detail/gallery overlay with focus restored.
7. Visitor loads case-study link directly, sees correct title/description, architecture/status and working accessible assets.
8. Synthetic playground visitor (when released) chooses preset, observes before/after rule, resets, and reads text-only explanation.
9. AI visitor (when released) asks an evidence-backed question and follows a source/node. Unsupported/private or medical questions do not lead to invented facts or advice.

### 13.3 Release 1 final gates (Omar signs off)

- [ ] Owner-approved brand copy, current employment dates, professional claims and public contact.
- [ ] Valid updated résumé, name/role prominent, all public links work.
- [ ] Owner explicitly approved survivor story detail, photos, discoverability and captions; if not, unpublished or approved text-only alternative.
- [ ] Three flagship case studies vetted, project statuses and future features labelled honestly; no clinical/performance/partner/user-count claims without evidence.
- [ ] Explore My Mind works in 3D and normal HTML; recruiter view is complete.
- [ ] User can skip animation and access content without WebGL; accessibility, browser, device and performance checks recorded and blocking problems fixed.
- [ ] Production build, CI, security/content checks, social preview, indexability and privacy notice verified.
- [ ] Optional unready features hidden, no inactive CTAs.
- [ ] Deployment/domain/owner approval, rollback and maintenance instructions recorded.

## 14. Open owner decisions and outstanding evidence

These are blockers only for the affected phase, not for beginning Phase 00. Defaults must not silently become public facts.

| Decision / material | Needed by | Default until resolved |
| --- | --- | --- |
| Dedicated repo name, visibility and hosting/domain | 00 (repo), 10 (domain) | Private development repo; secured preview only. |
| Exact public role/name, font, visual direction details | 01–02 | Use agreed name Omar Salauddin and draft role in private preview. |
| Updated employment end date; approved professional achievements, additional technical skills, updated résumé | 05 | Historical résumé facts with “end date to confirm” kept private; no false current role. |
| LinkedIn, email/contact preference and public location | 05/10 | No guessed contact link or exposed private contact details. |
| Medical dates/diagnosis wording, photos and captions, third-party permission and search/AI discoverability | 06 | Draft narrative privately; no raw photos/health records or unapproved AI/search indexing. |
| Alongside current phase, latest screenshots and broader journey pack implementation status | 07 | Describe documented prototype and planned expansion accurately. |
| Rupo latest phase, actual service setup/beta status, model/integration verification and screenshots | 07 | In development; no availability or production-regional claims. |
| Territory latest phase/alpha/device checks, selected spatial stack and actual pilot status | 07 | In development, plan documents alpha iteration. |
| Real challenges, tested outcomes, role and permission for each project | 07 | Label intended architecture; no fabricated metrics or testimonials. |
| Clocktower/Emotional Receipts plans and completion, screenshot permissions | 13 | Hold until reviewed; no guessed features. |
| Public GitHub links/private repositories and demos | 07/13 | Private repos labelled; link public profile only if verified. |
| Which AI provider/model, budget/region, public index scope and retention | 12 | Do not enable AI. |
| Sound/Lenis/WebGPU or additional tooling | Later | No autoplay; native scroll / WebGL default. |
| Optional analytics, contact form and retention | 10 or later | Off; approved direct links only. |

## 15. Status ledger and change management

Update after every completed phase. Keep dated decisions in docs/decisions and phase reports with actual test results. Do not check a phase unless done criteria met or owner-approved exception recorded.

| Phase | Status | Evidence / notes |
| --- | --- | --- |
| 00 Discovery/foundation | Approved by owner | Phase 00 foundation and local toolchain results are recorded in the phase reports; remote CI was not observed because no remote is configured. |
| 01 Design system | Approved by owner, 17 Dec 2026 | Living Core + Neural Universe, dark blue/amber identity, typography, responsive hero, mobile chapter list, purpose-led project direction, recruiter view and seven chapters are recorded in DESIGN.md, decision 0002 and the Phase 01 report. Interruption keyframe visibility is a non-blocking refinement for Phase 04. |
| 02 HTML/content | Approved by owner, 17 Dec 2026 | Semantic routes, typed content validation, local-only role/project preview, responsive artwork and route/keyboard tests are recorded in `docs/phase-reports/phase-02-html-content.md`. Production output excludes drafts and retains `noindex`. |
| 03 Living Core | Approved by owner, 17 Dec 2026 | [Visual review](docs/phase-reports/phase-03-review.html) and [technical closeout](docs/phase-reports/phase-03-closeout.md). Physical phones remain untested. |
| 04 Choreography | Approved by owner, 17 Dec 2026 | [Seven-state gallery](docs/phase-reports/phase-04-review.html) and [validation](docs/phase-reports/phase-04-chapters.md). |
| 05 Experience/recruiter | Visual design and UX approved, 17 Dec 2026 | [Phase 05 report](docs/phase-reports/phase-05-architect-recruiter.md). Dates, professional claims, résumé, contact and human verification remain open. |
| 06 Survivor story | Implementation and UX approved by Omar | [Phase 06 report](docs/phase-reports/phase-06-interruption-reconnection.md). Exact copy, image selection and disclosure permissions pending. |
| 07 Work/case studies | Implementation, visuals and UX approved by Omar | [Phase 07 report](docs/phase-reports/phase-07-creations-and-case-studies.md). Release status, individual attribution, authentic screenshots and publication pending. |
| 08 Mind graph | Implementation, visuals and UX approved by Omar | [Phase 08 report](docs/phase-reports/phase-08-explore-my-mind.md). Exact wording, disclosure and publication remain open for approval. |
| 09 Hardening | Private candidate for owner review | [Phase 09 report](docs/phase-reports/phase-09-launch-hardening.md). Performance and device gates remain open. |
| 10 Launch | Not started | Host/domain/publication approval pending. |
| 11 Playground | Deferred | After stable launch; Territory first. |
| 12 AI | Deferred | Owner approval and grounded evaluation required. |
| 13 Additions | Deferred | Await completed-app evidence and future content. |

**Version history**

- 1.0 (16 Dec 2026): baseline project specification based on portfolio discussions, résumé and Alongside, Rupo and Territory plans. No website implementation or production claims.
- 1.1 (16 Dec 2026): Codex VS Code starter edition; added persistent guidance, design/progress files and phased local workflow. No implementation progress.
- 1.2 (17 Dec 2026): recorded Omar's Phase 01 approval and began the approved Phase 02 HTML/content foundation. Role wording is approved only for local preview; public claims remain gated.
- 1.3 (17 Dec 2026): Phase 02 HTML/content foundation is ready for owner review; production privacy, quality checks, browser routes and performance results are recorded in the Phase 02 report. No Phase 03 work or release.
- 1.4 (17 Dec 2026): Omar approved Phase 02 and authorized Phase 03. The Living Core and first transition are ready for review. Phase 04 remains gated.
- 1.5 (17 Dec 2026) — Omar approved Phase 03 and authorized Phase 04 after technical closeout. The seven approved states now share one renderer.
- 1.6 (17 Dec 2026) — Omar approved Phase 04 and the single local checkpoint for Phases 00–04. Phase 05 implementation is ready for review. Public professional content remains gated.
- 1.7 (17 Dec 2026) — Omar approved Phase 05 visual design and UX and authorised its local checkpoint and Phase 06. Release permissions and human verification remain open.
- 1.8 (17 Dec 2026) — Phase 06 private text-only story, optional memory gallery with fixture coverage, existing Alongside entry and production privacy checks are ready for owner review. Phase 07 remains gated.
- 1.9 (17 Dec 2026) — Omar approved Phase 06 implementation and UX and authorised its local checkpoint and Phase 07. Individual disclosure and publication gates remain open.
- 1.10 (17 Dec 2026) — Phase 07 case studies and Creations are ready for private review. Public claims and future phases remain gated.
- 1.11 (18 Dec 2026) — Omar approved the Phase 07 implementation, visuals and user experience. Local checkpoint `ff1d0ab` precedes Phase 08 private review. Individual publication gates remain open.
- 1.12 (18 Dec 2026) — Omar approved Phase 08 implementation, visuals, functionality and UX. Local checkpoint `fd58c4a` precedes Phase 09. Publication decisions remain open.
- 1.13 (18 Dec 2026) — Phase 09 prepared the private candidate, with a measured homepage LCP gap and owner verification documented.
- Future updates: date, author, change summary, impact on scope/acceptance criteria, approval if material change.

## 16. Paste-ready prompt for Codex in VS Code

Place this file in the new portfolio repository root. Open that folder in VS Code and start a local Codex chat; use one phase per session. Root AGENTS.md sets persistent guidance. Read DESIGN.md and PROGRESS.md alongside this specification. Do not paste any private app plan into a public or unrelated repository.

```text
Inspect the target repository and read AGENTS.md, DESIGN.md, PROGRESS.md,
README.md, existing package/configuration files, and PROJECT.md. Read the full
master spec in chunks on the initial pass, then re-read the relevant phase
and dependency sections on later sessions. Confirm this is the correct repo.

Implement Phase 00 — Project discovery and foundation — ONLY.

First give me a short plan, list the files you expect to touch, and identify
any blocking decisions. Confirm this is the dedicated Digital Mind portfolio
repository before edits. If the repo is empty, scaffold only the foundation
described in this phase; otherwise adapt the existing conventions. Do not
start the later phases or add unnecessary dependencies/services.

Treat PROJECT.md as the specification. Our creative direction is The Digital
Mind (Living Core + Neural Universe). Preserve accessible HTML content first;
visuals progressively enhance it. Copy no private app source code, clinical
data, credentials or unapproved photographs into the public site. Distinguish
documented, demonstrated and planned features; use no fabricated claims.

Use the phase checklist and definition of done. Run the relevant lint,
typecheck, unit tests, production build, and any phase-specific checks; inspect
the app if it runs. Report exact commands/results, screenshots where useful,
limitations, decisions, and what remains incomplete. If a check cannot be
run, state why rather than claiming it passed.

Update PROGRESS.md and the phase report; keep the master ledger consistent
with actual evidence. Stop after Phase 00 for my review.
Do not merge, deploy, publish, or proceed to the next phase without my approval.
```

Subsequent sessions: replace “Phase 00” with the next approved phase number/name. Include previous review feedback, newly approved assets/content and the specific open acceptance criteria. For a correction, specify the current phase and exact change; do not restart the whole build.

---

## 17. Guiding principle

**The visual experience earns attention. The engineering earns respect. The human story makes it memorable.**

A successful portfolio makes all three true while leaving Omar free to choose what he shares. The strongest first release is not the one with the most effects; it is the one with an unmistakable identity, verified work, a memorable original interactive core, and an effortless path to connect.

