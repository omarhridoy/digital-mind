import { describe, expect, it } from 'vitest'
import { claim, claimable, demoFinished, demoScore, initialDemo } from './territory-demo'

describe('territory hex-claim demo', () => {
  it('starts with two protected homes on a 19-cell fictional map', () => {
    const state = initialDemo()
    expect(state.cells).toHaveLength(19)
    expect(demoScore(state)).toEqual({ you: 1, rival: 1, open: 17 })
    expect(state.cells.filter((cell) => cell.home)).toHaveLength(2)
  })

  it('only allows claims next to your territory', () => {
    const state = initialDemo()
    const far = state.cells.find((cell) => cell.id === '0,0')!
    const near = state.cells.find((cell) => cell.id === '-1,1')!
    expect(claimable(state, far)).toBe(false)
    expect(claimable(state, near)).toBe(true)
    expect(claim(state, '0,0')).toBe(state)
  })

  it('claims, then the rival deterministically pushes back', () => {
    const first = claim(initialDemo(), '-1,1')
    expect(first.moves).toBe(1)
    expect(first.lastClaim).toBe('-1,1')
    expect(first.lastRival).not.toBeNull()
    expect(demoScore(first)).toEqual({ you: 2, rival: 2, open: 15 })
    const replay = claim(initialDemo(), '-1,1')
    expect(replay).toEqual(first)
  })

  it('protects home cells from flipping', () => {
    const state = initialDemo()
    const rivalHome = state.cells.find((cell) => cell.owner === 'rival')!
    expect(claimable(state, rivalHome)).toBe(false)
    expect(claim(state, rivalHome.id)).toBe(state)
  })

  it('finishes when no claim remains and resets cleanly', () => {
    let state = initialDemo()
    for (let guard = 0; guard < 40 && !demoFinished(state); guard++) {
      const next = state.cells.find((cell) => claimable(state, cell))
      if (!next) break
      state = claim(state, next.id)
    }
    expect(demoFinished(state)).toBe(true)
    const score = demoScore(state)
    expect(score.you + score.rival + score.open).toBe(19)
    expect(initialDemo().moves).toBe(0)
  })
})
