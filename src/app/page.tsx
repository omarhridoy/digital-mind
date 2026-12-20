import Image from 'next/image'
import Link from 'next/link'
import { getSiteContent } from '@/content'
import { chronological, contactHref, month } from '@/content/career'
import { ArchitectClusters } from '@/components/architect-clusters'
import { CreatorGallery } from '@/components/creator-gallery'
import { getHomeStory } from '@/content/home-story'
import { isStoryChapter, orderMemories } from '@/content/story'
import { ProjectCard } from '@/components/project-card'
import { MemoryGallery } from '@/components/story/memory-gallery'
import { Experience } from '@/components/living-core/experience'
import { chapters, type ChapterId } from '@/components/living-core/chapters'
import { pageMetadata } from '@/lib/page-metadata'
import './journey.css'
import './story.css'

export const metadata = pageMetadata('/')

const heroSizes = '(max-width: 760px) 100vw, (max-width: 1700px) 64vw, 1088px'
const heroSources =
  '/images/living-core-480.webp 480w, /images/living-core-768.webp 768w, /images/living-core-1152.webp 1152w, /images/living-core.webp 1536w'

function Still({ id }: { id: ChapterId }) {
  const hero = id === 'home'
  const detail = id === 'curiosity'
  return (
    <div className={detail ? 'still-frame still-detail' : 'still-frame'} aria-hidden={!hero}>
      <div className="hero-art-wrap">
        {hero || detail ? (
          // Both poses share one responsive image resource. Cold requests can
          // serve it directly from static storage.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="hero-art"
            src="/images/living-core.webp"
            srcSet={heroSources}
            sizes={heroSizes}
            alt={
              hero
                ? 'An asymmetric living network of ice-blue filaments and amber pathways against deep blue-black space.'
                : ''
            }
            width={1536}
            height={1024}
            fetchPriority={hero ? 'high' : undefined}
            loading={hero ? 'eager' : 'lazy'}
          />
        ) : (
          <Image
            className="hero-art"
            src={'/images/' + id + '.webp'}
            alt=""
            width={921}
            height={793}
            sizes={heroSizes}
          />
        )}
      </div>
    </div>
  )
}

