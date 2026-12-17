export const domains = {
  knowledge: { label: 'Knowledge', color: '#76dbff', anchor: [-3.45, 1.48, -0.05] },
  experience: { label: 'Experience', color: '#92aaff', anchor: [-3.13, -1.43, -0.55] },
  creations: { label: 'Creations', color: '#78dbc6', anchor: [3.43, 1.28, 0.15] },
  memories: { label: 'Memories', color: '#d5abcc', anchor: [-0.2, -2.15, -0.75] },
  values: { label: 'Values', color: '#e8b76b', anchor: [3.18, -1.35, 0.3] },
  future: { label: 'Future', color: '#b9d9fb', anchor: [0.25, 2.16, -0.85] },
} as const

export type Domain = keyof typeof domains
export type Region = Domain | 'centre'
export type Position = readonly [number, number, number]
export const regions: Region[] = ['centre', ...(Object.keys(domains) as Domain[])]
export const regionLabel = (region: Region) =>
  region === 'centre' ? 'Consciousness' : domains[region].label
export const regionColor = (region: Region) =>
  region === 'centre' ? '#b8edff' : domains[region].color
export const regionAnchor = (region: Region): Position =>
  region === 'centre' ? [0, 0, 0.65] : domains[region].anchor

export const relations = [
  'motivates',
  'uses',
  'demonstrates',
  'part_of',
  'related_to',
  'explores',
] as const
export type Relation = (typeof relations)[number]
export type MindLink = { label: string; href: string }
export type GraphNode = {
  id: string
  region: Region
  label: string
  description: string
  context?: string
  link?: MindLink
  position: Position
}
export type GraphEdge = {
  id: string
  from: string
  to: string
  type: Relation
  explanation: string
  evidence?: MindLink
}
export type MindGraph = { nodes: GraphNode[]; edges: GraphEdge[] }

export type Exploration = {
  node?: string
  domain?: Domain
  q?: string
  view?: 'list'
  unavailable?: boolean
}
type Parameters =
  Readonly<Record<string, string | string[] | undefined>> | Pick<URLSearchParams, 'getAll'>

export function readExploration(parameters: Parameters, graph: MindGraph): Exploration {
  function get(key: string) {
    if (typeof parameters.getAll === 'function') {
      const values = parameters.getAll(key)
      return values.length > 1 ? [] : values[0]
    }
    return (parameters as Record<string, string | string[] | undefined>)[key]
  }
  const node = get('node')
  const domain = get('domain')
  const q = get('q')
  const state: Exploration = {
    node:
      typeof node === 'string' && graph.nodes.some((item) => item.id === node) ? node : undefined,
    domain:
      typeof domain === 'string' &&
      graph.nodes.some((item) => item.region === domain && item.region !== 'centre')
        ? (domain as Domain)
        : undefined,
    q: typeof q === 'string' ? q.trim().slice(0, 100) || undefined : undefined,
    view: get('view') === 'list' ? 'list' : undefined,
  }
  state.unavailable = node !== undefined && !state.node
  if (state.node && !matchingNodes(graph, state).some(({ id }) => id === state.node))
    state.node = undefined
  return state
}

export function matchingNodes(graph: MindGraph, { domain, q }: Exploration) {
  const tokens = q?.toLowerCase().split(/\s+/) ?? []
  return graph.nodes.filter((node) => {
    if (domain && node.region !== domain) return false
    const text = [node.label, regionLabel(node.region), node.description, node.context]
      .join(' ')
      .toLowerCase()
    return tokens.every((token) => text.includes(token))
  })
}

export function mindHref({ node, domain, q, view }: Exploration = {}) {
  const params = new URLSearchParams()
  if (node) params.set('node', node)
  if (domain) params.set('domain', domain)
  if (q) params.set('q', q)
  if (view) params.set('view', view)
  return '/mind' + (params.size ? '?' + params : '')
}

export function relatedNodes(graph: MindGraph, id?: string) {
  const nodes = new Map(graph.nodes.map((node) => [node.id, node]))
  return graph.edges.flatMap((edge) => {
    const other = edge.from === id ? edge.to : edge.to === id ? edge.from : null
    return other ? [{ edge, node: nodes.get(other)! }] : []
  })
}
