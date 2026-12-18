import type { SiteContent } from './schema'
import { groups } from './career'
import { claimLabels, projectStages } from './projects'
import {
  regions,
  regionAnchor,
  relations,
  type Region,
  type Position,
  type GraphNode,
  type GraphEdge,
  type MindGraph,
  type MindLink,
} from './mind'

type Source =
  | { kind: 'profile' }
  | { kind: 'chapter'; id: string; label?: string }
  | { kind: 'concept'; label: string; description: string; context?: string }
  | { kind: 'project' | 'role' | 'skill'; id: string }
  | { kind: 'technology'; project: string; id: string }
  | { kind: 'architecture'; project: string; id: string; step: number }

type Proof =
  { kind: 'career'; statement: string } | { kind: 'project'; project: string; id: string }
type NodeSpec = { id: string; region: Region; offset?: Position; source: Source; approval?: string }
type EdgeSpec = Omit<GraphEdge, 'evidence'> & { proof?: Proof; approval?: string }
export type MindManifest = { nodes: NodeSpec[]; edges: EdgeSpec[] }

// These overview nodes point only to existing approved portfolio material.
export const overview: MindManifest = {
  nodes: [
    { id: 'omar', region: 'centre', source: { kind: 'profile' } },
    { id: 'curiosity', region: 'values', offset: [-0.5, 0.35, 0], source: { kind: 'chapter', id: 'curiosity' } },
    { id: 'architect', region: 'knowledge', source: { kind: 'chapter', id: 'architect' } },
    {
      id: 'experience',
      region: 'experience',
      source: { kind: 'chapter', id: 'architect', label: 'Experience' },
      offset: [0.4, 0.3, 0],
    },
    {
      id: 'interruption',
      region: 'memories',
      source: { kind: 'chapter', id: 'interruption' },
    },
    {
      id: 'reconnection',
      region: 'values',
      offset: [0.5, -0.3, 0],
      source: { kind: 'chapter', id: 'reconnection' },
    },
    { id: 'creations', region: 'creations', source: { kind: 'chapter', id: 'creations' } },
    { id: 'becoming', region: 'future', source: { kind: 'chapter', id: 'becoming' } },
    {
      id: 'future-applied-ai',
      region: 'future',
      offset: [-0.95, 0.45, 0.25],
      approval: 'owner-approval-2026-12-18',
      source: {
        kind: 'concept',
        label: 'Applied AI Engineering',
        description:
          'The next chapter: heading towards applied AI as the next target for roles.',
        context: 'Next role target',
      },
    },
  ],
  edges: [
    {
      id: 'omar-curiosity',
      from: 'omar',
      to: 'curiosity',
      type: 'explores',
      explanation: 'Curiosity opens the portfolio’s first pathways.',
    },
    {
      id: 'curiosity-architect',
      from: 'curiosity',
      to: 'architect',
      type: 'motivates',
      explanation: 'Asking how something works is the starting point for giving an idea structure.',
    },
    {
      id: 'architect-experience',
      from: 'architect',
      to: 'experience',
      type: 'part_of',
      explanation: 'The Architect chapter is where professional experience takes structure.',
    },
    {
      id: 'experience-interruption',
      from: 'experience',
      to: 'interruption',
      type: 'related_to',
      explanation: 'The journey quiets after the Architect chapter; the story pauses here.',
    },
    {
      id: 'interruption-reconnection',
      from: 'interruption',
      to: 'reconnection',
      type: 'related_to',
      explanation: 'Warm paths find their way back into the network after the pause.',
    },
    {
      id: 'reconnection-creations',
      from: 'reconnection',
      to: 'creations',
      type: 'motivates',
      explanation: 'Reconnection carries purpose outward into the work.',
    },
    {
      id: 'architect-creations',
      from: 'architect',
      to: 'creations',
      type: 'related_to',
      explanation: 'Creations brings the architecture chapter’s focus on building into the work.',
    },
    {
      id: 'creations-becoming',
      from: 'creations',
      to: 'becoming',
      type: 'related_to',
      explanation: 'The closing chapter brings the paths from the work back together.',
    },
    {
      id: 'becoming-future-applied-ai',
      from: 'becoming',
      to: 'future-applied-ai',
      type: 'part_of',
      explanation: 'The next chapter taking shape.',
      approval: 'owner-approval-2026-12-18',
    },
    {
      id: 'omar-becoming',
      from: 'omar',
      to: 'becoming',
      type: 'explores',
      explanation: 'Becoming returns to the opening theme of building with purpose.',
    },
  ],
}

