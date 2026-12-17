import { copyFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const out = 'private/phase-07-review'
const proof = 'private/phase-07-evidence'
const views = ['desktop', 'mobile']
const projects = ['Alongside', 'Rupo', 'Territory']
const stills = [
  ['Creations', 'creations'],
  ['Work index', 'work'],
  ...projects.map((title) => [title, title.toLowerCase()]),
  ['Recruiter projects', 'recruiter'],
  ['Creations with reduced motion', 'reduced'],
]
const planning = [
  ['Owner questionnaire', 'phase-07-owner-review.md'],
  ['Technical evidence matrix', 'phase-07-technical-evidence.md'],
  ['Asset register', 'phase-07-asset-register.md'],
]
const report = 'phase-07-creations-and-case-studies.md'
const outputs = [
  ['Phase 06 baseline readings', 'phase-06-fresh.jsonl'],
  ['Phase 07 first performance pass', 'phase-07-first-core.jsonl'],
  ['Phase 07 production readings', 'phase-07-core.jsonl'],
  ['Production scan', 'privacy.json'],
  ['Responsive checks', 'responsive.json'],
  ['Production browser tests', 'production-e2e.log'],
  ['Private review browser tests', 'review-e2e.log'],
  ['Accessibility audit summary', 'accessibility.md'],
]

for (const [, name] of planning) await copyFile(join('private/planning', name), join(out, name))
for (const [, name] of outputs) await copyFile(join(proof, name), join(out, name))
await copyFile(join('docs/phase-reports', report), join(out, report))

function picture(title, file) {
  return `<figure><a href="media/${file}.jpg"><img src="media/${file}.jpg" alt="${title}" loading="lazy"></a><figcaption>${title}</figcaption></figure>`
}
function linkList(entries) {
  return `<ul>${entries.map(([title, file]) => `<li><a href="${file}">${title}</a></li>`).join('')}</ul>`
}

await writeFile(
  join(out, 'index.html'),
  `<!doctype html>
<html lang="en-AU">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Creations and engineering case studies · Private review</title>
<style>
:root{color-scheme:dark;background:#080b12;color:#f3f5f7;font:1rem/1.55 system-ui,sans-serif}
*{box-sizing:border-box}body{margin:auto;width:min(100% - 2rem,78rem)}
header{padding:clamp(2rem,7vw,5rem) 0 1.7rem} h1,h2,h3{line-height:1.1}
h1{font-size:clamp(2.15rem,7vw,5.75rem);max-width:16ch;margin:.5rem 0 1rem;letter-spacing:-.04em}
h2{font-size:clamp(1.55rem,4vw,2.8rem)} p,figcaption{color:#bdc9da} a{color:#95dfff}
nav{display:flex;flex-wrap:wrap;gap:.8rem 1.3rem}
:focus-visible{outline:2px solid #a6e6ff;outline-offset:4px}
section{border-top:1px solid #263343;padding:1.5rem 0}
.pair,.triplet{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}
.triplet{grid-template-columns:repeat(3,minmax(0,1fr))}
figure{margin:0;background:#101722;border:1px solid #263343;border-radius:.6rem;overflow:hidden}
figure a{display:block}img,video{width:100%;display:block;object-fit:contain;background:#0b101b}
img{height:auto;max-height:clamp(14rem,39vw,34rem);object-fit:cover;object-position:top}
.triplet img{height:clamp(10rem,20vw,19rem);object-fit:contain;object-position:center} video{max-height:36rem}
figcaption{padding:.7rem 1rem;font-size:.91rem}
li + li{margin-top:.3rem} footer{margin:2rem 0;color:#bdc9da}
@media(max-width:640px){.pair,.triplet{grid-template-columns:minmax(0,1fr)}}
</style>
<header>
  <p>The Digital Mind · Phase 07 · Private owner review</p>
  <h1>Creations and engineering case studies</h1>
  <p>Compare the three cases on desktop and emulated mobile. Select a screenshot to open it at full size.</p>
  <nav aria-label="Review sections"><a href="#screens">Screens and fallback</a><a href="#diagrams">Architecture</a><a href="#interaction">Recordings</a><a href="#evidence">Evidence and decisions</a></nav>
</header>
<main>
  <section id="screens"><h2>Screens and fallback</h2>
    ${stills.map(([title, key]) => `<h3>${title}</h3><div class="pair">${views.map((view) => picture(title + ' · ' + view, view + '-' + key)).join('')}</div>`).join('')}
  </section>
  <section id="diagrams"><h2>Architecture</h2>
    <div class="triplet">${projects.map((title) => picture(title + ' engineering architecture', 'architecture-' + title.toLowerCase())).join('')}</div>
  </section>
  <section id="interaction"><h2>Recordings</h2>
    <p>Scroll from Reconnection into Creations, reverse, enter Alongside and open the privacy notes. The live site exposes the same actions as native links and disclosures.</p>
    <div class="pair">${views.map((view) => `<figure><video src="media/${view}-interaction.webm" controls playsinline preload="metadata" aria-label="${view} case study recording"></video><figcaption>${view} interaction</figcaption></figure>`).join('')}</div>
  </section>
  <section id="evidence"><h2>Evidence and decisions</h2>
    ${linkList([['Phase 07 report', report], ...planning, ...outputs])}
  </section>
</main>
<footer>Keep this review package on the owner’s computer. Publication decisions are pending.</footer>
</html>`,
)
