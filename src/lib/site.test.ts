import { describe, expect, it } from 'vitest'
import { getPageTitle, site } from './site'

describe('site metadata', () => {
  it('uses the portfolio title for the home route', () => {
    expect(getPageTitle()).toBe('The Digital Mind')
  })

  it('labels a route title with the portfolio name', () => {
    expect(getPageTitle('Recruiter')).toBe('Recruiter | The Digital Mind')
  })

  it('uses a neutral portfolio description without unverified claims', () => {
    expect(site.description).toBe(
      'A portfolio about building with curiosity and rebuilding with purpose.',
    )
  })
})
