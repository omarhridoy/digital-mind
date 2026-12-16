export type Visibility = 'public' | 'local-preview'

export type NavigationItem = {
  id: string
  label: string
  href: '/' | '/work' | '/mind' | '/recruiter'
}

export type ProfileContent = {
  id: string
  displayName: string
  headline: string
  roleLine?: string
}

export type ProjectContent = {
  id: string
  slug: string
  title: string
  theme: string
  summary: string
  concept: string
  visibility: Visibility
}

export type ExperienceContent = {
  id: string
  title: string
  organization: string
  summary: string
  visibility: Visibility
}

export type SkillContent = {
  id: string
  label: string
  evidence: string
  visibility: Visibility
}

export type StoryContent = {
  id: string
  title: string
  body: string
  visibility: Visibility
}

export type MindCluster = {
  id: string
  label: string
}

export type MindNode = {
  id: string
  label: string
  description: string
  clusterId: string
}

export type MindEdge = {
  id: string
  from: string
  to: string
}

export type SiteContent = {
  profile: ProfileContent
  navigation: NavigationItem[]
  projects: ProjectContent[]
  experience: ExperienceContent[]
  skills: SkillContent[]
  story: StoryContent[]
  mind: {
    clusters: MindCluster[]
    nodes: MindNode[]
    edges: MindEdge[]
  }
}

const knownRoutes = new Set<NavigationItem['href']>(['/', '/work', '/mind', '/recruiter'])

function assertUnique(values: string[], label: string): void {
  if (new Set(values).size !== values.length) {
    throw new Error(`${label} must be unique`)
  }
}

export function validateSiteContent(content: SiteContent): void {
  assertUnique(
    content.navigation.map((item) => item.id),
    'Navigation IDs',
  )
  assertUnique(
    content.navigation.map((item) => item.href),
    'Navigation routes',
  )
  assertUnique(
    content.projects.map((project) => project.id),
    'Project IDs',
  )
  assertUnique(
    content.projects.map((project) => project.slug),
    'Project slugs',
  )
  assertUnique(
    content.experience.map((item) => item.id),
    'Experience IDs',
  )
  assertUnique(
    content.skills.map((item) => item.id),
    'Skill IDs',
  )
  assertUnique(
    content.story.map((item) => item.id),
    'Story IDs',
  )
  assertUnique(
    content.mind.clusters.map((cluster) => cluster.id),
    'Mind cluster IDs',
  )
  assertUnique(
    content.mind.nodes.map((node) => node.id),
    'Mind node IDs',
  )
  assertUnique(
    content.mind.edges.map((edge) => edge.id),
    'Mind edge IDs',
  )

  for (const item of content.navigation) {
    if (!knownRoutes.has(item.href)) {
      throw new Error(`Navigation item ${item.id} points to an unknown route: ${item.href}`)
    }
  }

  const clusterIds = new Set(content.mind.clusters.map((cluster) => cluster.id))
  const nodeIds = new Set(content.mind.nodes.map((node) => node.id))
  for (const node of content.mind.nodes) {
    if (!clusterIds.has(node.clusterId)) {
      throw new Error(`Mind node ${node.id} points to a missing cluster: ${node.clusterId}`)
    }
  }
  for (const edge of content.mind.edges) {
    if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to)) {
      throw new Error(`Mind edge ${edge.id} points to a missing node`)
    }
    if (edge.from === edge.to) {
      throw new Error(`Mind edge ${edge.id} cannot connect a node to itself`)
    }
  }
}
