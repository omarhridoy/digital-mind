import { getSiteContent } from '@/content'
import { contactHref } from '@/content/career'
import { WorldExperience, type WorldIsland } from '@/components/world/world-experience'
import { pageMetadata } from '@/lib/page-metadata'
import { resumeBytes } from '@/lib/resume'
import './world.css'

export const metadata = pageMetadata(
  '/world',
  'Hybrid World',
  'A neural archipelago of project islands around the Living Core.',
)

export default async function WorldPage() {
  const content = await getSiteContent()
  const { profile, projects, career } = content
  // Island geometry/demo assignment is by content order only. Project names
  // and copy come from the typed content system, so production (no approved
  // projects) renders the archipelago without local-preview material.
  // Ring/ribbon demo copy and data are local-preview material too: the
  // content module is dynamically imported in development only, exactly
  // like local-preview.ts, so its strings never reach production bundles.
  // When project content is approved for publication, demo content moves
  // into the approved dataset and this gate is revisited.
  const demoContent =
    process.env.NODE_ENV === 'development'
      ? await import('@/content/world-demo-content')
      : null
  const islands: WorldIsland[] = projects.slice(0, 3).map((project, index) => ({
    slug: project.slug,
    title: project.title,
    theme: project.theme,
    summary: project.summary,
    concept: project.concept,
    preview: project.visibility === 'local-preview',
    hasCaseStudy: Boolean(project.caseStudy),
    demoKind: index === 0 ? 'ring' : index === 1 ? 'ribbon' : 'hex',
    demoContent:
      demoContent && index === 0
        ? demoContent.alongsideDemoContent
        : demoContent && index === 1
          ? demoContent.rupoDemoContent
          : null,
  }))
  const proof =
    career.experience
      .flatMap((role) => role.statements)
      .find((statement) => statement.kind === 'responsibility')?.text ?? null
  return (
    <main id="main" className="world-page">
      <WorldExperience
        name={profile.displayName}
        headline={profile.headline}
        roleLine={profile.roleLine}
        proof={proof}
        islands={islands}
        contacts={career.contacts.map((contact) => ({
          label: contact.kind === 'email' ? contact.value : contact.kind === 'linkedin' ? 'LinkedIn' : 'GitHub',
          href: contactHref(contact),
        }))}
        resumeAvailable={Boolean(await resumeBytes(career))}
      />
      <section className="world-index" aria-labelledby="world-index-title">
        <h2 id="world-index-title">The archipelago, in plain text</h2>
        {islands.length ? (
          <ul>
            {islands.map((island) => (
              <li key={island.slug}>
                <strong>{island.title}</strong> — {island.theme}. {island.summary}
                {island.preview ? ' Local preview concept.' : ''}
              </li>
            ))}
          </ul>
        ) : (
          <p>Project islands are held for review. The work and recruiter views remain open.</p>
        )}
        <p>
          Curiosity travels in ice blue, purpose in amber, and the full story stays on the
          cinematic homepage until this world earns its place.
        </p>
      </section>
    </main>
  )
}
