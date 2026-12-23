import { describe, expect, it } from 'vitest'
import { rupoDemoContent } from '../../content/world-demo-content'
import {
  adjustEstimate,
  canLog,
  estimateRange,
  initialRupo,
  logMeal,
  rupoComplete,
  rupoEntryLimit,
  rupoProgress,
  rupoTotal,
  scanMeal,
  selectMeal,
  setPortion,
} from './rupo-demo'

const meals = rupoDemoContent.meals
const harbour = meals.find((meal) => meal.id === 'harbour-lunch')!
const sunrise = meals.find((meal) => meal.id === 'sunrise-bowl')!

describe('rupo fictional scan-and-log demo', () => {
  it('ships fictional meals with ordered estimate ranges and a day goal', () => {
    expect(meals.length).toBeGreaterThanOrEqual(3)
    for (const meal of meals) {
      expect(meal.low).toBeGreaterThan(0)
      expect(meal.high).toBeGreaterThan(meal.low)
    }
    expect(rupoDemoContent.goal).toBeGreaterThan(0)
    expect(rupoDemoContent.intro).toMatch(/fictional/i)
    expect(rupoDemoContent.intro).toMatch(/not nutrition guidance/i)
  })

  it('scans deterministically to the midpoint estimate', () => {
    const selected = selectMeal(initialRupo(), harbour.id)
    expect(canLog(selected)).toBe(false)
    const scanned = scanMeal(selected, harbour)
    expect(estimateRange(harbour, 1)).toEqual({ low: 28, high: 38, mid: 33 })
    expect(scanned.estimate).toBe(33)
    expect(canLog(scanned)).toBe(true)
    // Scanning the wrong meal or rescanning is a no-op.
    expect(scanMeal(selected, sunrise)).toBe(selected)
    expect(scanMeal(scanned, harbour)).toBe(scanned)
  })

  it('scales the range by portion and resets the estimate', () => {
    const scanned = scanMeal(selectMeal(initialRupo(), harbour.id), harbour)
    const smaller = setPortion(scanned, harbour, 0)
    expect(estimateRange(harbour, 0)).toEqual({ low: 21, high: 29, mid: 25 })
    expect(smaller.estimate).toBe(25)
    const larger = setPortion(smaller, harbour, 2)
    expect(estimateRange(harbour, 2)).toEqual({ low: 35, high: 48, mid: 42 })
    expect(larger.estimate).toBe(42)
    expect(setPortion(larger, harbour, 9)).toBe(larger)
  })

  it('clamps manual estimate adjustments to the scanned range', () => {
    let state = scanMeal(selectMeal(initialRupo(), sunrise.id), sunrise)
    expect(state.estimate).toBe(22)
    state = adjustEstimate(state, sunrise, 2)
    expect(state.estimate).toBe(24)
    for (let i = 0; i < 10; i++) state = adjustEstimate(state, sunrise, 2)
    expect(state.estimate).toBe(26)
    for (let i = 0; i < 10; i++) state = adjustEstimate(state, sunrise, -2)
    expect(state.estimate).toBe(18)
  })

  it('logs toward the day ring, completes, and resets cleanly', () => {
    let state = initialRupo()
    const log = (meal: typeof harbour) => {
      state = logMeal(scanMeal(selectMeal(state, meal.id), meal))
    }
    log(harbour)
    expect(rupoTotal(state)).toBe(33)
    expect(state.selectedId).toBeNull()
    expect(rupoProgress(state, rupoDemoContent.goal)).toBeCloseTo(33 / 75)
    log(harbour)
    log(sunrise)
    expect(rupoTotal(state)).toBe(88)
    expect(rupoComplete(state, rupoDemoContent.goal)).toBe(true)
    expect(rupoProgress(state, rupoDemoContent.goal)).toBe(1)
    expect(initialRupo()).toEqual({
      selectedId: null,
      scanned: false,
      portion: 1,
      estimate: null,
      entries: [],
    })
  })

  it('caps logged entries and ignores logging before a scan', () => {
    expect(logMeal(initialRupo()).entries).toHaveLength(0)
    let state = initialRupo()
    for (let i = 0; i < rupoEntryLimit + 2; i++) {
      state = logMeal(scanMeal(selectMeal(state, sunrise.id), sunrise))
    }
    expect(state.entries).toHaveLength(rupoEntryLimit)
  })
})
