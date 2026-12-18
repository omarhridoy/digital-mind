import type { ProjectContent } from './schema'

export const groups = {
  backend: 'Backend engineering',
  frontend: 'Frontend engineering',
  data: 'Databases & data engineering',
  ai: 'AI & LLM engineering',
  cloud: 'Infrastructure, cloud & DevOps',
  enterprise: 'Enterprise & ERP systems',
  architecture: 'Architecture & testing',
} as const

export type Group = keyof typeof groups
export type Evidence = {
  id: string
  source: 'resume' | 'implementation' | 'owner'
  status: 'proposed' | 'documented' | 'demonstrated' | 'approved'
  reviewedOn: string
}
export type Skill = { id: string; group: Group; label: string }
export type Statement = {
  id: string
  kind: 'responsibility' | 'contribution' | 'achievement'
  text: string
  evidenceId: string
  skills: string[]
}
export type Employment = {
  id: string
  title: string
  employer?: string
  client?: string
  contract?: boolean
  start: string
  end: string
  evidenceId: string
  statements: Statement[]
}
export type Contact = {
  kind: 'email' | 'linkedin' | 'github'
  value: string
  evidenceId: string
}
export type Resume = { sha256: string; version: string; evidenceId: string }
export type Career = {
  summary?: { text: string; evidenceId: string }
  roleEvidenceId?: string
  experience: Employment[]
  skills: Skill[]
  evidence: Evidence[]
  examples: (Statement & { projectId: string })[]
  contacts: Contact[]
  resume?: Resume
}

export function emptyCareer(): Career {
  return { experience: [], skills: [], evidence: [], examples: [], contacts: [] }
}

export function contactHref({ kind, value }: Contact) {
  if (
    kind === 'email' &&
    /^[a-z0-9_+-]+(?:\.[a-z0-9_+-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(value)
  )
    return 'mailto:' + value
  if (kind === 'linkedin' && /^https:\/\/(?:www\.)?linkedin\.com\/in\/[a-z0-9_-]+\/?$/i.test(value))
    return value
  if (kind === 'github' && /^https:\/\/github\.com\/[a-z0-9]+(?:-[a-z0-9]+)*\/?$/i.test(value))
    return value
  throw Error('Unsafe contact destination')
}

export function month(value: string) {
  return new Intl.DateTimeFormat('en-AU', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value + '-01T00:00:00Z'))
}

export function chronological(roles: Employment[]) {
  return [...roles].sort((a, b) => b.start.localeCompare(a.start) || a.id.localeCompare(b.id))
}

// The same associations power both directions of navigation and the print index.
export function sources(career: Career, projects: ProjectContent[]) {
  return [
    ...chronological(career.experience).flatMap((role) =>
      role.statements.map((item) => ({ item, label: role.title })),
    ),
    ...career.examples.map((item) => ({
      item,
      label:
        item.projectId === 'portfolio'
          ? 'The Digital Mind'
          : projects.find((p) => p.id === item.projectId)!.title,
    })),
  ]
}

const validMonth = /^\d{4}-(0[1-9]|1[0-2])$/
export function validateCareer(c: Career, projects: ProjectContent[], preview: boolean) {
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Australia/Adelaide' }).format(
    new Date(),
  )
  const ids = new Set<string>()
  const used = new Set<string>()
  const proof = new Map(c.evidence.map((e) => [e.id, e]))
  function identify(id: string) {
    if (!/^[a-z][a-z0-9-]*$/.test(id) || ids.has(id)) throw Error('Invalid or duplicate career ID')
    ids.add(id)
  }
  function evidence(id: string, requireApproval = false) {
    const e = proof.get(id)
    if (!e) throw Error('Missing evidence')
    if ((!preview || requireApproval) && e.status !== 'approved')
      throw Error('Unapproved career content')
    return e
  }
  for (const e of c.evidence) {
    identify(e.id)
    if (
      !['resume', 'implementation', 'owner'].includes(e.source) ||
      !['proposed', 'documented', 'demonstrated', 'approved'].includes(e.status) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(e.reviewedOn) ||
      e.reviewedOn > today ||
      new Date(e.reviewedOn).toISOString().slice(0, 10) !== e.reviewedOn
    )
      throw Error('Invalid evidence')
    evidence(e.id)
  }
  if (c.roleEvidenceId) evidence(c.roleEvidenceId)
  if (c.summary) {
    evidence(c.summary.evidenceId)
    if (!c.summary.text.trim()) throw Error('Empty background')
  }
  for (const skill of c.skills) {
    identify(skill.id)
    if (!skill.label.trim() || !Object.hasOwn(groups, skill.group)) throw Error('Invalid skill')
  }
  function checkItem(item: Statement) {
    identify(item.id)
    const e = evidence(item.evidenceId)
    if (!item.text.trim() || !['responsibility', 'contribution', 'achievement'].includes(item.kind))
      throw Error('Invalid statement')
    if (new Set(item.skills).size !== item.skills.length) throw Error('Duplicate skill association')
    for (const id of item.skills) {
      if (!c.skills.some((skill) => skill.id === id) || e.status === 'proposed')
        throw Error('Unsupported skill')
      used.add(id)
    }
  }
  for (const role of c.experience) {
    identify(role.id)
    evidence(role.evidenceId)
    if (
      !role.title.trim() ||
      !role.statements.length ||
      (role.employer !== undefined && !role.employer.trim()) ||
      (role.client !== undefined &&
        (!role.client.trim() ||
          !role.employer ||
          role.employer.trim().toLowerCase() === role.client.trim().toLowerCase()))
    )
      throw Error('Invalid employment or client')
    if (
      !validMonth.test(role.start) ||
      role.start > today.slice(0, 7) ||
      (!(preview && role.end === 'unconfirmed') &&
        role.end !== 'present' &&
        (!validMonth.test(role.end) || role.end < role.start || role.end > today.slice(0, 7)))
    )
      throw Error('Invalid employment dates')
    role.statements.forEach(checkItem)
  }
  for (const item of c.examples) {
    if (item.projectId !== 'portfolio' && !projects.some((p) => p.id === item.projectId))
      throw Error('Missing project')
    checkItem(item)
  }
  if (used.size !== c.skills.length) throw Error('Skill requires a role or project')
  for (const contact of c.contacts) {
    evidence(contact.evidenceId, true)
    contactHref(contact)
  }
  if (new Set(c.contacts.map((x) => x.kind)).size !== c.contacts.length)
    throw Error('Duplicate contact')
  if (c.resume) {
    evidence(c.resume.evidenceId, true)
    if (!/^[a-f0-9]{64}$/.test(c.resume.sha256) || !c.resume.version.trim())
      throw Error('Invalid résumé version')
  }
}
