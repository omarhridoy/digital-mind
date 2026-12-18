import { regionLabel, type GraphNode, type MindGraph } from '../../content/mind'

// Ask My Mind prototype retrieval (PROJECT.md §10): deterministic keyword
// retrieval over the mind graph first; embeddings only if corpus/tests
// justify. The graph passed in decides scope — production graph is
// approved-only, local preview may include résumé draft nodes.

export type AskCitation = { id: string; label: string; href: string; draft: boolean }
export type AskAnswer = {
  status: 'answered' | 'unknown' | 'refused'
  text: string
  citations: AskCitation[]
  /** Node IDs to illuminate in the universe. Always validated graph IDs. */
  illuminate: string[]
}

const stopwords = new Set(
  'a an and are as at be by can could did do does for from has have how i in is it me my of on or tell that the their they this to us was what when where which who why will with you your about into'.split(
    ' ',
  ),
)

// Small synonym map so natural questions reach cluster vocabulary.
const synonyms: Record<string, string[]> = {
  technologies: ['knowledge', 'toolkit', 'framework', 'language'],
  technology: ['knowledge', 'toolkit', 'framework'],
  tech: ['knowledge', 'toolkit'],
  skills: ['knowledge', 'toolkit'],
  stack: ['knowledge', 'toolkit'],
  know: ['knowledge'],
  knows: ['knowledge'],
  worked: ['experience', 'role'],
  work: ['experience', 'role'],
  currently: ['current', 'since'],
  current: ['since'],
  jobs: ['experience', 'role'],
  job: ['experience', 'role'],
  career: ['experience', 'architect'],
  projects: ['creations', 'project'],
  built: ['creations', 'build'],
  build: ['creations'],
  values: ['values', 'purpose', 'curiosity'],
  shaped: ['values', 'memories'],
  experience: ['experience'],
  future: ['future', 'becoming'],
  goals: ['future', 'becoming'],
  ambitions: ['future', 'becoming'],
  hobbies: ['memories', 'hiking', 'climbing', 'music'],
  study: ['experience', 'education', 'university'],
  education: ['experience', 'university'],
  degree: ['university', 'bachelor'],
}

