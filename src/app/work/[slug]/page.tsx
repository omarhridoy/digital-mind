import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSiteContent } from '@/content'
import { mindHref } from '@/content/mind'
import { getMindGraph } from '@/content/mind-server'
import { CaseStudyView } from '@/components/case-study'
import { pageMetadata } from '@/lib/page-metadata'

type ProjectRouteProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const { projects } = await getSiteContent()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params
  const { projects } = await getSiteContent()
  const project = projects.find((item) => item.slug === slug)

  if (project?.visibility !== 'public') {
    return { title: 'Work', alternates: null, openGraph: null }
  }
  return pageMetadata('/work/' + project.slug, project.title, project.caseStudy?.shortSummary)
}

export default async function ProjectPage({ params }: ProjectRouteProps) {
  const { slug } = await params
  const content = await getSiteContent()
  const { projects, career } = content
  const project = projects.find((item) => item.slug === slug)

  if (!project) notFound()
  if (project.caseStudy) {
    const { nodes } = await getMindGraph(content)
    const node = nodes.find(({ link }) => link?.href === '/work/' + slug)
    return (
      <CaseStudyView
        project={project}
        study={project.caseStudy}
        career={career}
        projects={projects}
        mindLink={node && mindHref({ node: node.id })}
      />
    )
  }

  return (
    <main id="main" className="page-shell inner-page project-detail">
      <Link className="back-link" href="/work">
        ← All work
      </Link>
      <header className="page-intro">
        <p className="eyebrow">{project.theme} · Concept preview</p>
        <h1>{project.title}</h1>
        <p className="intro-copy">{project.summary}</p>
      </header>
      <section className="detail-panel" aria-labelledby="direction-title">
        <p className="eyebrow">Creative direction</p>
        <h2 id="direction-title">{project.concept}</h2>
        <p>
          This is a design concept only. Product status, implementation, outcomes and personal
          contributions have not been verified for publication.
        </p>
      </section>
      <Link className="button button-outline" href="/work">
        Return to selected work
      </Link>
    </main>
  )
}
