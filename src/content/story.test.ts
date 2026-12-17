import { describe, expect, it } from 'vitest'
import { approvedContent } from './approved'
import { getHomeStory } from './home-story'
import { validateSiteContent } from './schema'
import { orderMemories, validateStory, type MemoryCollection, type Story } from './story'

const proposed = { state: 'proposed' } as const
const approved = { state: 'approved', decisionId: 'owner-review-example' } as const
const editorial = {
  lead: 'Synthetic lead',
  paragraphs: ['Synthetic paragraph'],
  permission: approved,
}
const memory = {
  id: 'portrait',
  src: '/images/memories/' + 'a'.repeat(64) + '.webp',
  width: 600,
  height: 800,
  alt: 'Synthetic portrait',
  permission: approved,
}
const example: Story = { chapters: { interruption: editorial, reconnection: editorial } }

describe('story publication', () => {
  it('ships without an approved story', async () => {
    expect(approvedContent.story).toBeNull()
    expect(await getHomeStory(approvedContent)).toEqual({ story: null, review: false })
  })

  it('gates both chapters independently and accepts documented approvals', () => {
    const story: Story = {
      ...example,
      chapters: { ...example.chapters, reconnection: { ...editorial, permission: proposed } },
    }
    expect(() => validateStory(story, [], true)).not.toThrow()
    expect(() => validateSiteContent({ ...approvedContent, story })).toThrow(
      'Missing story publication approval',
    )
    expect(() => validateSiteContent({ ...approvedContent, story: example })).not.toThrow()
  })

  it('requires an approved bridge and an available project', () => {
    const story: Story = {
      ...example,
      bridge: { projectId: 'missing', note: 'Synthetic bridge', permission: proposed },
    }
    expect(() => validateStory(story, [])).toThrow('Missing story publication approval')
    expect(() => validateStory(story, [], true)).toThrow('Missing story project')
  })

  it('requires individually approved derivatives and rejects unsafe paths and invalid dates', () => {
    const check = (entry: MemoryCollection['entries'][number]) =>
      validateStory({ ...example, memories: { order: 'thematic', entries: [entry] } }, [])
    expect(() => check({ ...memory, permission: proposed })).toThrow(
      'Missing story publication approval',
    )
    expect(() => check({ ...memory, src: '/images/memories/../example.webp' })).toThrow(
      'Invalid memory derivative',
    )
    expect(() => check({ ...memory, src: 'https://example.com/my-photo.webp' })).toThrow(
      'Invalid memory derivative',
    )
    expect(() => check({ ...memory, date: '2026-02-29' })).toThrow('Invalid memory date')
  })

  it('supports editorial sequence or stable chronological order with undated entries last', () => {
    const entries = [
      memory,
      { ...memory, id: 'later', date: '2026-07' },
      { ...memory, id: 'earlier', date: '2026-07-01' },
    ]
    expect(orderMemories({ order: 'thematic', entries }).map((item) => item.id)).toEqual([
      'portrait',
      'later',
      'earlier',
    ])
    const ordered = orderMemories({ order: 'chronological', entries })
    expect(ordered.map((item) => item.id)).toEqual(['later', 'earlier', 'portrait'])
    expect(ordered[0]).not.toHaveProperty('permission')
  })
})
