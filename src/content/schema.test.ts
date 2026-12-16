import { describe, expect, it } from 'vitest'
import { approvedContent } from './approved'
import { localPreviewProjects, localPreviewRole } from './local-preview'
import { validateSiteContent } from './schema'

describe('approved content model', () => {
  it('validates approved routes and the proposed mind graph', () => {
    expect(() => validateSiteContent(approvedContent)).not.toThrow()
    expect(approvedContent.profile.headline).toBe('I build with curiosity. I rebuild with purpose.')
  })

  it('keeps the local role line and project concepts out of the approved dataset', () => {
    expect(approvedContent.profile).not.toHaveProperty('roleLine')
    expect(approvedContent.projects).toEqual([])
    expect(localPreviewRole).toBe('Software Engineer · Product Builder')
    expect(localPreviewProjects.every((project) => project.visibility === 'local-preview')).toBe(
      true,
    )
  })

  it('rejects duplicate project slugs', () => {
    const content = {
      ...approvedContent,
      projects: [localPreviewProjects[0], { ...localPreviewProjects[1], slug: 'alongside' }],
    }

    expect(() => validateSiteContent(content)).toThrow('Project slugs must be unique')
  })

  it('rejects dangling graph edges', () => {
    const content = {
      ...approvedContent,
      mind: {
        ...approvedContent.mind,
        edges: [{ id: 'dangling-edge', from: 'curiosity', to: 'missing-node' }],
      },
    }

    expect(() => validateSiteContent(content)).toThrow(
      'Mind edge dangling-edge points to a missing node',
    )
  })
})
