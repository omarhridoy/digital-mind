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
  work: ['experience', 'creations'],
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

function scoreNode(node: GraphNode, tokens: string[], graph: MindGraph): number {
  const label = node.label.toLowerCase()
  const id = node.id.replace(/-/g, ' ')
  const region = regionLabel(node.region).toLowerCase()
  const body = `${node.description} ${node.context ?? ''}`.toLowerCase()
  const edges = graph.edges
    .filter((edge) => edge.from === node.id || edge.to === node.id)
    .map((edge) => edge.explanation.toLowerCase())
    .join(' ')
  let score = 0
  for (const token of tokens) {
    if (label.includes(token)) score += 6
    if (id.includes(token)) score += 5
    if (region === token) score += 4
    if (body.includes(token)) score += 2
    if (edges.includes(token)) score += 1
  }
  // The centre node matches almost every question by name; keep it from
  // crowding out the substantive nodes unless nothing else matches.
  return node.region === 'centre' ? score - 8 : score
}

export type Retrieved = { node: GraphNode; score: number }

export function retrieve(graph: MindGraph, question: string, limit = 4): Retrieved[] {
  const tokens = tokenize(question)
  if (!tokens.length) return []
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
