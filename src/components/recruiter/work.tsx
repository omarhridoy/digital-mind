import Link from 'next/link'
import type { SiteContent } from '@/content/schema'
import { Claim } from './experience'
import { projectStages } from '@/content/projects'

export function SelectedWork({ projects, career }: Pick<SiteContent, 'projects' | 'career'>) {
  const demo = career.examples.filter((item) => item.projectId === 'portfolio')
  return (
    <section className="profile-work" id="projects" aria-labelledby="projects-heading">
      <div className="profile-row">
        <h2 id="projects-heading">Selected projects</h2>
        <Link className="text-link" href="/work">
          View selected work <span aria-hidden="true">↗</span>
        </Link>
      </div>
      {demo.length > 0 && (
        <article className="portfolio-demo">
          <h3>
            <Link href="/#experience" prefetch={false}>
              The Digital Mind <span aria-hidden="true">↗</span>
            </Link>
          </h3>
          {demo.map((item) => (
            <Claim key={item.id} item={item} career={career} />
          ))}
        </article>
      )}
      {projects.length > 0 && (
        <div className="project-summaries">
          {projects.map((project) => (
            <article key={project.id} className={'summary-' + project.slug}>
              <p className="eyebrow">
                {project.caseStudy
                  ? projectStages[project.caseStudy.status]
                  : 'Concept · ' + project.theme}
              </p>
              <h3>
                <Link href={'/work/' + project.slug} prefetch={false}>
                  {project.title} <span aria-hidden="true">↗</span>
                </Link>
              </h3>
              <p>{project.caseStudy?.shortSummary ?? project.summary}</p>
              {!!project.caseStudy?.technologies.length && (
                <p className="profile-project-stack">
                  {project.caseStudy.technologies.map((tech) => tech.label).join(' · ')}
                </p>
              )}
              {career.examples
                .filter((item) => item.projectId === project.id)
                .map((item) => (
                  <Claim key={item.id} item={item} career={career} />
                ))}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
