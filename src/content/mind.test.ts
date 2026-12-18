import { describe, expect, it } from 'vitest'
import { approvedContent } from './approved'
import { buildMindGraph, type MindManifest } from './mind-data'
import { matchingNodes, mindHref, readExploration, relatedNodes } from './mind'

const node: MindManifest['nodes'][number] = {
  id: 'review-concept',
  region: 'memories',
  offset: [0.6, 0.4, 0],
  source: {
    kind: 'concept',
    label: 'Synthetic graph fixture',
    description: 'A sample milestone used for validation.',
  },
}
const edge: MindManifest['edges'][number] = {
  id: 'sample-edge',
  from: 'omar',
  to: node.id,
  type: 'related_to',
  explanation: 'A relationship for testing.',
}
const graph = buildMindGraph(approvedContent)

describe('Mind graph validation', () => {
  it('keeps a repeatable, finite layout with real Chapter links', () => {
    expect(buildMindGraph(structuredClone(approvedContent))).toEqual(graph)
    expect(graph.nodes.every((entry) => entry.position.every(Number.isFinite))).toBe(true)
    expect(new Set(graph.nodes.map(({ position }) => String(position))).size).toBe(
      graph.nodes.length,
    )
    expect(graph.nodes.find(({ id }) => id === 'architect')?.link?.href).toBe('/#experience')
  })

  it('keeps private nodes, evidence and relationships out of the release projection', () => {
    const draft = { nodes: [node], edges: [edge] }
    expect(buildMindGraph(approvedContent, draft, true).edges).toContainEqual({
      ...edge,
      evidence: undefined,
    })
    expect(() => buildMindGraph(approvedContent, draft)).toThrow('Unapproved graph node')
    expect(() =>
      buildMindGraph(approvedContent, {
        ...draft,
        nodes: [{ ...node, approval: 'sample-owner-decision' }],
      }),
    ).toThrow('Unapproved graph relationship')
    expect(JSON.stringify(graph)).not.toMatch(/review-concept|sample-edge|Synthetic graph fixture/)
  })

  it.each([
    [[node, node], [], /duplicate graph node/],
    [[{ ...node, region: 'invalid' }], [], /graph node/],
    [[{ ...node, offset: [0, 1, Infinity] }], [], /layout offset/],
    [[node, { ...node, id: 'other' }], [], /Duplicate graph position/],
    [[{ ...node, source: { kind: 'chapter', id: 'not-a-chapter' } }], [], /chapter route/],
    [
      [{ ...node, source: { kind: 'concept', label: 'Sample', description: '' } }],
      [],
      /description/,
    ],
    [[{ ...node, source: { kind: 'project', id: 'missing' } }], [], /case study is unavailable/],
    [[node], [edge, edge], /duplicate graph relationship/],
    [
      [node],
      [edge, { ...edge, id: 'reverse-id', from: edge.to, to: edge.from }],
      /duplicate graph relationship/,
    ],
    [[node], [{ ...edge, to: 'missing' }], /graph endpoint/],
    [[node], [{ ...edge, to: 'omar' }], /graph endpoint/],
    [[node], [{ ...edge, type: 'implies' }], /relationship type/],
    [[node], [{ ...edge, type: 'uses' }], /Missing relationship evidence/],
    [
      [node],
      [{ ...edge, proof: { kind: 'career', statement: 'missing' } }],
      /Invalid relationship career evidence/,
    ],
  ])('rejects malformed graph data %#', (nodes, edges, message) => {
    expect(() => buildMindGraph(approvedContent, { nodes, edges } as MindManifest, true)).toThrow(
      message,
    )
  })
})

describe('Mind exploration state', () => {
  it('searches names, region and descriptions case-insensitively', () => {
    expect(matchingNodes(graph, { q: 'cURiOsitY values' }).map(({ id }) => id)).toEqual([
      'curiosity',
    ])
    expect(matchingNodes(graph, { q: 'deliberate structure' }).map(({ id }) => id)).toContain(
      'architect',
    )
    expect(matchingNodes(graph, { q: 'missing words' })).toEqual([])
  })

  it('preserves a valid selected node and clears selection outside a filter or search', () => {
    expect(
      readExploration(new URLSearchParams('node=curiosity&domain=values&view=list'), graph),
    ).toMatchObject({ node: 'curiosity', view: 'list' })
    expect(readExploration({ node: 'curiosity', domain: 'knowledge' }, graph).node).toBeUndefined()
    expect(readExploration({ node: 'curiosity', q: 'craftsmanship' }, graph).node).toBeUndefined()
  })

  it('handles malformed and unpublished links without echoing query IDs', () => {
    expect(
      readExploration({ node: ['curiosity', 'omar'], view: 'bad', domain: 'toString' }, graph),
    ).toEqual({
      node: undefined,
      domain: undefined,
      view: undefined,
      q: undefined,
      unavailable: true,
    })
    expect(readExploration({ node: node.id }, graph).unavailable).toBe(true)
    expect(readExploration({ q: 'a'.repeat(120) }, graph).q).toHaveLength(100)
    expect(mindHref({ node: 'curiosity', view: 'list' })).toBe('/mind?node=curiosity&view=list')
    expect(mindHref()).toBe('/mind')
  })

  it('resolves relationships from both endpoints', () => {
    expect(relatedNodes(graph, 'curiosity').map(({ node: other }) => other.id)).toEqual([
      'omar',
      'architect',
    ])
  })
})