const identifier = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/
const chapterAnchors: Record<string, string> = {
  curiosity: 'curiosity',
  architect: 'experience',
  interruption: 'story',
  reconnection: 'purpose',
  creations: 'work',
  becoming: 'contact',
}

function projectFor(content: SiteContent, id: string, preview: boolean) {
  const project = content.projects.find((item) => item.id === id)
  if (
    !project?.caseStudy ||
    (!preview && (project.visibility !== 'public' || !project.caseStudy.graphApprovalId))
  )
    throw Error('Graph case study is unavailable or lacks graph approval')
  return { project, study: project.caseStudy, href: '/work/' + project.slug }
}

function positionFor({ region, offset = [0, 0, 0] }: NodeSpec): Position {
  if (
    !Array.isArray(offset) ||
    offset.length !== 3 ||
    !offset.every((n) => Number.isFinite(n) && Math.abs(n) <= 2)
  )
    throw Error('Invalid graph layout offset')
  const [x, y, z] = regionAnchor(region)
  return [x + offset[0], y + offset[1], z + offset[2]]
}

function resolveNode(
  source: Source,
  content: SiteContent,
  preview: boolean,
): Omit<GraphNode, 'id' | 'region' | 'position'> {
  const { career } = content
  switch (source.kind) {
    case 'profile':
      return {
        label: content.profile.displayName,
        description: content.profile.headline,
        link: { label: 'Visit the Living Core', href: '/' },
      }
    case 'chapter': {
      const node = content.mind.nodes.find((item) => item.id === source.id)
      if (!node || !Object.hasOwn(chapterAnchors, source.id))
        throw Error('Invalid graph chapter route')
      return {
        label: source.label ?? node.label,
        description: node.description,
        link: { label: 'Read the chapter', href: '/#' + chapterAnchors[source.id] },
      }
    }
    case 'concept':
      return { label: source.label, description: source.description, context: source.context }
    case 'project': {
      const draft = content.projects.find((item) => item.id === source.id)
      if (preview && draft && !draft.caseStudy)
        return {
          label: draft.title,
          description: draft.summary,
          context: 'Local preview concept',
          link: { label: 'Open case study', href: '/work/' + draft.slug },
        }
      const { project, study, href } = projectFor(content, source.id, preview)
      return {
        label: project.title,
        description: study.shortSummary,
        context: projectStages[study.status],
        link: { label: 'Open case study', href },
      }
    }
    case 'role': {
      const role = career.experience.find((item) => item.id === source.id)
      if (!role) throw Error('Missing graph role')
      return {
        label: role.employer ?? role.title,
        description: role.statements[0].text,
        link: {
          label: 'Read professional evidence',
          href: '/recruiter#proof-' + role.statements[0].id,
        },
      }
    }
    case 'skill': {
      const skill = career.skills.find((item) => item.id === source.id)
      const statement = [
        ...career.experience.flatMap((role) => role.statements),
        ...career.examples,
      ].find((item) => item.skills.includes(source.id))
      if (!skill || !statement) throw Error('Missing graph skill evidence')
      return {
        label: skill.label,
        description: statement.text,
        context: groups[skill.group],
        link: { label: 'Read skill evidence', href: '/recruiter#proof-' + statement.id },
      }
    }
    case 'technology': {
      const { project, study, href } = projectFor(content, source.project, preview)
      const technology = study.technologies.find((item) => item.id === source.id)
      if (!technology) throw Error('Missing graph technology evidence')
      return {
        label: technology.label,
        description: `Part of the documented technology stack for ${project.title}.`,
        link: { label: 'Read the engineering case study', href },
      }
    }
    case 'architecture': {
      const { study, href } = projectFor(content, source.project, preview)
      const step = study.architecture.steps[source.step]
      const evidence = study.evidence.find((item) => item.id === source.id)
      if (!step || step.evidenceId !== source.id || !evidence)
        throw Error('Missing graph architecture evidence')
      return {
        label: step.label,
        description: step.detail,
        context: claimLabels[evidence.state],
        link: { label: 'Read the architecture', href: href + '#architecture' },
      }
    }
    default:
      throw Error('Invalid graph source')
  }
}

