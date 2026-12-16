import { describe, it, expect } from 'vitest'
import { createHash } from 'node:crypto'
import { approvedContent } from './approved'
import { validateSiteContent } from './schema'
import { localPreviewProjects } from './local-preview'
import {
  emptyCareer,
  validateCareer,
  chronological,
  groups,
  sources,
  contactHref,
  type Contact,
  type Career,
} from './career'
import { resumeBytes, downloadResponse } from '../lib/resume'

// Synthetic records only. The private review file is never a test fixture.
function sample(): Career {
  const c = emptyCareer()
  c.evidence = [{ id: 'source', source: 'owner', status: 'approved', reviewedOn: '2024-05-12' }]
  c.skills = [{ id: 'testing', label: 'Example testing', group: 'architecture' }]
  const statement = {
    id: 'example',
    kind: 'responsibility' as const,
    text: 'Sample statement',
    evidenceId: 'source',
    skills: ['testing'],
  }
  c.experience = [
    {
      id: 'job',
      title: 'Example role',
      employer: 'Example employer',
      client: 'Example client',
      start: '2023-01',
      end: '2024-02',
      evidenceId: 'source',
      statements: [statement],
    },
  ]
  return c
}

describe('Professional evidence and release controls', () => {
  it('connects work and project evidence without copying the skill', () => {
    const c = sample()
    c.examples = [{ ...c.experience[0].statements[0], id: 'second', projectId: 'portfolio' }]
    validateCareer(c, [], false)
    expect(Object.keys(groups)).toHaveLength(7)
    expect(sources(c, []).map(({ label }) => label)).toEqual(['Example role', 'The Digital Mind'])
    expect(c.skills).toHaveLength(1)
  })
  it('sorts roles by start date without mutating the content', () => {
    const r = sample().experience[0]
    const list = [{ ...r, start: '2020-01' }, r]
    expect(chronological(list)[0]).toBe(r)
    expect(list[1]).toBe(r)
  })
  it.each(['2023-13', '2022-01', 'Present', '2099-01', 'unconfirmed'])(
    'rejects a public date of %s',
    (end) => {
      const c = sample()
      c.experience[0].end = end
      expect(() => validateCareer(c, [], false)).toThrow('dates')
      if (end === 'unconfirmed') validateCareer(c, [], true)
    },
  )
  it('requires a distinct employer for client work', () => {
    const c = sample()
    c.experience[0].client = ' EXAMPLE EMPLOYER '
    expect(() => validateCareer(c, [], false)).toThrow('client')
  })
  it('rejects an incomplete claim, an orphan skill and a guessed project', () => {
    const c = sample()
    const item = c.experience[0].statements[0]
    item.evidenceId = 'missing'
    expect(() => validateCareer(c, [], true)).toThrow('Missing evidence')
    item.evidenceId = 'source'
    item.skills = []
    expect(() => validateCareer(c, [], true)).toThrow('requires a role')
    c.examples = [{ ...item, id: 'another', projectId: 'unreleased' }]
    expect(() => validateCareer(c, [], true)).toThrow('Missing project')
  })
  it('rejects duplicate or invalid skill links', () => {
    const c = sample()
    const s = c.experience[0].statements[0]
    s.skills.push('testing')
    expect(() => validateCareer(c, [], true)).toThrow('Duplicate skill')
    s.skills = ['unverified']
    expect(() => validateCareer(c, [], true)).toThrow('Unsupported')
    c.skills.push({ ...c.skills[0] })
    expect(() => validateCareer(c, [], true)).toThrow('duplicate career ID')
  })
  it('keeps documentation, drafts, role lines and project concepts out of the public dataset', () => {
    const career = sample()
    career.evidence[0].status = 'documented'
    validateCareer(career, [], true)
    expect(() => validateSiteContent({ ...approvedContent, career })).toThrow('Unapproved')
    career.evidence[0].status = 'proposed'
    expect(() => validateCareer(career, [], true)).toThrow('Unsupported')
    expect(() =>
      validateSiteContent({ ...approvedContent, projects: localPreviewProjects }),
    ).toThrow('Preview')
    expect(() =>
      validateSiteContent({
        ...approvedContent,
        profile: { ...approvedContent.profile, roleLine: 'Draft' },
      }),
    ).toThrow('role approval')
  })
  it('only accepts reviewed email and profile destinations', () => {
    const c = sample()
    const link: Contact = { kind: 'email', value: 'example@example.org', evidenceId: 'source' }
    c.contacts = [link]
    validateCareer(c, [], false)
    expect(contactHref(link)).toBe('mailto:example@example.org')
    expect(
      contactHref({ ...link, kind: 'linkedin', value: 'https://www.linkedin.com/in/example' }),
    ).toBe('https://www.linkedin.com/in/example')
    for (const value of [
      'https://github.com.example.org/foo',
      'javascript:void(0)',
      'https://github.com/user?q=1',
    ])
      expect(() => contactHref({ ...link, kind: 'github', value })).toThrow()
    expect(() => contactHref({ ...link, value: 'example@example.org?bcc=x' })).toThrow()
    expect(() => contactHref({ ...link, value: 'example@invalid..org' })).toThrow()
    expect(contactHref({ ...link, kind: 'github', value: 'https://github.com/example' })).toBe(
      'https://github.com/example',
    )
    c.evidence[0].status = 'documented'
    expect(() => validateCareer(c, [], true)).toThrow('Unapproved')
  })
  it('serves only the reviewed PDF bytes and withholds missing, altered or unapproved files', async () => {
    const c = sample()
    // Minimal byte signature for testing the hash gate, never distributed as a PDF.
    const data = Buffer.from('%PDF-1.7\nfixture\n%%EOF')
    c.resume = {
      version: 'fixture',
      sha256: createHash('sha256').update(data).digest('hex'),
      evidenceId: 'source',
    }
    validateCareer(c, [], false)
    const response = downloadResponse(await resumeBytes(c, async () => data))
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toBe('application/pdf')
    expect(response.headers.get('content-disposition')).toMatch(/^attachment/)
    expect(Buffer.from(await response.arrayBuffer())).toEqual(data)
    expect(await resumeBytes(c, async () => Buffer.concat([data, Buffer.from('x')]))).toBeNull()
    expect(
      await resumeBytes(c, async () => {
        throw Error('missing')
      }),
    ).toBeNull()
    c.evidence[0].status = 'documented'
    expect(await resumeBytes(c, async () => data)).toBeNull()
    expect(downloadResponse(null).status).toBe(404)
  })
})
