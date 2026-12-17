import { readFile, readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'

const exists = async (name) =>
  stat(name).then(
    () => true,
    () => false,
  )
const draft = JSON.parse(await readFile('private/planning/story-review.json', 'utf8'))
const careerPath = 'private/planning/career-review.json'
const career = (await exists(careerPath)) ? JSON.parse(await readFile(careerPath, 'utf8')) : null
const graphMode = process.argv.includes('--mind')
const projectMode = graphMode || process.argv.includes('--projects')
const graph = graphMode
  ? JSON.parse(await readFile('private/planning/mind-review.json', 'utf8'))
  : null
const graphMarkers = graph
  ? [
      'mind-review.json',
      'phase-08-review.zip',
      'phase-08-owner-review.md',
      ...graph.nodes.flatMap(({ id, source }) => [
        '/mind?node=' + id,
        source.kind === 'concept' ? source.description : undefined,
      ]),
      ...graph.edges.flatMap(({ id, explanation }) => [`"id":"${id}"`, explanation]),
    ]
  : []
const projects = projectMode
  ? JSON.parse(await readFile('private/planning/project-review.json', 'utf8'))
  : null
const projectMarkers = projects
  ? [
      'project-review.json',
      'phase-07-technical-evidence.md',
      'phase-07-owner-review.md',
      'phase-07-asset-register.md',
      'phase-07-review.zip',
      ...Object.entries(projects).flatMap(([slug, study]) => [
        '/work/' + slug,
        study.shortSummary,
        study.overview.text,
        study.statusDetail.text,
        study.preview?.caption,
        study.preview?.screenshot?.src,
        study.architecture.title,
        study.architecture.summary,
        ...study.architecture.steps.map((step) => step.detail),
        ...study.sections.flatMap((section) => section.claims.map((claim) => claim.text)),
        study.contribution?.text,
        study.demo?.href,
      ]),
    ]
  : []
const chapterCopy = Object.values(draft.chapters).flatMap(({ lead, paragraphs }) => [
  lead,
  ...paragraphs,
])
const fragments = chapterCopy.flatMap((line) => {
  const words = line
    .replace(/[^\p{L}\p{N}\s’'-]/gu, ' ')
    .trim()
    .split(/\s+/)
  const months =
    line.match(
      /\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}\b/g,
    ) ?? []
  return [
    ...months,
    ...(words.length >= 7 ? [words.slice(words.length > 8 ? -4 : -3).join(' ')] : []),
  ]
})
const media = (draft.memories?.entries ?? []).flatMap((item) => [item.src, item.alt, item.caption])
const roles = (career?.experience ?? []).flatMap((role) => [
  role.employer,
  role.client,
  ...role.statements.map((item) => item.text),
])
const needles = [
  ...new Set(
    [
      ...chapterCopy,
      ...fragments,
      draft.bridge?.note,
      ...media,
      career?.summary?.text,
      ...roles,
      'story-review.json',
      'career-review.json',
      'phase-06-owner-review.md',
      'story-gallery.json',
      'Synthetic gallery fixture',
      ...projectMarkers,
      ...graphMarkers,
    ].filter(Boolean),
  ),
]

// Normalise the common serialisations used in HTML, JSON, source maps and RSC.
const normalize = (content) =>
  content
    .replace(/&(?:apos|#0*39|#x0*27);|\\u0027/gi, "'")
    .replace(/\\u([a-f0-9]{4})/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&quot;/gi, '"')
    .replace(/\\"/g, '"')
    .replace(/&amp;/gi, '&')
    .toLowerCase()
const markers = needles.map(normalize)
const hits = []
let scanned = 0
async function inspect(file) {
  scanned++
  const text = normalize(await readFile(file, 'utf8'))
  const matches = markers.flatMap((marker, index) => (text.includes(marker) ? [index + 1] : []))
  if (matches.length) hits.push(`${file}: marker IDs ${matches.join(', ')}`)
}
async function walk(root) {
  for (const entry of await readdir(root, { withFileTypes: true })) {
    const file = join(root, entry.name)
    if (entry.isDirectory()) await walk(file)
    else if (entry.isFile()) await inspect(file)
    else hits.push(`${file}: unexpected non-regular artifact`)
  }
}

for (const root of ['.next/server', '.next/static', 'public']) await walk(root)
for (const optional of ['.next/standalone', 'out']) if (await exists(optional)) await walk(optional)
for (const entry of await readdir('.next', { withFileTypes: true })) {
  if (entry.isFile()) await inspect(join('.next', entry.name))
}
const expectedAssets = ['fonts', 'licenses', 'images']
const expectedImages = [
  'architect.webp',
  'becoming.webp',
  'creations.webp',
  'interruption.webp',
  'living-core.webp',
  'reconnection.webp',
]
const assetRoots = await readdir('public')
const images = await readdir('public/images')
if (
  assetRoots.some((name) => !expectedAssets.includes(name)) ||
  images.some((name) => !expectedImages.includes(name))
)
  hits.push(
    'Unexpected public asset path. Review new assets and amend the release allowlist only after approval.',
  )

console.log(
  JSON.stringify(
    {
      scanned,
      markers: markers.length,
      storyNotes: chapterCopy.length + Number(Boolean(draft.bridge)),
      projectMarkers: projectMarkers.filter(Boolean).length,
      graphMarkers: graphMarkers.filter(Boolean).length,
      hits,
    },
    null,
    2,
  ),
)
if (hits.length) process.exitCode = 1