function resolveProof(
  proof: Proof,
  content: SiteContent,
  preview: boolean,
  endpoints: Source[],
): MindLink {
  if (proof.kind === 'career') {
    const role = content.career.experience.find((item) =>
      item.statements.some((statement) => statement.id === proof.statement),
    )
    const item =
      role?.statements.find((statement) => statement.id === proof.statement) ??
      content.career.examples.find((statement) => statement.id === proof.statement)
    const evidence = content.career.evidence.find((record) => record.id === item?.evidenceId)
    if (
      !item ||
      !evidence ||
      evidence.status === 'proposed' ||
      (!preview && evidence.status !== 'approved') ||
      !endpoints.some((source) => source.kind === 'skill' && item.skills.includes(source.id)) ||
      !endpoints.some((source) =>
        source.kind === 'role'
          ? source.id === role?.id
          : source.kind === 'project' && 'projectId' in item && source.id === item.projectId,
      )
    )
      throw Error('Invalid relationship career evidence')
    return { label: 'Read supporting evidence', href: '/recruiter#proof-' + item.id }
  }
  if (proof.kind !== 'project') throw Error('Invalid graph evidence type')
  const { study, href } = projectFor(content, proof.project, preview)
  const evidence = study.evidence.find((item) => item.id === proof.id)
  if (
    !evidence ||
    (!preview && !evidence.approvalId) ||
    !endpoints.some((source) => source.kind === 'project' && source.id === proof.project) ||
    endpoints.some((source) =>
      source.kind === 'architecture'
        ? source.project !== proof.project || source.id !== proof.id
        : source.kind === 'technology' &&
          (source.project !== proof.project ||
            !study.technologies.some(
              (item) => item.id === source.id && item.evidenceId === proof.id,
            )),
    )
  )
    throw Error('Invalid relationship project evidence')
  return { label: claimLabels[evidence.state] + ' · case study', href: href + '#architecture' }
}

// Populate clusters from whatever content exists: career roles and skills,
// projects and their technologies. Nothing is invented — a cluster only
// fills when Omar's approved (or local-preview) content provides the data,
// so the universe grows as approvals land.
function generatedManifest(content: SiteContent, preview: boolean): MindManifest {
  const nodes: NodeSpec[] = []
  const edges: EdgeSpec[] = []
  const spread = (index: number): Position => {
    const angle = index * 2.39996
    const radius = 0.55 + (index % 3) * 0.34
    return [Math.cos(angle) * radius, Math.sin(angle) * radius * 0.72, ((index % 5) - 2) * 0.22]
  }
  const careerApproved =
    preview || content.career.evidence.every((record) => record.status === 'approved')
  if (careerApproved) {
    content.career.experience.forEach((role, index) => {
      nodes.push({ id: 'role-' + role.id, region: 'experience', offset: spread(index + 1), source: { kind: 'role', id: role.id }, approval: 'content-derived' })
      edges.push({ id: 'experience-role-' + role.id, from: 'experience', to: 'role-' + role.id, type: 'part_of', explanation: 'A stage of the professional journey.', approval: 'content-derived' })
    })
    content.career.skills.forEach((skill, index) => {
      const statement = [...content.career.experience.flatMap((r) => r.statements), ...content.career.examples].find((item) => item.skills.includes(skill.id))
      if (!statement) return
      nodes.push({ id: 'skill-' + skill.id, region: 'knowledge', offset: spread(index + 1), source: { kind: 'skill', id: skill.id }, approval: 'content-derived' })
      edges.push({ id: 'architect-skill-' + skill.id, from: 'architect', to: 'skill-' + skill.id, type: 'part_of', explanation: 'Part of the engineering toolkit.', approval: 'content-derived' })
      const role = content.career.experience.find((r) => r.statements.some((item) => item.id === statement.id))
      if (role)
        edges.push({ id: 'role-skill-' + role.id + '-' + skill.id, from: 'role-' + role.id, to: 'skill-' + skill.id, type: 'demonstrates', explanation: statement.text, proof: { kind: 'career', statement: statement.id }, approval: 'content-derived' })
    })
  }
  content.projects.forEach((project, index) => {
    if (!preview && (project.visibility !== 'public' || !project.caseStudy?.graphApprovalId)) return
    nodes.push({ id: 'project-' + project.id, region: 'creations', offset: spread(index + 1), source: { kind: 'project', id: project.id }, approval: 'content-derived' })
    edges.push({ id: 'creations-project-' + project.id, from: 'creations', to: 'project-' + project.id, type: 'part_of', explanation: 'One of the creations branching from the network.', approval: 'content-derived' })
    edges.push({ id: 'reconnection-project-' + project.id, from: 'reconnection', to: 'project-' + project.id, type: 'motivates', explanation: 'Purpose carried outward into this work.', approval: 'content-derived' })
    project.caseStudy?.technologies.forEach((tech, techIndex) => {
      nodes.push({ id: 'tech-' + project.id + '-' + tech.id, region: 'knowledge', offset: spread(techIndex + 4), source: { kind: 'technology', project: project.id, id: tech.id }, approval: 'content-derived' })
      edges.push({ id: 'project-tech-' + project.id + '-' + tech.id, from: 'project-' + project.id, to: 'tech-' + project.id + '-' + tech.id, type: 'uses', explanation: 'Part of the documented technology stack.', proof: { kind: 'project', project: project.id, id: tech.evidenceId }, approval: 'content-derived' })
    })
  })
  return { nodes, edges }
}

