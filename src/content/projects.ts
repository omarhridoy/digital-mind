import type { Career } from './career'
import type { ProjectContent } from './schema'

export const claimLabels = {
  'code-verified': 'Code verified',
  'owner-confirmed': 'Owner confirmed',
  'documented-design': 'Documented design',
  'in-progress': 'Work in progress',
  planned: 'Planned',
  unverified: 'Awaiting verification',
} as const

export const projectStages = {
  'development-prototype': 'Development prototype',
  'development-build': 'Development build',
  'pilot-development': 'Pilot development',
  released: 'Released',
} as const

export const sectionLabels = {
  motivation: 'Motivation',
  decisions: 'Behind the build',
  privacy: 'Security & privacy',
  testing: 'Testing & reliability',
  next: 'What comes next',
} as const

type ClaimState = keyof typeof claimLabels
type Evidence = { id: string; state: ClaimState; reviewedOn: string; approvalId?: string }
type Claim = { text: string; evidenceId: string }
type DiagramStep = {
  label: string
  boundary: string
  detail: string
  receives?: string
  evidenceId: string
}

export type CaseStudy = {
  category: string
  shortSummary: string
  overview: Claim
  status: keyof typeof projectStages
  statusDetail: Claim
  contribution?: Claim
  lastReviewedOn: string
  approval: 'pending' | 'approved'
  approvalId?: string
  graphApprovalId?: string
  evidence: Evidence[]
  technologies: { id: string; label: string; evidenceId: string }[]
  skillIds?: string[]
  relatedProjectIds?: string[]
  demo?: { label: string; href: string; evidenceId: string; approvalId: string }
  preview?: {
    variant: 'care' | 'timeline' | 'map'
    title: string
    caption: string
    rows: { label: string; value: string }[]
    screenshot?: { src: string; alt: string; width: number; height: number; approvalId: string }
  }
  architecture: { title: string; summary: string; steps: DiagramStep[] }
  sections: { kind: keyof typeof sectionLabels; title?: string; claims: Claim[] }[]
}

const id = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/
const routeSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const localImage = /^\/images\/projects\/[a-f0-9]{64}\.webp$/
const date = /^\d{4}-\d{2}-\d{2}$/

function validDate(value: string) {
  const parsed = new Date(value)
  return date.test(value) && Number.isFinite(+parsed) && parsed.toISOString().startsWith(value)
}

export function attachCaseStudies(projects: ProjectContent[], drafts: Record<string, CaseStudy>) {
  for (const [key, draft] of Object.entries(drafts)) {
    if (!projects.some((project) => project.id === key) || draft?.approval !== 'pending')
      throw Error('Invalid private case study')
  }
  return projects.map((project) =>
    project.visibility === 'local-preview' && Object.hasOwn(drafts, project.id)
      ? { ...project, caseStudy: drafts[project.id] }
      : project,
  )
}

