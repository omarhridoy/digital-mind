// Demo content shapes. Values and copy are supplied by the server page in
// local preview only (see src/content/world-demo-content.ts, dynamically
// imported in development), so no demo strings ship in production bundles.

import type { DemoMember } from './alongside-demo'
import type { DemoMeal } from './rupo-demo'

export type RingDemoContent = {
  kind: 'ring'
  title: string
  intro: string
  checkInLabel: string
  checkedLabel: string
  /** Template with {done} and {total} placeholders. */
  progressLabel: string
  completeLabel: string
  resetLabel: string
  members: DemoMember[]
}

export type RibbonDemoContent = {
  kind: 'ribbon'
  title: string
  intro: string
  chooseLabel: string
  scanLabel: string
  portionLabel: string
  portionLabels: [string, string, string]
  estimateLabel: string
  unit: string
  /** Template with {low} and {high} placeholders. */
  rangeLabel: string
  decreaseLabel: string
  increaseLabel: string
  logLabel: string
  loggedLabel: string
  emptyLabel: string
  /** Template with {total} and {goal} placeholders. */
  progressLabel: string
  completeLabel: string
  resetLabel: string
  goal: number
  meals: DemoMeal[]
}

export type IslandDemoContent = RingDemoContent | RibbonDemoContent

/** Fill {name} placeholders in a server-supplied label template. */
export function fillLabel(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}
