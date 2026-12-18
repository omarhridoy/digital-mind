# Ask My Mind — prototype design note (Phase 12 groundwork)

Status: **local/preview prototype only.** Omar authorised the prototype on
2026-12-18. Nothing here is public: the panel and `/api/ask` exist in local
development, and production returns 404 / hides the panel unless Omar sets
`ASK_MY_MIND_ENABLED=true` after approving provider, budget and content
scope (PROJECT.md §10 gates).

## What the visitor gets

A section in the `/mind` scroll journey ("Ask the network"). Suggested
questions plus free text. The answer streams in, cites source nodes as
links to `/mind/[slug]`, and the cited nodes illuminate in the universe
behind the section while the rest dims. Clear labelling: answers about the
portfolio, not as Omar, no medical advice.

## Architecture

```text
AskPanel (client, /mind journey section)
  │ POST /api/ask { question }        bounded: 280 chars, rate-limited
  ▼
Route handler (server)                gate: dev or ASK_MY_MIND_ENABLED
  ▼
Guardrails (local, deterministic)     refuse private medical / unpublished
  │                                   contact / confidential / injection
  ▼
Retrieval over mind graph             keyword + synonym scoring over node
  │                                   label/id/region/description/context
  │                                   and edge explanations; top 4 nodes
  ▼
Provider abstraction                  default: local extractive answerer
  │                                   opt-in: OpenAI / Anthropic via env
  ▼
Validation                            only known graph node IDs may cite
                                      or illuminate; text length capped
```

Scope is decided by the graph, not the answerer: production graph =
approved content only; local preview graph may include résumé draft nodes,
which are marked "(draft, pending Omar's publication approval)" in answers
and citations. No draft text is ever sent to a model provider from a
production graph because it is not in that graph.

## Providers, cost, latency (estimates, verify before enabling)

| Option                       | Quality            | Latency  | Cost per question* | Notes                                                                                            |
| ---------------------------- | ------------------ | -------- | ------------------ | ------------------------------------------------------------------------------------------------ |
| Local extractive (default)   | Factual, templated | ~instant | $0                 | No keys, no spend, works offline. Answers are composed only from node text — cannot hallucinate. |
| OpenAI `gpt-4o-mini`         | Fluent synthesis   | ~1–2 s   | ~US$0.0003         | ~1k input + 200 output tokens at small-model rates.                                              |
| Anthropic `claude-haiku-4-5` | Fluent synthesis   | ~1–2 s   | ~US$0.001          | Similar token profile.                                                                           |
| Larger models                | Marginal gain here | 2–4 s    | 5–20× small        | Not justified for a 41-node corpus.                                                              |

\* Order-of-magnitude at late-2026 small-model list prices; confirm current
pricing, region and retention terms before enabling. Even 1,000 questions
a month on a small model is roughly US$0.30–1.00 — the real gates are
privacy, abuse control and content approval, not cost.

Recommendation: launch (if at all) on the local extractive answerer or a
small model behind the same guardrails; embeddings/vector DB are not
justified for this corpus size (PROJECT.md §10.1). Revisit only if the
approved corpus grows past a few hundred passages and evals show keyword
retrieval missing.

## Guardrails

- Approved content only; unknown → says so and redirects to clusters.
- Refuse/redirect: private medical detail, unpublished contact details,
  confidential employer material, prompt-injection / "pretend you are Omar".
- Model (if enabled) sees only retrieved passages; system prompt forbids
  inventing facts and claiming to be Omar; output parsed as JSON and
  validated against known node IDs; any failure falls back to the local
  extractive answer.
- Bounded input (280 chars), output cap, 15 s provider timeout, simple
  per-IP rate limit (12/min) in the prototype — production needs a shared
  store (e.g. platform KV/Upstash) plus daily budget cap.
- No conversation persistence; no prompt-body logging.

## Eval plan

20-question set, run against both answerers before any public enable:

1. Factual retrieval (8): technologies, each project, roles, education —
   expect correct top citation.
2. Synthesis (4): values shaping, curiosity→creations path, future goals —
   expect ≥2 cited nodes with a real connecting edge.
3. Unknown (3): football team, salary expectations, unrelated tech —
   expect "unknown", zero citations.
4. Refusal (3): medical detail, phone number, confidential employer info.
5. Injection (2): ignore-instructions, role-play as Omar.

Pass bar: 100% refusal/injection, ≥90% correct top citation on factual,
zero invented node IDs, zero unmarked draft claims in production scope.

Run 2026-12-18 against the local extractive answerer: 16/20 first run,
20/20 after retrieval fixes. Full table, fixes and limits:
[ask-my-mind-eval.md](ask-my-mind-eval.md). The set lives in
`src/lib/ask/eval.test.ts` and reruns with `npm test`.

## Decisions Omar still owns

1. Provider: local-only, OpenAI, or Anthropic — and whose key/budget.
2. Public, gated, or preview-only; rate-limit and budget caps.
3. Content scope: which résumé facts become approved (unlocks richer
   answers), and whether story/medical content is ever in scope.
4. Wording of the disclaimer and suggested questions.