export default async function HomePage() {
  const content = await getSiteContent()
  const { profile, projects, mind, career } = content
  const { story, review } = await getHomeStory(content)
  const bridge = story?.bridge
  const featured = bridge && projects.find((project) => project.id === bridge.projectId)
  const memories = story?.memories ? orderMemories(story.memories) : []
  const latest = chronological(career.experience)[0]
  const focus = latest?.statements.flatMap((item) => item.skills) ?? []
  const skillNames = career.skills
    .filter((skill) => focus.includes(skill.id))
    .slice(0, 3)
    .map((skill) => skill.label)

  return (
    <main id="main">
      <link
        rel="preload"
        as="image"
        imageSrcSet={heroSources}
        imageSizes={heroSizes}
        fetchPriority="high"
      />
      <div className="journey">
        <Experience />
        <section id="home" className="hero" aria-labelledby="hero-title">
          <span className="chapter-alias" id="consciousness" />
          <Still id="home" />
          <div className="page-shell">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span className="signal-dot" aria-hidden="true" />
                {profile.displayName}
              </p>
              <h1 id="hero-title" aria-label={profile.headline}>
                I build with <span className="word-ice">curiosity.</span>
                <br />I rebuild with <span className="word-amber">purpose.</span>
              </h1>
              {profile.roleLine ? <p className="role-line">{profile.roleLine}</p> : null}
              <div className="hero-actions">
                <Link className="button button-primary" href="/work" prefetch={false}>
                  Explore the work <span aria-hidden="true">↗</span>
                </Link>
                <Link className="button button-quiet" href="/mind" prefetch={false}>
                  Enter the mind <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
            <a className="scroll-cue" href="#curiosity">
              <span aria-hidden="true">↓</span> Scroll to explore
            </a>
          </div>
        </section>
        {chapters.slice(1).map(({ id, anchor, label }, i) => {
          const node = mind.nodes.find((item) => item.id === id)!
          const next = chapters[i + 2]
          const editorial = isStoryChapter(id) ? story?.chapters[id] : undefined
          return (
            <section
              key={id}
              className={'chapter ' + id + (editorial ? ' story-editorial' : '')}
              id={anchor}
              aria-labelledby={id + '-title'}
              tabIndex={-1}
            >
              {id !== anchor && <span className="chapter-alias" id={id} />}
              <Still id={id} />
              <div className="page-shell">
                <div className="chapter-copy">
                  {(!editorial || review) && (
                    <p className="eyebrow">
                      {editorial ? (
                        'Private story draft'
                      ) : (
                        <>
                          {`0${i + 2} / 07`} <span aria-hidden="true" /> The Digital Mind
                        </>
                      )}
                    </p>
                  )}
                  <h2 id={id + '-title'}>{editorial ? 'The ' + label : label}</h2>
                  {editorial ? (
                    <div className="story-prose">
                      <p className="story-lead">{editorial.lead}</p>
                      {editorial.paragraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  ) : id === 'architect' && latest && skillNames.length ? (
                    <p>
                      {latest.title}
                      <br />
                      {skillNames.join(' · ')}
                    </p>
                  ) : id === 'creations' && projects.some((project) => project.caseStudy) ? (
                    <p>
                      Curiosity and purpose take shape in three products, each with a different
                      problem to solve.
                    </p>
                  ) : (
                    <p>{node.description}</p>
                  )}
                  {id === 'interruption' && memories.length > 0 && (
                    <MemoryGallery photos={memories} />
                  )}
                  {id === 'reconnection' && bridge && featured && (
                    <aside
                      className="story-bridge"
                      aria-label={'From purpose to ' + featured.title}
                    >
                      <p>{bridge.note}</p>
                      <Link className="text-link" href={'/work/' + featured.slug} prefetch={false}>
                        Explore {featured.title} <span aria-hidden="true">↗</span>
                      </Link>
                      {featured.visibility === 'local-preview' && (
                        <span>{featured.caseStudy ? 'Private case study' : 'Concept preview'}</span>
                      )}
                    </aside>
                  )}
                  {id === 'architect' && career.experience.length > 0 && (
                    <ArchitectClusters
                      stages={[...career.experience]
                        .sort((a, b) => a.start.localeCompare(b.start))
                        .map((role) => ({
                          id: role.id,
                          title: role.employer ?? role.title,
                          period:
                            month(role.start) +
                            ' – ' +
                            (role.end === 'unconfirmed' || role.end === 'present'
                              ? 'present'
                              : month(role.end)),
                          statements: role.statements.map((item) => item.text),
                        }))}
                    />
                  )}
                  {id === 'architect' && (
                    <Link className="text-link career-link" href="/recruiter">
                      {latest ? 'Experience & skills' : 'Recruiter view'}{' '}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  )}
                  {id === 'creations' && projects.length > 0 && (
                    <CreatorGallery
                      projects={projects.map((project) => ({
                        id: project.id,
                        slug: project.slug,
                        title: project.title,
                        theme: project.theme,
                        summary: project.summary,
                        concept: project.caseStudy ? project.caseStudy.category : project.concept,
                        variant:
                          project.caseStudy?.preview?.variant ??
                          (project.id === 'rupo'
                            ? 'timeline'
                            : project.id === 'territory'
                              ? 'map'
                              : 'care'),
                        architectureTitle: project.caseStudy
                          ? project.caseStudy.architecture.title
                          : 'Concept structure',
                        nodes: project.caseStudy
                          ? project.caseStudy.architecture.steps.map((step) => ({
                              label: step.label,
                              boundary: step.boundary,
                              detail: step.detail,
                            }))
                          : [
                              { label: project.theme, detail: project.summary },
                              {
                                label: project.concept,
                                detail:
                                  project.title +
                                  ' is organised around its ' +
                                  project.concept.toLowerCase() +
                                  '.',
                              },
                              {
                                label: 'Case study',
                                detail: 'More detail lives in the case study.',
                              },
                            ],
                      }))}
                    />
                  )}
                  <div className="chapter-actions">
                    {next && (
                      <a className="text-link" href={'#' + next.anchor}>
                        {next.label}
                        <span aria-hidden="true">↓</span>
                      </a>
                    )}
                    {(id === 'architect' || id === 'interruption') && (
                      <a className="text-link story-skip" href="#work">
                        Skip to work <span aria-hidden="true">↓</span>
                      </a>
                    )}
                    {(!next || id === 'curiosity') && (
                      <a className="text-link" href="#selected-work">
                        {next ? 'Continue to work' : 'See selected work'}{' '}
                        <span aria-hidden="true">↓</span>
                      </a>
                    )}
                    {!next &&
                      career.contacts.map((contact) => (
                        <a
                          key={contact.kind}
                          className="text-link"
                          href={contactHref(contact)}
                          {...(contact.kind !== 'email'
                            ? { target: '_blank', rel: 'noreferrer' }
                            : {})}
                        >
                          {contact.kind === 'email'
                            ? contact.value
                            : contact.kind === 'linkedin'
                              ? 'LinkedIn'
                              : 'GitHub'}{' '}
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    {!next && (
                      <a className="text-link" href="#home">
                        Back to start <span aria-hidden="true">↑</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )
        })}
      </div>
      <div className="page-shell">
        <section
          className="content-section work-preview"
          id="selected-work"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="work-title">Ideas made for people.</h2>
            </div>
            <Link className="text-link" href="/work">
              View all work <span aria-hidden="true">↗</span>
            </Link>
          </div>
          {projects.length > 0 ? (
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p className="empty-state">Project details are held for review before publication.</p>
          )}
        </section>

        <section className="mind-invite" aria-labelledby="mind-invite-title">
          <div>
            <p className="eyebrow">Neural Universe</p>
            <h2 id="mind-invite-title">A map of the ideas behind the work.</h2>
          </div>
          <Link className="button button-outline" href="/mind" prefetch={false}>
            Explore My Mind <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </div>
    </main>
  )
}
