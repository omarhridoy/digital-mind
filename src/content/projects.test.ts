import { describe, expect, it } from 'vitest'
import { approvedContent } from './approved'
import { localPreviewProjects } from './local-preview'
import { attachCaseStudies, type CaseStudy } from './projects'
import { validateSiteContent } from './schema'

const proof = 'test-evidence'
function sample(): CaseStudy {
  return {
    category: 'Sample product',
    shortSummary: 'A sample for content validation.',
    overview: { text: 'An account of the sample product.', evidenceId: proof },
    status: 'development-build',
    statusDetail: { text: 'The sample has an implementation.', evidenceId: proof },
    approval: 'pending',
    lastReviewedOn: '2026-12-17',
    evidence: [{ id: proof, state: 'code-verified', reviewedOn: '2026-12-17' }],
    technologies: [{ id: 'sample-stack', label: 'Sample stack', evidenceId: proof }],
    architecture: {
      title: 'Example architecture',
      summary: 'Send records from the device to a reader.',
      steps: [
        { label: 'Device', boundary: 'Device', detail: 'Creates the record.', evidenceId: proof },
        {
          label: 'Reader',
          boundary: 'Service',
          detail: 'Reads the record.',
          receives: 'Record',
          evidenceId: proof,
        },
      ],
    },
    sections: [],
  }
}

function privateSite(study: CaseStudy) {
  return {
    ...approvedContent,
    projects: attachCaseStudies(localPreviewProjects, { alongside: study }),
  }
}

describe('case study content', () => {
  it('accepts a review case study without screenshots, demo links or optional evidence', () => {
    expect(() => validateSiteContent(privateSite(sample()), true)).not.toThrow()
  })

  it('rejects unknown draft identifiers and approved records from review files', () => {
    expect(() => attachCaseStudies(localPreviewProjects, { missing: sample() })).toThrow()
    expect(() =>
      attachCaseStudies(localPreviewProjects, { alongside: { ...sample(), approval: 'approved' } }),
    ).toThrow()
  })

  it('allows private books of evidence only in preview and denies future graph eligibility', () => {
    expect(() => validateSiteContent(privateSite(sample()))).toThrow('Preview content')
    expect(() =>
      validateSiteContent(privateSite({ ...sample(), graphApprovalId: 'graph-approval' }), true),
    ).toThrow('Graph approval requires public case study approval')
  })

  it('requires independent case study, evidence and graph decisions for release data', () => {
    const project = {
      ...localPreviewProjects[0],
      visibility: 'public' as const,
      caseStudy: sample(),
    }
    const release = { ...approvedContent, projects: [project] }
    expect(() => validateSiteContent(release)).toThrow('Missing case study approval')
    project.caseStudy.approval = 'approved'
    project.caseStudy.approvalId = 'approved-case-study'
    expect(() => validateSiteContent(release)).toThrow('Invalid project evidence')
    project.caseStudy.evidence[0].approvalId = 'approved-evidence'
    expect(() => validateSiteContent(release)).not.toThrow()
    expect(project.caseStudy.graphApprovalId).toBeUndefined()
    project.caseStudy.graphApprovalId = project.caseStudy.approvalId
    expect(() => validateSiteContent(release)).toThrow('Graph approval')
    project.caseStudy.graphApprovalId = 'approved-graph-use'
    expect(() => validateSiteContent(release)).not.toThrow()
    expect(attachCaseStudies([project], { alongside: sample() })).toEqual([project])
  })

  it('rejects attributed contributions and released status inferred from source alone', () => {
    const study = sample()
    expect(() =>
      validateSiteContent(privateSite({ ...study, contribution: study.overview }), true),
    ).toThrow('Project attribution needs owner confirmation')
    expect(() => validateSiteContent(privateSite({ ...study, status: 'released' }), true)).toThrow(
      'Release status needs owner confirmation',
    )
  })

  it('validates diagram flows and evidence, tech references and related IDs', () => {
    const study = sample()
    delete study.architecture.steps[1].receives
    expect(() => validateSiteContent(privateSite(study), true)).toThrow('Invalid architecture flow')
    study.architecture.steps[1].receives = 'Record'
    study.architecture.steps[1].evidenceId = 'missing'
    expect(() => validateSiteContent(privateSite(study), true)).toThrow(
      'Missing project claim evidence',
    )
    study.architecture.steps[1].evidenceId = proof
    study.technologies[0].evidenceId = 'missing'
    expect(() => validateSiteContent(privateSite(study), true)).toThrow()
    expect(() =>
      validateSiteContent(privateSite({ ...sample(), relatedProjectIds: ['missing'] }), true),
    ).toThrow('Invalid related project')
    expect(() =>
      validateSiteContent(privateSite({ ...sample(), skillIds: ['missing'] }), true),
    ).toThrow('Missing project skill evidence')
  })
})
