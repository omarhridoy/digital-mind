// Deterministic fictional scan-and-log mini-demo rules, independent of
// rendering. Meal data and all copy arrive from the server (local preview
// only); this module holds generic arithmetic so production bundles carry
// no unapproved project detail. Illustrative only: fictional meals and
// estimates, no advice, no personal data.

export type DemoMeal = {
  id: string
  label: string
  detail: string
  low: number
  high: number
}

export type RupoEntry = { mealId: string; amount: number }

export type RupoState = {
  selectedId: string | null
  scanned: boolean
  portion: number
  estimate: number | null
  entries: RupoEntry[]
}

export const portionMultipliers = [0.75, 1, 1.25] as const
export const estimateStep = 2
export const rupoEntryLimit = 6

export function initialRupo(): RupoState {
  return { selectedId: null, scanned: false, portion: 1, estimate: null, entries: [] }
}

export function estimateRange(
  meal: DemoMeal,
  portion: number,
): { low: number; high: number; mid: number } {
  const multiplier = portionMultipliers[portion] ?? 1
  const low = Math.round(meal.low * multiplier)
  const high = Math.round(meal.high * multiplier)
  return { low, high, mid: Math.round((low + high) / 2) }
}

export function selectMeal(state: RupoState, mealId: string): RupoState {
  if (state.selectedId === mealId) return state
  return { ...state, selectedId: mealId, scanned: false, portion: 1, estimate: null }
}

export function scanMeal(state: RupoState, meal: DemoMeal): RupoState {
  if (state.selectedId !== meal.id || state.scanned) return state
  return { ...state, scanned: true, estimate: estimateRange(meal, state.portion).mid }
}

export function setPortion(state: RupoState, meal: DemoMeal, portion: number): RupoState {
  if (!state.scanned || state.selectedId !== meal.id) return state
  if (portion < 0 || portion >= portionMultipliers.length || portion === state.portion) {
    return state
  }
  return { ...state, portion, estimate: estimateRange(meal, portion).mid }
}

export function adjustEstimate(state: RupoState, meal: DemoMeal, delta: number): RupoState {
  if (!state.scanned || state.selectedId !== meal.id || state.estimate === null) return state
  const { low, high } = estimateRange(meal, state.portion)
  const estimate = Math.min(high, Math.max(low, state.estimate + delta))
  return estimate === state.estimate ? state : { ...state, estimate }
}

export function canLog(state: RupoState): boolean {
  return (
    state.scanned &&
    state.selectedId !== null &&
    state.estimate !== null &&
    state.entries.length < rupoEntryLimit
  )
}

export function logMeal(state: RupoState): RupoState {
  if (!canLog(state)) return state
  return {
    selectedId: null,
    scanned: false,
    portion: 1,
    estimate: null,
    entries: [...state.entries, { mealId: state.selectedId!, amount: state.estimate! }],
  }
}

export function rupoTotal(state: RupoState): number {
  return state.entries.reduce((sum, entry) => sum + entry.amount, 0)
}

export function rupoProgress(state: RupoState, goal: number): number {
  if (goal <= 0) return 0
  return Math.min(1, rupoTotal(state) / goal)
}

export function rupoComplete(state: RupoState, goal: number): boolean {
  return goal > 0 && rupoTotal(state) >= goal
}
