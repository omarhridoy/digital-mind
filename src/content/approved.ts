import type { SiteContent } from './schema'

export const approvedContent: SiteContent = {
  profile: {
    id: 'omar-salauddin',
    displayName: 'Omar Salauddin',
    headline: 'I build with curiosity. I rebuild with purpose.',
  },
  navigation: [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'work', label: 'Work', href: '/work' },
    { id: 'mind', label: 'Mind', href: '/mind' },
    { id: 'recruiter', label: 'Recruiter view', href: '/recruiter' },
  ],
  projects: [],
  // Owner-approved 2026-12-18: current employer/title/dates, Applied AI
  // direction, email and LinkedIn. Everything else résumé-derived stays
  // in local preview pending approval.
  career: {
    experience: [
      {
        id: 'aptus',
        title: 'Software Developer',
        employer: 'Aptus Business Solutions',
        start: '2022-11',
        end: 'present',
        evidenceId: 'owner-approval-2026-12-18',
        statements: [
          {
            id: 'aptus-current-role',
            kind: 'responsibility',
            text: 'Software Developer at Aptus Business Solutions since November 2022.',
            evidenceId: 'owner-approval-2026-12-18',
            skills: [],
          },
        ],
      },
    ],
    skills: [],
    evidence: [
      {
        id: 'owner-approval-2026-12-18',
        source: 'owner',
        status: 'approved',
        reviewedOn: '2026-12-18',
      },
    ],
    examples: [],
    contacts: [
      { kind: 'email', value: 'omarshridoy@gmail.com', evidenceId: 'owner-approval-2026-12-18' },
      {
        kind: 'linkedin',
        value: 'https://www.linkedin.com/in/omar-salauddin-73401b16b/',
        evidenceId: 'owner-approval-2026-12-18',
      },
    ],
  },
  story: null,
  mind: {
    clusters: [
      { id: 'curiosity-craft', label: 'Curiosity & Craft' },
      { id: 'interruption-return', label: 'Interruption & Return' },
      { id: 'creations-becoming', label: 'Creations & Becoming' },
    ],
    nodes: [
      {
        id: 'curiosity',
        label: 'Curiosity',
        description: 'Questions open pathways through the network.',
        clusterId: 'curiosity-craft',
      },
      {
        id: 'architect',
        label: 'Architect',
        description: 'Ideas take shape through deliberate structure.',
        clusterId: 'curiosity-craft',
      },
      {
        id: 'interruption',
        label: 'Interruption',
        description: 'The visual story quiets and leaves room to pause.',
        clusterId: 'interruption-return',
      },
      {
        id: 'reconnection',
        label: 'Reconnection',
        description: 'Warm paths find their way back into the network.',
        clusterId: 'interruption-return',
      },
      {
        id: 'creations',
        label: 'Creations',
        description: 'A place for purposeful work to branch outward.',
        clusterId: 'creations-becoming',
      },
      {
        id: 'becoming',
        label: 'Becoming',
        description: 'Blue and amber pathways settle into a shared form.',
        clusterId: 'creations-becoming',
      },
    ],
    edges: [
      { id: 'curiosity-architect', from: 'curiosity', to: 'architect' },
      { id: 'architect-interruption', from: 'architect', to: 'interruption' },
      { id: 'interruption-reconnection', from: 'interruption', to: 'reconnection' },
      { id: 'reconnection-creations', from: 'reconnection', to: 'creations' },
      { id: 'creations-becoming', from: 'creations', to: 'becoming' },
    ],
  },
}
