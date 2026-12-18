import { NextResponse } from 'next/server'
import { getSiteContent } from '@/content'
import { getMindGraph } from '@/content/mind-server'
import { askEnabled, selectProvider } from '@/lib/ask/provider'

// Ask My Mind prototype endpoint (PROJECT.md §10). Local/preview only by
// default: production returns 404 unless Omar sets ASK_MY_MIND_ENABLED=true
// after approving provider, budget and content scope. No conversation
// persistence, no prompt-body logging.

const MAX_QUESTION = 280
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 12
const hits = new Map<string, number[]>()

function rateLimited(key: string): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((at) => now - at < WINDOW_MS)
  recent.push(now)
  hits.set(key, recent)
  return recent.length > MAX_PER_WINDOW
}

export async function POST(request: Request) {
  if (!askEnabled()) return new NextResponse(null, { status: 404 })
  const key = request.headers.get('x-forwarded-for') ?? 'local'
  if (rateLimited(key)) {
    return NextResponse.json(
      { error: 'Too many questions for now. Browse the clusters below instead.' },
      { status: 429 },
    )
  }
  let question: unknown
  try {
    ;({ question } = (await request.json()) as { question?: unknown })
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  if (typeof question !== 'string' || !question.trim() || question.length > MAX_QUESTION) {
    return NextResponse.json(
      { error: `Ask a short question (up to ${MAX_QUESTION} characters).` },
      { status: 400 },
    )
  }
  const graph = await getMindGraph(await getSiteContent())
  const provider = selectProvider()
  const answer = await provider.answer(graph, question.trim())
  return NextResponse.json({ ...answer, provider: provider.name })
}
