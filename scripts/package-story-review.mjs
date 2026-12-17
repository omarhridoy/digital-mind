import { copyFile, readdir, readFile, writeFile } from 'node:fs/promises'

const root = 'private/phase-06-review/'
const draft = JSON.parse(await readFile('private/planning/story-review.json', 'utf8'))
const worksheet = 'phase-06-owner-review.md'
const report = 'phase-06-interruption-reconnection.md'
const escape = (text) =>
  text.replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  )
const name = (view) =>
  view === 'desktop' ? 'Desktop · 1440 × 900' : 'Mobile emulation · 390 × 844'
const views = ['desktop', 'mobile']
const headings = {
  experience: 'The Architect',
  story: 'The Interruption',
  purpose: 'The Reconnection',
  work: 'Creations',
}
const screenshot = (file, label) =>
  `<figure><a href="media/${file}.jpg"><img src="media/${file}.jpg" alt="${escape(label)}" loading="lazy"></a><figcaption>${escape(label)}</figcaption></figure>`
const reading = (id, title, anchor) => {
  const { lead, paragraphs } = draft.chapters[id]
  return `<article id="${anchor}"><h3>${title}</h3><p class="lead">${escape(lead)}</p>${paragraphs.map((p) => `<p>${escape(p)}</p>`).join('')}</article>`
}

const assets = await readdir(root + 'media')
const expected = views.flatMap((view) => [
  `${view}-journey.webm`,
  ...['experience', 'story', 'purpose', 'work'].map((chapter) => `${view}-live-${chapter}.jpg`),
  ...['static', 'reduced'].flatMap((mode) =>
    ['story', 'purpose'].map((chapter) => `${view}-${mode}-${chapter}.jpg`),
  ),
  ...[
    'alongside-bridge',
    'alongside-entry',
    'gallery-fixtures',
    'gallery-viewer',
    'gallery-failure',
  ].map((part) => `${view}-${part}.jpg`),
])
for (const file of expected)
  if (!assets.includes(file)) throw Error('Missing review media: ' + file)
await copyFile('private/planning/' + worksheet, root + worksheet)
await copyFile('docs/phase-reports/' + report, root + report)
for (const file of [
  'privacy.json',
  'phase-05-core.jsonl',
  'phase-06-core.jsonl',
  'lifetime.jsonl',
  'handles.log',
]) {
  const bytes = await readFile('private/phase-06-evidence/' + file)
  const text =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? bytes.subarray(2).toString('utf16le')
      : bytes.toString('utf8').replace(/^\uFEFF/, '')
  await writeFile(root + file, text)
}

