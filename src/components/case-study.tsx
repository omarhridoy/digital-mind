import Image from 'next/image'
import Link from 'next/link'
import { claimLabels, projectStages, sectionLabels, type CaseStudy } from '@/content/projects'
import type { ProjectContent, SiteContent } from '@/content/schema'

export function ProjectPreview({
  preview,
  compact = false,
}: {
  preview: NonNullable<CaseStudy['preview']>
  compact?: boolean
}) {
  const screenshot = preview.screenshot
  return (
    <figure
      className={`case-preview preview-${preview.variant}${compact ? ' preview-compact' : ''}`}
    >
      <div className="preview-surface">
        {screenshot ? (
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            sizes={compact ? '(max-width: 720px) 92vw, 35vw' : '(max-width: 820px) 92vw, 46vw'}
          />
        ) : (
          <>
            <div className="preview-heading">
              <p>Illustrative preview</p>
              <strong>{preview.title}</strong>
            </div>
            {preview.variant === 'map' ? (
              <svg className="fictional-map" viewBox="0 0 420 190" aria-hidden="true">
                <defs>
                  <pattern
                    id={compact ? 'map-thumbnail-grid' : 'map-hero-grid'}
                    width="72"
                    height="82"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M0 0H24L48 41L24 82H0 M48 41H72 M48 41L72 0 M48 41L72 82"
                      fill="none"
                      stroke="#435977"
                    />
                  </pattern>
                </defs>
                <path d="M0 12C83 56 111 20 203 50S327 46 420 0V190H0Z" fill="#142841" />
                <path
                  d="M0 145C96 94 144 169 211 118S318 150 420 68"
                  fill="none"
                  stroke="#273e59"
                  strokeWidth="14"
                />
                <path
                  d="M96 82L120 41H168L192 82L168 123H120Z M168 123L192 82H240L264 123L240 164H192Z M240 82L264 41H312L336 82L312 123H264Z"
                  fill="#253e6f"
                  stroke="#819cff"
                  strokeWidth="2"
                />
                <rect
                  x="0"
                  y="0"
                  width="420"
                  height="190"
                  fill={compact ? 'url(#map-thumbnail-grid)' : 'url(#map-hero-grid)'}
                  opacity=".6"
                />
                <path
                  d="M73 132L111 103L148 109L163 68L200 62L220 100L261 105L294 75L346 47"
                  fill="none"
                  stroke="#b5c5ff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="73" cy="132" r="5" fill="#0c1727" stroke="#d3ddff" strokeWidth="2" />
                <circle cx="346" cy="47" r="6" fill="#d3ddff" />
              </svg>
            ) : (
              <dl className="preview-rows">
                {preview.rows.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </>
        )}
      </div>
      {!compact && <figcaption>{preview.caption}</figcaption>}
    </figure>
  )
}

export function CaseStudyView({
  project,
  study,
  career,
  projects,
  mindLink,
}: {
  project: ProjectContent
  study: CaseStudy
  career: SiteContent['career']
  projects: SiteContent['projects']
  mindLink?: string
}) {
  const labelFor = (id: string) =>
    claimLabels[study.evidence.find((entry) => entry.id === id)!.state]
  const skills = career.skills.filter((skill) => study.skillIds?.includes(skill.id))
  const related = projects.filter((item) => study.relatedProjectIds?.includes(item.id))

  return (
    <main id="main" className={`page-shell inner-page case-study project-${project.slug}`}>
      <nav className="case-back" aria-label="Work navigation">
        <Link href="/work" className="back-link">
          ← All work
        </Link>
        <Link href="/recruiter" className="back-link">
          Recruiter view ↗
        </Link>
        {mindLink && (
          <Link href={mindLink} prefetch={false} className="back-link">
            Explore in the Mind ↗
          </Link>
        )}
      </nav>
      <header className="case-hero">
        <div>
          <p className="eyebrow case-category">{study.category}</p>
          <h1>{project.title}</h1>
          <p className="case-lead">{study.shortSummary}</p>
          <p className="case-stage">{projectStages[study.status]}</p>
          <ul className="case-technologies" aria-label="Technologies present in source">
            {study.technologies.map((tech) => (
              <li key={tech.id}>{tech.label}</li>
            ))}
          </ul>
        </div>
        {study.preview && <ProjectPreview preview={study.preview} />}
      </header>
      <div className="case-overview">
        <section aria-labelledby="product-overview">
          <h2 id="product-overview">Product overview</h2>
          <p>{study.overview.text}</p>
        </section>
        <section aria-labelledby="project-status">
          <h2 id="project-status">Status & contribution</h2>
          <p>{study.statusDetail.text}</p>
          {study.contribution ? (
            <p>{study.contribution.text}</p>
          ) : (
            <p>Omar’s individual contribution awaits confirmation.</p>
          )}
        </section>
      </div>
      <section
        className="case-architecture"
        id="architecture"
        aria-labelledby="architecture-heading"
      >
        <h2 id="architecture-heading">Engineering architecture</h2>
        <figure aria-labelledby="architecture-caption">
          <figcaption id="architecture-caption">
            <h3>{study.architecture.title}</h3>
            <p>{study.architecture.summary}</p>
          </figcaption>
          <ol
            className="architecture-flow"
            data-columns={Math.min(study.architecture.steps.length, 4)}
          >
            {study.architecture.steps.map((step) => (
              <li key={step.label}>
                <p className="architecture-boundary">{step.boundary}</p>
                <h4>{step.label}</h4>
                {step.receives && (
                  <p className="architecture-input">
                    Receives {step.receives} from the previous step.
                  </p>
                )}
                <p>{step.detail}</p>
                <p className="claim-state">{labelFor(step.evidenceId)}</p>
              </li>
            ))}
          </ol>
        </figure>
      </section>
      <section className="case-notes" aria-labelledby="build-notes">
        <h2 id="build-notes">Case study notes</h2>
        {study.sections.map((section) => (
          <details key={section.kind} open={section.kind === 'decisions'}>
            <summary>
              <span>{sectionLabels[section.kind]}</span>
              <span className="case-note-title">{section.title}</span>
            </summary>
            <div className="case-note-content">
              {section.claims.map((claim) => (
                <div key={claim.text}>
                  <p>{claim.text}</p>
                  <p className="claim-state">{labelFor(claim.evidenceId)}</p>
                </div>
              ))}
            </div>
          </details>
        ))}
      </section>
      {(related.length > 0 || skills.length > 0 || study.demo) && (
        <section className="case-evidence" aria-labelledby="related-evidence">
          <h2 id="related-evidence">Related evidence</h2>
          {skills.length > 0 && <p>{skills.map((skill) => skill.label).join(' · ')}</p>}
          {related.map((item) => (
            <Link key={item.id} className="text-link" href={'/work/' + item.slug}>
              {item.title}
            </Link>
          ))}
          {study.demo && (
            <a className="text-link" href={study.demo.href}>
              {study.demo.label}
            </a>
          )}
        </section>
      )}
      <footer className="case-footer">
        <small>
          {study.approval === 'pending' ? 'Private case study draft · ' : ''}Reviewed{' '}
          <time dateTime={study.lastReviewedOn}>{study.lastReviewedOn}</time>
        </small>
        <Link className="text-link" href="/work">
          Explore all work <span aria-hidden="true">↗</span>
        </Link>
      </footer>
    </main>
  )
}
