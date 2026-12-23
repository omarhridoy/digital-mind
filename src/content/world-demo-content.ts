// Hybrid World island demo content: fictional meals, a fictional circle,
// and the copy around them. Local preview only — the world page dynamically
// imports this module in development, exactly like local-preview.ts, so
// none of these strings reach production bundles or HTML. Nothing here is
// a product claim, nutrition guidance, or health monitoring; every demo
// labels itself illustrative in its intro copy.

import type { RibbonDemoContent, RingDemoContent } from '../components/world/demo-types'

export const alongsideDemoContent: RingDemoContent = {
  kind: 'ring',
  title: 'Complete the circle',
  intro:
    'Illustrative mini-demo with a fictional circle — no real people, no messages sent, nothing monitored. Send a gentle check-in to each person and watch the ring light up.',
  checkInLabel: 'Check in',
  checkedLabel: 'Checked in',
  progressLabel: '{done} of {total} checked in',
  completeLabel: 'Circle complete — everyone has been checked in on.',
  resetLabel: 'Reset demo',
  members: [
    {
      id: 'neighbour',
      initial: 'N',
      role: 'Neighbour',
      response: 'All good here — thanks for checking in.',
    },
    {
      id: 'sibling',
      initial: 'S',
      role: 'Sibling',
      response: 'Busy morning, but doing fine. Talk tonight?',
    },
    {
      id: 'friend',
      initial: 'F',
      role: 'Friend',
      response: 'Out for a walk. Lovely to hear from you.',
    },
    {
      id: 'cousin',
      initial: 'C',
      role: 'Cousin',
      response: 'Quiet day at home. All is well.',
    },
    {
      id: 'walking-buddy',
      initial: 'W',
      role: 'Walking buddy',
      response: 'See you at the usual corner on Saturday.',
    },
  ],
}

export const rupoDemoContent: RibbonDemoContent = {
  kind: 'ribbon',
  title: 'Scan a fictional meal',
  intro:
    'Illustrative mini-demo with fictional meals and invented estimates — no photos, no scanning service, and not nutrition guidance. Pick a meal, scan it, adjust the estimate, and log it toward a fictional day ring.',
  chooseLabel: 'Choose a fictional meal',
  scanLabel: 'Scan meal',
  portionLabel: 'Portion',
  portionLabels: ['Smaller', 'As scanned', 'Larger'],
  estimateLabel: 'Protein estimate',
  unit: 'g',
  rangeLabel: 'Estimate range {low}–{high}g — adjust it before logging.',
  decreaseLabel: 'Decrease estimate',
  increaseLabel: 'Increase estimate',
  logLabel: 'Log to day ring',
  loggedLabel: 'Logged today (fictional)',
  emptyLabel: 'Nothing logged yet.',
  progressLabel: '{total}g of {goal}g fictional day ring',
  completeLabel: 'Day ring complete — nicely logged.',
  resetLabel: 'Reset demo',
  goal: 75,
  meals: [
    {
      id: 'sunrise-bowl',
      label: 'Sunrise bowl',
      detail: 'Fictional eggs, yoghurt and seeds',
      low: 18,
      high: 26,
    },
    {
      id: 'harbour-lunch',
      label: 'Harbour lunch',
      detail: 'Fictional fish, rice and greens',
      low: 28,
      high: 38,
    },
    {
      id: 'garden-supper',
      label: 'Garden supper',
      detail: 'Fictional lentils, feta and herbs',
      low: 20,
      high: 29,
    },
    {
      id: 'trail-snack',
      label: 'Trail snack',
      detail: 'Fictional nuts, cheese and fruit',
      low: 9,
      high: 14,
    },
  ],
}
