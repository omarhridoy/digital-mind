import type { ProjectContent } from './schema'

export const localPreviewRole = 'Software Engineer · Product Builder'

export const localPreviewProjects: ProjectContent[] = [
  {
    id: 'alongside',
    slug: 'alongside',
    title: 'Alongside',
    theme: 'Empathy',
    summary: 'A calm care companion concept centered on a person and their chosen circle.',
    concept: 'Care circle',
    visibility: 'local-preview',
  },
  {
    id: 'rupo',
    slug: 'rupo',
    title: 'Rupo',
    theme: 'Understanding',
    summary: 'A personal record concept that gives information a clear timeline.',
    concept: 'Personal timeline',
    visibility: 'local-preview',
  },
  {
    id: 'territory',
    slug: 'territory',
    title: 'Territory',
    theme: 'Connection',
    summary: 'A fictional neighborhood discovery concept centered on group activity.',
    concept: 'Neighborhood map',
    visibility: 'local-preview',
  },
]
