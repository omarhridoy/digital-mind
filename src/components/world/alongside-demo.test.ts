import { describe, expect, it } from 'vitest'
import { alongsideDemoContent } from '../../content/world-demo-content'
import {
  alongsideComplete,
  alongsideLit,
  alongsideProgress,
  checkIn,
  initialAlongside,
} from './alongside-demo'

const members = alongsideDemoContent.members

describe('alongside fictional circle check-in demo', () => {
  it('ships a fictional circle matching the five ring nodes', () => {
    expect(members).toHaveLength(5)
    expect(new Set(members.map((member) => member.id)).size).toBe(5)
    for (const member of members) {
      expect(member.initial).toHaveLength(1)
      expect(member.response.length).toBeGreaterThan(0)
    }
    expect(alongsideDemoContent.intro).toMatch(/fictional/i)
    expect(alongsideDemoContent.intro).toMatch(/no messages sent/i)
  })

  it('checks in deterministically and lights nodes in member order', () => {
    let state = initialAlongside()
    state = checkIn(state, 'friend', members)
    state = checkIn(state, 'neighbour', members)
    expect(state.checkedIds).toEqual(['friend', 'neighbour'])
    expect(state.lastId).toBe('neighbour')
    expect(alongsideLit(state, members)).toEqual([true, false, true, false, false])
    expect(alongsideProgress(state, members)).toBeCloseTo(2 / 5)
    expect(alongsideComplete(state, members)).toBe(false)
  })

  it('ignores repeat and unknown check-ins', () => {
    const state = checkIn(initialAlongside(), 'sibling', members)
    expect(checkIn(state, 'sibling', members)).toBe(state)
    expect(checkIn(state, 'nobody', members)).toBe(state)
  })

  it('completes the circle and resets cleanly', () => {
    let state = initialAlongside()
    for (const member of members) state = checkIn(state, member.id, members)
    expect(alongsideComplete(state, members)).toBe(true)
    expect(alongsideProgress(state, members)).toBe(1)
    expect(alongsideLit(state, members)).toEqual([true, true, true, true, true])
    expect(initialAlongside()).toEqual({ checkedIds: [], lastId: null })
  })
})
