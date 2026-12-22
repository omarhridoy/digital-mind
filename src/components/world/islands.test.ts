import { describe, expect, it } from 'vitest'
import {
  guidedStops,
  islandSlots,
  parseWorldParams,
  slotFor,
  storedMode,
  worldSearch,
} from './islands'

describe('world island configuration', () => {
  it('gives each island a distinct shape, pose and spark', () => {
    expect(islandSlots).toHaveLength(3)
    expect(new Set(islandSlots.map((slot) => slot.variant)).size).toBe(3)
    for (const slot of islandSlots) {
      expect(slot.position).toHaveLength(3)
      expect(slot.camera).toHaveLength(3)
      expect(slot.spark).toHaveLength(3)
    }
  })

  it('keeps every island clear of the others in the foreground arc', () => {
    for (let i = 0; i < islandSlots.length; i++) {
      for (let j = i + 1; j < islandSlots.length; j++) {
        const [ax, , az] = islandSlots[i].position
        const [bx, , bz] = islandSlots[j].position
        expect(Math.hypot(ax - bx, az - bz)).toBeGreaterThan(4.2)
      }
    }
    // Ribbon sits centre-front, ring and hex flank it: nothing stacks
    // behind the Core from the overview camera.
    expect(islandSlots[1].position[2]).toBeGreaterThan(islandSlots[0].position[2])
    expect(islandSlots[0].position[0]).toBeLessThan(0)
    expect(islandSlots[2].position[0]).toBeGreaterThan(0)
  })

  it('clamps slot lookup to the archipelago', () => {
    expect(slotFor(-4)).toBe(islandSlots[0])
    expect(slotFor(99)).toBe(islandSlots[2])
  })
})

describe('world URL parameters', () => {
  it('parses a direct mode and focus link', () => {
    expect(parseWorldParams('?mode=builder&focus=rupo')).toEqual({
      mode: 'builder',
      focus: 'rupo',
    })
    expect(parseWorldParams('mode=recruiter')).toEqual({ mode: 'recruiter', focus: null })
  })

  it('rejects unknown modes and unsafe focus values', () => {
    expect(parseWorldParams('?mode=admin&focus=../etc')).toEqual({ mode: null, focus: null })
    expect(parseWorldParams('')).toEqual({ mode: null, focus: null })
  })

  it('round-trips through worldSearch', () => {
    expect(worldSearch('explorer', 'territory')).toBe('?mode=explorer&focus=territory')
    expect(worldSearch(null, null)).toBe('')
    expect(parseWorldParams(worldSearch('recruiter', null))).toEqual({
      mode: 'recruiter',
      focus: null,
    })
  })

  it('validates a remembered mode', () => {
    expect(storedMode('builder')).toBe('builder')
    expect(storedMode('stalker')).toBeNull()
    expect(storedMode(null)).toBeNull()
  })
})

describe('recruiter guided order', () => {
  it('runs identity, islands in content order, then contact', () => {
    const stops = guidedStops([
      { slug: 'a', title: 'A' },
      { slug: 'b', title: 'B' },
    ])
    expect(stops.map((stop) => stop.kind)).toEqual(['identity', 'island', 'island', 'contact'])
    expect(stops[1]).toMatchObject({ slug: 'a' })
  })

  it('still guides with no approved islands', () => {
    expect(guidedStops([]).map((stop) => stop.kind)).toEqual(['identity', 'contact'])
  })
})
