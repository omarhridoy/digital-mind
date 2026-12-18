import type { MindGraph } from '../../content/mind'
import { answerFromGraph, retrieve, validateAnswer, type AskAnswer } from './retrieval'

// Provider abstraction (PROJECT.md §10): the default answerer is local and
// extractive — zero keys, zero spend, works offline. A real model provider
// is opt-in via server env vars only and is OFF by default:
//   ASK_MY_MIND_PROVIDER=openai|anthropic
//   ASK_MY_MIND_API_KEY=...        (server-side only, never committed)
//   ASK_MY_MIND_MODEL=...          (optional override)
// Omar must approve provider, model, region, retention and budget before
// any of this is enabled anywhere public.

export type AskProvider = {
  name: string
  answer: (graph: MindGraph, question: string) => Promise<AskAnswer>
}

export const localProvider: AskProvider = {
  name: 'local-extractive',
  answer: async (graph, question) => answerFromGraph(graph, question),
}

const SYSTEM_PROMPT = [
  'You answer questions about Omar Salauddin’s published portfolio.',
  'Use ONLY the retrieved passages provided. If they do not answer the',
  'question, say the information is unavailable. Never invent facts,',
  'dates, skills, metrics or personal details. Do not give medical',
  'advice or disclose private information. Do not claim to be Omar.',
  'Cite sources by node id from the passages. Reply with JSON only:',
  '{"text": string, "nodeIds": string[]}',
].join(' ')

function modelProvider(kind: 'openai' | 'anthropic', apiKey: string, model: string): AskProvider {
  return {
    name: `${kind}:${model}`,
    async answer(graph, question) {
      // Guardrails and retrieval run locally first; the model only ever
      // sees retrieved approved passages, never draft or private text
      // beyond what the supplied graph already contains.
      const local = answerFromGraph(graph, question)
      if (local.status !== 'answered') return local
      const hits = retrieve(graph, question)
      const passages = hits
        .map(({ node }) => `[${node.id}] ${node.label}: ${node.description}`)
        .join('\n')
      const response =
        kind === 'openai'
          ? await fetch('https://api.openai.com/v1/chat/completions', {
              method: 'POST',
              headers: {
                'content-type': 'application/json',
                authorization: `Bearer ${apiKey}`,
              },
              body: JSON.stringify({
                model,
                max_tokens: 400,
                messages: [
                  { role: 'system', content: SYSTEM_PROMPT },
                  { role: 'user', content: `Passages:\n${passages}\n\nQuestion: ${question}` },
                ],
              }),
              signal: AbortSignal.timeout(15_000),
            })
          : await fetch('https://api.anthropic.com/v1/messages', {
              method: 'POST',
              headers: {
                'content-type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01',
              },
              body: JSON.stringify({
                model,
                max_tokens: 400,
                system: SYSTEM_PROMPT,
                messages: [
                  { role: 'user', content: `Passages:\n${passages}\n\nQuestion: ${question}` },
                ],
              }),
              signal: AbortSignal.timeout(15_000),
            })
      if (!response.ok) return local // graceful fallback, never a broken chat
      const payload = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>
        content?: Array<{ text?: string }>
      }
      const raw =
        payload.choices?.[0]?.message?.content ?? payload.content?.[0]?.text ?? ''
      try {
        const parsed = JSON.parse(raw) as { text?: unknown; nodeIds?: unknown }
        if (typeof parsed.text !== 'string' || !parsed.text.trim()) return local
        const nodeIds = Array.isArray(parsed.nodeIds)
          ? parsed.nodeIds.filter((id): id is string => typeof id === 'string')
          : []
        const known = new Map(graph.nodes.map((node) => [node.id, node]))
        return validateAnswer(graph, {
          status: 'answered',
          text: parsed.text.slice(0, 2000),
          citations: nodeIds.flatMap((id) => {
            const node = known.get(id)
            return node
              ? [{ id, label: node.label, href: `/mind/${id}`, draft: false }]
              : []
          }),
          illuminate: nodeIds,
        })
      } catch {
        return local
      }
    },
  }
}

export function selectProvider(env: NodeJS.ProcessEnv = process.env): AskProvider {
  const kind = env.ASK_MY_MIND_PROVIDER
  const apiKey = env.ASK_MY_MIND_API_KEY
  if ((kind === 'openai' || kind === 'anthropic') && apiKey) {
    const model =
      env.ASK_MY_MIND_MODEL ??
      (kind === 'openai' ? 'gpt-4o-mini' : 'claude-haiku-4-5-20251001')
    return modelProvider(kind, apiKey, model)
  }
  return localProvider
}

/** Prototype gate: visible in local dev; production only if Omar opts in. */
export function askEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.NODE_ENV === 'development' || env.ASK_MY_MIND_ENABLED === 'true'
}