const html = `<!doctype html>
<html lang="en-AU"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>Phase 06 · The Digital Mind · Private owner review</title>
<style>
:root{color-scheme:dark;--ink:#f3f5f7;--muted:#b5c3d0;--amber:#e8b76b;--line:#29394e}
*{box-sizing:border-box}body{margin:0;background:#080b12;color:var(--ink);font:1rem/1.65 system-ui,sans-serif}a{color:#a6e6ff}a:focus-visible,summary:focus-visible{outline:2px solid #a6e6ff;outline-offset:4px}
header,main{width:min(100% - 2rem,74rem);margin:auto}header{padding:4rem 0 2rem;border-bottom:1px solid var(--line)}
h1,h2,h3{line-height:1.17}h1{font-size:clamp(2rem,6vw,4.4rem);font-weight:500;max-width:17ch;margin:.25em 0}h2{font-size:clamp(1.45rem,3vw,2.15rem);font-weight:550}
section{margin:3.75rem 0;border-top:1px solid var(--line);padding-top:1rem}p{max-width:66ch}.tag,.lead{color:var(--amber)}.video-grid,.frames,.read-grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr))}
.frames{grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr))}figure{margin:0;min-width:0}img,video{width:100%;display:block;border:1px solid var(--line);background:#101722}img{height:19rem;object-fit:contain}video{max-height:32rem}figcaption{font-size:.86rem;padding:.55rem 0;color:var(--muted)}
nav{display:flex;flex-wrap:wrap;gap:.6rem 1.5rem}pre{white-space:pre-wrap;overflow-wrap:anywhere;padding:1rem;background:#101722;border:1px solid var(--line)}summary{cursor:pointer;color:var(--amber)}.read-grid article{padding:1rem 1.4rem;background:#101722}
</style>
<header><p class="tag">The Digital Mind · Private owner review</p><h1>The Interruption and The Reconnection</h1>
<p>Review the passage from Architect to Creations and the proposed homepage narrative. The owner experience is text-only while image selection is pending.</p>
<nav aria-label="Review sections"><a href="#journey">Recordings</a><a href="#scenes">Screenshots</a><a href="#transcript">Text-only transcript</a><a href="#gallery">Gallery controls</a><a href="#evidence">Approvals and checks</a></nav></header>
<main>
<section id="journey"><h2>Full transition recordings</h2><p>Native scrolling visits all four chapters in both directions. The recordings are silent.</p><div class="video-grid">${views.map((view) => `<figure><video controls playsinline preload="metadata" aria-label="${name(view)} narrative transition" src="media/${view}-journey.webm"></video><figcaption>${name(view)} · Architect, Interruption, Reconnection, Creations and return</figcaption></figure>`).join('')}</div></section>
<section id="scenes"><h2>Live and static chapters</h2>${views
  .map(
    (view) =>
      `<h3>${name(view)}</h3><div class="frames">${Object.entries(headings)
        .map(([id, title]) => screenshot(`${view}-live-${id}`, title + ' · Living Core'))
        .join(
          '',
        )}</div><details><summary>Paused and system reduced motion</summary><div class="frames">${['static', 'reduced'].flatMap((mode) => ['story', 'purpose'].map((id) => screenshot(`${view}-${mode}-${id}`, headings[id] + ' · ' + (mode === 'static' ? 'Paused' : 'System reduced motion')))).join('')}</div></details>`,
  )
  .join('')}</section>
<section id="transcript"><h2>Proposed homepage narrative</h2><p class="tag">Pending owner approval · Text-only alternative</p><div class="read-grid">${reading('interruption', 'The Interruption', 'story')}${reading('reconnection', 'The Reconnection', 'purpose')}</div><h3>Alongside bridge</h3><p>${escape(draft.bridge.note)}</p><p>Explore Alongside · Concept preview</p><div class="frames">${views.flatMap((view) => [screenshot(`${view}-alongside-bridge`, `${name(view)} · Alongside bridge`), screenshot(`${view}-alongside-entry`, `${name(view)} · Existing concept entry`)]).join('')}</div></section>
<section id="gallery"><h2>Optional memory gallery</h2><p>These fixtures use abstract graphics to show portrait and landscape framing, expansion and image failure. No owner photographs are included.</p><div class="frames">${views.flatMap((view) => ['fixtures', 'viewer', 'failure'].map((mode) => screenshot(`${view}-gallery-${mode}`, `${name(view)} · Gallery ${mode}`))).join('')}</div></section>
<section id="evidence"><h2>Approvals and checks</h2><ul><li><a href="${worksheet}">Medical disclosure questionnaire and image approval register</a></li><li><a href="${report}">Technical report, performance comparison and outstanding decisions</a></li><li><a href="privacy.json">Production privacy scan</a></li><li><a href="phase-05-core.jsonl">Phase 05 performance baseline</a> and <a href="phase-06-core.jsonl">Phase 06 measurements</a></li><li><a href="lifetime.jsonl">Context lifecycle and memory sampling</a> and <a href="handles.log">WebGL handle check</a></li></ul>
<details><summary>Read the owner worksheet</summary><pre>${escape(await readFile(root + worksheet, 'utf8'))}</pre></details>
<details><summary>Read the technical report</summary><pre>${escape(await readFile(root + report, 'utf8'))}</pre></details></section>
</main></html>`
await writeFile(root + 'index.html', html)
console.log('Offline gallery includes', expected.length, 'media files.')