export function buildMindGraph(
  content: SiteContent,
  manifest?: MindManifest,
  preview = false,
): MindGraph {
  const generated = generatedManifest(content, preview)
  const specs = [...overview.nodes, ...generated.nodes, ...(manifest?.nodes ?? [])]
  const connections = [...overview.edges, ...generated.edges, ...(manifest?.edges ?? [])]
  const byId = new Map<string, NodeSpec>()
  const positions = new Set<string>()
  const nodes = specs.map((spec) => {
    const { id, region, source } = spec
    if (!identifier.test(id) || byId.has(id) || !regions.includes(region))
      throw Error('Invalid or duplicate graph node')
    if (!preview && !overview.nodes.includes(spec) && !identifier.test(spec.approval ?? ''))
      throw Error('Unapproved graph node')
    if ((source.kind === 'profile') !== (region === 'centre')) throw Error('Invalid graph centre')
    const data = resolveNode(source, content, preview)
    if (
      typeof data.label !== 'string' ||
      !data.label.trim() ||
      typeof data.description !== 'string' ||
      !data.description.trim()
    )
      throw Error('Missing graph node description')
    const position = positionFor(spec)
    const key = position.join(',')
    if (positions.has(key)) throw Error('Duplicate graph position')
    positions.add(key)
    byId.set(id, spec)
    return { id, region, ...data, position }
  })

  const ids = new Set<string>()
  const pairs = new Set<string>()
  const edges = connections.map((edge): GraphEdge => {
    const { id, from, to, type, explanation } = edge
    const a = byId.get(from)
    const b = byId.get(to)
    if (!a || !b || from === to) throw Error('Missing or self-referential graph endpoint')
    const pair = (type === 'related_to' ? [from, to].sort() : [from, to]).concat(type).join(':')
    if (!identifier.test(id) || ids.has(id) || pairs.has(pair))
      throw Error('Invalid or duplicate graph relationship')
    if (!relations.includes(type) || typeof explanation !== 'string' || !explanation.trim())
      throw Error('Invalid graph relationship type or explanation')
    if (!preview && !overview.edges.includes(edge) && !identifier.test(edge.approval ?? ''))
      throw Error('Unapproved graph relationship')
    if ((type === 'demonstrates' || type === 'uses') && !edge.proof)
      throw Error('Missing relationship evidence')
    ids.add(id)
    pairs.add(pair)
    return {
      id,
      from,
      to,
      type,
      explanation,
      evidence: edge.proof && resolveProof(edge.proof, content, preview, [a.source, b.source]),
    }
  })
  return { nodes, edges }
}
