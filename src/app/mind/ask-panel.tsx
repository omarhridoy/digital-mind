'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { AskAnswer } from '@/lib/ask/retrieval'

// Ask My Mind prototype panel (PROJECT.md §10). Answers come from the
// server endpoint over approved content (local preview may include draft
// résumé nodes, marked as such). Cited nodes illuminate in the universe
// behind this section; every citation links to its node page.

const suggestions = [
  'What technologies does Omar know?',
  'Tell me about Territory',
  'How did his experience shape his values?',
]

type State =
  | { kind: 'idle' }
  | { kind: 'asking' }
  | { kind: 'done'; answer: AskAnswer; shown: number }
  | { kind: 'error'; message: string }

export function AskPanel({ onIlluminate }: { onIlluminate: (ids: string[]) => void }) {
  const [question, setQuestion] = useState('')
  const [state, setState] = useState<State>({ kind: 'idle' })
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearInterval(timer.current), [])

  async function ask(text: string) {
    const trimmed = text.trim()
    if (!trimmed || state.kind === 'asking') return
    setState({ kind: 'asking' })
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      })
      const payload = (await response.json()) as AskAnswer & { error?: string }
      if (!response.ok) throw new Error(payload.error ?? 'Ask My Mind is unavailable.')
      onIlluminate(payload.illuminate)
      // Streamed feel: reveal words progressively; instant for reduced motion.
      const words = payload.text.split(/\s+/).length
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setState({ kind: 'done', answer: payload, shown: words })
        return
      }
      setState({ kind: 'done', answer: payload, shown: 0 })
      window.clearInterval(timer.current)
      timer.current = window.setInterval(() => {
        setState((current) => {
          if (current.kind !== 'done') return current
          const shown = Math.min(words, current.shown + 3)
          if (shown >= words) window.clearInterval(timer.current)
          return { ...current, shown }
        })
      }, 40)
    } catch (error) {
      onIlluminate([])
      setState({
        kind: 'error',
        message: error instanceof Error ? error.message : 'Ask My Mind is unavailable.',
      })
    }
  }

  const answer = state.kind === 'done' ? state.answer : null
  const shownText =
    state.kind === 'done'
      ? state.answer.text
          .split(/(\s+)/)
          .reduce<{ text: string; words: number }>(
            (acc, part) =>
              acc.words >= state.shown
                ? acc
                : { text: acc.text + part, words: acc.words + (/^\s+$/.test(part) ? 0 : 1) },
            { text: '', words: 0 },
          ).text
      : ''

  return (
    <div className="mind-ask">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          void ask(question)
        }}
      >
        <label htmlFor="ask-question">Ask a question about Omar’s work</label>
        <div className="mind-ask-row">
          <input
            id="ask-question"
            value={question}
            maxLength={280}
            placeholder="What technologies does Omar know?"
            onChange={(event) => setQuestion(event.target.value)}
          />
          <button type="submit" disabled={state.kind === 'asking'}>
            {state.kind === 'asking' ? 'Thinking…' : 'Ask'}
          </button>
        </div>
      </form>
      <ul className="mind-ask-suggestions">
        {suggestions.map((suggestion) => (
          <li key={suggestion}>
            <button
              type="button"
              onClick={() => {
                setQuestion(suggestion)
                void ask(suggestion)
              }}
            >
              {suggestion}
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite">
        {state.kind === 'error' && <p className="mind-ask-error">{state.message}</p>}
        {answer && (
          <div className="mind-ask-answer">
            <p>{shownText}</p>
            {answer.citations.length > 0 && (
              <>
                <p className="mind-ask-sources-label">Sources — lit in the universe above</p>
                <ul className="mind-featured">
                  {answer.citations.map((citation) => (
                    <li key={citation.id}>
                      <Link className="mind-node-link" href={citation.href}>
                        {citation.label}
                        {citation.draft ? ' (draft)' : ''} <span aria-hidden="true">↗</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
      <p className="mind-stop-note">
        Prototype: answers are drawn only from approved portfolio content and cite their
        sources. This assistant answers about the portfolio, not as Omar, and gives no
        medical advice.
      </p>
    </div>
  )
}