export function validateProjects(projects: ProjectContent[], career: Career, preview: boolean) {
  for (const project of projects) {
    const isPublic = project.visibility === 'public'
    if (!preview && project.visibility === 'local-preview')
      throw Error('Preview content in public dataset')
    if (
      !(isPublic || (preview && project.visibility === 'local-preview')) ||
      !id.test(project.id) ||
      project.id === 'portfolio' ||
      !routeSlug.test(project.slug)
    )
      throw Error('Invalid project reference or visibility')

    const study = project.caseStudy
    if (!study && !isPublic) continue
    if (
      !study ||
      (isPublic
        ? study.approval !== 'approved' || !id.test(study.approvalId ?? '')
        : study.approval !== 'pending' || study.approvalId !== undefined)
    )
      throw Error('Missing case study approval')
    if (
      study.graphApprovalId !== undefined &&
      (!isPublic || !id.test(study.graphApprovalId) || study.graphApprovalId === study.approvalId)
    )
      throw Error('Graph approval requires public case study approval')
    if (
      !Object.hasOwn(projectStages, study.status) ||
      !validDate(study.lastReviewedOn) ||
      !study.category.trim() ||
      !study.shortSummary.trim()
    )
      throw Error('Invalid case study summary')

    const evidence = new Map<string, Evidence>()
    for (const item of study.evidence) {
      if (
        !id.test(item.id) ||
        evidence.has(item.id) ||
        !Object.hasOwn(claimLabels, item.state) ||
        !validDate(item.reviewedOn) ||
        item.reviewedOn > study.lastReviewedOn ||
        (isPublic && (!id.test(item.approvalId ?? '') || item.state === 'unverified'))
      )
        throw Error('Invalid project evidence')
      evidence.set(item.id, item)
    }
    function verify({ text, evidenceId }: Claim) {
      const record = evidence.get(evidenceId)
      if (!text.trim() || !record) throw Error('Missing project claim evidence')
      return record
    }
    verify(study.overview)
    const status = verify(study.statusDetail)
    if (study.status === 'released' && status.state !== 'owner-confirmed')
      throw Error('Release status needs owner confirmation')
    if (study.contribution && verify(study.contribution).state !== 'owner-confirmed')
      throw Error('Project attribution needs owner confirmation')

    const technologies = new Set<string>()
    for (const { id: techId, label, evidenceId } of study.technologies) {
      if (
        !id.test(techId) ||
        technologies.has(techId) ||
        verify({ text: label, evidenceId }).state !== 'code-verified'
      )
        throw Error('Invalid technology reference')
      technologies.add(techId)
    }
    for (const skillId of study.skillIds ?? []) {
      if (
        !career.skills.some((skill) => skill.id === skillId) ||
        !career.examples.some(
          (item) => item.projectId === project.id && item.skills.includes(skillId),
        )
      )
        throw Error('Missing project skill evidence')
    }
    for (const related of study.relatedProjectIds ?? []) {
      if (
        related === project.id ||
        !projects.some((item) => item.id === related && (!isPublic || item.visibility === 'public'))
      )
        throw Error('Invalid related project')
    }
    if (study.demo) {
      const { href, label, evidenceId, approvalId } = study.demo
      const url = new URL(href)
      if (
        url.protocol !== 'https:' ||
        url.username ||
        url.password ||
        !url.hostname.includes('.') ||
        !id.test(approvalId) ||
        !verify({ text: label, evidenceId }).approvalId
      )
        throw Error('Unapproved demo')
    }
    if (study.preview) {
      const { title, caption, variant, rows, screenshot } = study.preview
      if (
        !title.trim() ||
        !caption.trim() ||
        !['care', 'timeline', 'map'].includes(variant) ||
        (variant !== 'map' && !rows.length) ||
        rows.some(({ label, value }) => !label.trim() || !value.trim())
      )
        throw Error('Invalid project preview')
      if (
        screenshot &&
        (!localImage.test(screenshot.src) ||
          !screenshot.alt.trim() ||
          !id.test(screenshot.approvalId) ||
          ![screenshot.width, screenshot.height].every((n) => Number.isInteger(n) && n > 0))
      )
        throw Error('Unapproved project screenshot')
    }
    const { title, summary, steps } = study.architecture
    if (!title.trim() || !summary.trim() || steps.length < 2)
      throw Error('Missing project architecture')
    for (const [index, step] of steps.entries()) {
      if (!step.label.trim() || !step.boundary.trim() || (index > 0 && !step.receives?.trim()))
        throw Error('Invalid architecture flow')
      verify({ text: step.detail, evidenceId: step.evidenceId })
    }
    const sections = new Set<string>()
    for (const section of study.sections) {
      if (
        !Object.hasOwn(sectionLabels, section.kind) ||
        sections.has(section.kind) ||
        !section.claims.length
      )
        throw Error('Invalid case study section')
      sections.add(section.kind)
      section.claims.forEach(verify)
    }
  }
}
