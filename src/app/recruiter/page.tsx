import Link from 'next/link'
import { getSiteContent } from '@/content'
import { contactHref } from '@/content/career'
import { resumeBytes } from '@/lib/resume'
import { Blueprint } from '@/components/recruiter/blueprint'
import { ExperienceList } from '@/components/recruiter/experience'
import { Skills } from '@/components/recruiter/skills'
import { SelectedWork } from '@/components/recruiter/work'
import { PrintButton } from '@/components/recruiter/print-button'
import { pageMetadata } from '@/lib/page-metadata'
import './recruiter.css'

export const metadata = pageMetadata(
  '/recruiter',
  'Recruiter view',
  'Omar Salauddin’s professional profile and selected work.',
)

export default async function RecruiterPage() {
  const { profile, career, projects } = await getSiteContent()
  const review = career.evidence.some((e) => e.status !== 'approved')
  const experience = career.experience.length > 0
  const skills = career.skills.length > 0
  const work = projects.length > 0 || career.examples.length > 0
  const available = !!(await resumeBytes(career))
  return (
    <main id="main" className="page-shell recruiter">
      <header className="identity">
        <div>
          <p className="eyebrow">
            <span className="signal-dot" aria-hidden="true" />
            Recruiter view
          </p>
          <h1>{profile.displayName}</h1>
          {profile.roleLine && <p className="profession">{profile.roleLine}</p>}
          <p className="background">{career.summary?.text ?? profile.headline}</p>
          {review && (
            <p className="review-status">
              Private draft · Career details and wording await approval.
            </p>
          )}
        </div>
        <Blueprint />
      </header>
      <div className="profile-row profile-nav">
        <nav aria-label="Profile sections">
          {experience && <a href="#career">Experience</a>}
          {skills && <a href="#skills">Skills</a>}
          {work ? (
            <a href="#projects">Projects</a>
          ) : (
            <Link className="text-link" href="/work">
              View selected work <span aria-hidden="true">↗</span>
            </Link>
          )}
          <a href="#contact-info">Contact</a>
        </nav>
        <div className="profile-tools">
          {available && (
            <a className="button button-primary" href="/recruiter/resume" download>
              Download résumé <span aria-hidden="true">↓</span>
            </a>
          )}
          <PrintButton />
        </div>
      </div>
      {(experience || skills) && (
        <div className="credentials">
          {experience && <ExperienceList career={career} />}
          {skills && <Skills career={career} projects={projects} />}
        </div>
      )}
      {work && <SelectedWork career={career} projects={projects} />}
      <section id="contact-info" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact &amp; résumé</h2>
        <div className="contact-options">
          {career.contacts.map((c) => (
            <a key={c.kind} href={contactHref(c)}>
              {c.kind === 'email' ? c.value : c.kind === 'linkedin' ? 'LinkedIn' : 'GitHub'}
            </a>
          ))}
          {!career.contacts.length && <p>Contact details are private.</p>}
          {available ? (
            <a href="/recruiter/resume" download>
              Résumé (PDF)
            </a>
          ) : (
            <p>Résumé download is currently unavailable.</p>
          )}
        </div>
      </section>
    </main>
  )
}