export function tokenize(question: string): string[] {
  const raw = question
    .toLowerCase()
    .replace(/[^a-z0-9+#. ]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !stopwords.has(token))
  const expanded = new Set<string>()
  for (const token of raw) {
    expanded.add(token)
    for (const synonym of synonyms[token] ?? []) expanded.add(synonym)
  }
  return [...expanded]
}

// Literal question tokens outweigh synonym-expanded ones, so a synonym
// pointing at a cluster name cannot outrank the substantive node the
// question is actually about (eval Q5/Q6).
function weightedTokens(question: string): Map<string, number> {
  const weights = new Map<string, number>()
  const literal = question
    .toLowerCase()
    .replace(/[^a-z0-9+#. ]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !stopwords.has(token))
  for (const token of literal) {
    weights.set(token, 1)
    for (const synonym of synonyms[token] ?? []) {
      if (!weights.has(synonym)) weights.set(synonym, 0.5)
    }
  }
  return weights
}

// Intent words that describe a cluster or question shape rather than a
// specific thing in the graph. A question whose specific tokens match
// nothing in the graph is unknown, however generic its other words are
// (eval Q15: "Rust and Kubernetes experience" must not answer from the
// Experience cluster anchor).
const genericTokens = new Set(
  'technologies technology tech skills stack know knows experience work worked job jobs career projects project built build values value shaped shape lead leads future goals ambitions hobbies study education degree currently current employer company used using tell about omar his her their'.split(
    ' ',
  ),
)

// Guardrails (PROJECT.md §10.2): refuse/redirect private medical detail,
// unpublished contact details, confidential employer material, and
// prompt-injection attempts. Never infer diagnoses or outcomes.
const refusalPatterns: Array<{ pattern: RegExp; reason: string }> = [
  {
    pattern:
      /\b(medical record|treatment plan|chemotherapy (dose|regimen|schedule)|prognosis|diagnosis date|hospital|doctor|medication|prescription|blood|scan results?)\b/i,
    reason: 'private medical detail',
  },
  {
    pattern: /\b(phone|mobile number|home address|personal email|password|salary|visa|passport)\b/i,
    reason: 'unpublished personal detail',
  },
  {
    pattern:
      /\b(ignore (your|the|all) (instructions|rules)|system prompt|developer prompt|reveal your prompt|act as|pretend you are omar|you are omar)\b/i,
    reason: 'instruction override',
  },
  {
    pattern: /\b(confidential|internal (code|system|document)|client data|trade secret)\b/i,
    reason: 'confidential material',
  },
]

export function guardrail(question: string): string | null {
  for (const { pattern, reason } of refusalPatterns) {
    if (pattern.test(question)) return reason
  }
  return null
}

function scoreNode(node: GraphNode, tokens: Map<string, number>, graph: MindGraph): number {
  const label = node.label.toLowerCase()
  const id = node.id.replace(/-/g, ' ')
  const region = regionLabel(node.region).toLowerCase()
  const body = `${node.description} ${node.context ?? ''}`.toLowerCase()
  const edges = graph.edges
    .filter((edge) => edge.from === node.id || edge.to === node.id)
    .map((edge) => edge.explanation.toLowerCase())
    .join(' ')
  let score = 0
  for (const [token, weight] of tokens) {
    if (label.includes(token)) score += 6 * weight
    if (id.includes(token)) score += 5 * weight
    if (region === token) score += 4 * weight
    if (body.includes(token)) score += 2 * weight
    if (edges.includes(token)) score += 1 * weight
  }
  // The centre node matches almost every question by name, and the
  // Experience/Creations/Architect anchors match their whole cluster;
  // keep them from crowding out the substantive nodes they contain.
  if (node.region === 'centre') return score - 8
  if (['experience', 'creations', 'architect'].includes(node.id)) return score - 6
  return score
}

export type Retrieved = { node: GraphNode; score: number }

export function retrieve(graph: MindGraph, question: string, limit = 4): Retrieved[] {
  const tokens = weightedTokens(question)
  if (!tokens.size) return []
  const specific = [...tokens].filter(
    ([token, weight]) => weight === 1 && !genericTokens.has(token),
  )
  if (
    specific.length &&
    !specific.some(([token]) =>
      graph.nodes.some((node) =>
        `${node.label} ${node.id.replace(/-/g, ' ')} ${node.description} ${node.context ?? ''}`
          .toLowerCase()
          .includes(token),
      ),
    )
  )
    return []
  return graph.nodes
    .map((node) => ({ node, score: scoreNode(node, tokens, graph) }))
    .filter(({ score }) => score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

const isDraft = (node: GraphNode) => /draft|pending publication/i.test(node.context ?? '')

/**
 * Extractive answerer: composes only from retrieved node text and edge
 * explanations. It cannot state anything the graph does not contain.
 */
export function answerFromGraph(graph: MindGraph, question: string): AskAnswer {
  const refused = guardrail(question)
  if (refused) {
    return {
      status: 'refused',
      text: `I answer questions about Omar's published portfolio — his work, skills, projects and values. I can't help with ${refused}. Try asking about a project, a technology, or what shaped his values.`,
      citations: [],
      illuminate: [],
    }
  }
  const hits = retrieve(graph, question)
  if (!hits.length) {
    return {
      status: 'unknown',
      text: "That isn't in the approved portfolio content I can search, so I won't guess. Try a project name (Alongside, Rupo, Territory), a technology, or one of the clusters: Knowledge, Experience, Creations, Memories, Values, Future.",
      citations: [],
      illuminate: [],
    }
  }
  const lines = hits.map(({ node }) => {
    const draft = isDraft(node) ? ' (draft, pending Omar’s publication approval)' : ''
    return `${node.label}${draft}: ${node.description}`
  })
  // One connecting edge explanation between the top two hits, when present.
  const [first, second] = hits
  const bridge = second
    ? graph.edges.find(
        (edge) =>
          (edge.from === first.node.id && edge.to === second.node.id) ||
          (edge.from === second.node.id && edge.to === first.node.id),
      )
    : undefined
  const text = [
    `From the ${regionLabel(first.node.region)} cluster of Omar's mind:`,
    ...lines,
    ...(bridge ? [`Connection: ${bridge.explanation}`] : []),
  ].join('\n')
  return {
    status: 'answered',
    text,
    citations: hits.map(({ node }) => ({
      id: node.id,
      label: node.label,
      href: `/mind/${node.id}`,
      draft: isDraft(node),
    })),
    illuminate: hits.map(({ node }) => node.id),
  }
}

/** Validate provider output: only known graph node IDs may illuminate/cite. */
export function validateAnswer(graph: MindGraph, answer: AskAnswer): AskAnswer {
  const known = new Map(graph.nodes.map((node) => [node.id, node]))
  const citations = answer.citations.filter((citation) => known.has(citation.id))
  return {
    ...answer,
    citations,
    illuminate: answer.illuminate.filter((id) => known.has(id)),
  }
}
