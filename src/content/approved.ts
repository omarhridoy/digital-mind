import type { SiteContent } from './schema'
import { emptyCareer } from './career'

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
  career: emptyCareer(),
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
