import { describe, expect, it } from 'vitest'
import { poseFor, scrubJourney, stopAt, type JourneyStop } from './scroll'

const stops: JourneyStop[] = ['all', 'knowledge', 'experience', 'all']

describe('stopAt', () => {
  const offsets = [0, 900, 1800, 2700]
  it('pins to stops at their offsets and clamps outside the journey', () => {
    expect(stopAt(-400, offsets)).toBe(0)
    expect(stopAt(0, offsets)).toBe(0)
    expect(stopAt(900, offsets)).toBe(1)
    expect(stopAt(2700, offsets)).toBe(3)
    expect(stopAt(9999, offsets)).toBe(3)
  })
  it('moves continuously and reversibly between stops', () => {
    const quarter = stopAt(225, offsets)
    const half = stopAt(450, offsets)
    const threeQuarter = stopAt(675, offsets)
    expect(quarter).toBeGreaterThan(0)
    expect(quarter).toBeLessThan(half)
    expect(half).toBeCloseTo(0.5)
    expect(threeQuarter).toBeLessThan(1)
    // Same scroll position always yields the same progress, either direction.
    expect(stopAt(450, offsets)).toBe(half)
  })
})

describe('scrubJourney', () => {
  it('matches the stop poses exactly at integer progress', () => {
    expect(scrubJourney(stops, 0).pose).toEqual(poseFor('all'))
    expect(scrubJourney(stops, 1).pose).toEqual(poseFor('knowledge'))
    expect(scrubJourney(stops, 3).pose).toEqual(poseFor('all'))
    expect(scrubJourney(stops, 1).weights).toEqual({ knowledge: 1 })
  })
  it('interpolates pose and emphasis midway between clusters', () => {
    const mid = scrubJourney(stops, 1.5)
    const a = poseFor('knowledge')
    const b = poseFor('experience')
    expect(mid.pose.x).toBeCloseTo((a.x + b.x) / 2)
    expect(mid.pose.zoom).toBeCloseTo((a.zoom + b.zoom) / 2)
    expect(mid.weights.knowledge).toBeCloseTo(0.5)
    expect(mid.weights.experience).toBeCloseTo(0.5)
  })
  it('dwells near stops instead of drifting at scroll speed', () => {
    const early = scrubJourney(stops, 1.1)
    expect(early.weights.experience ?? 0).toBeLessThan(0.1)
  })
  it('clamps progress beyond either end', () => {
    expect(scrubJourney(stops, -2).pose).toEqual(poseFor('all'))
    expect(scrubJourney(stops, 99).pose).toEqual(poseFor('all'))
  })
})
