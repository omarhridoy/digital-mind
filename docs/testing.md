# Testing the Digital Mind

Run from the repository root on Windows. Closing any previous production process on port 4173 ensures the browser suite exercises the current build.

```powershell
npm run check
npm run format
npm run build
npm run test:e2e
git diff --check
```

The production suite covers native scroll, reversible seven-state progress, one scene canvas, touch, chapter anchors and history, no JavaScript, static and reduced motion, context loss, Work and Recruiter paths, résumé 404, and story withholding. Desktop and mobile test projects use Chromium on the same computer. The phone project is emulated.

## Phase 06 private runtime

Start `node scripts/review-story.mjs` and `node scripts/review-story.mjs --fixture` in separate terminals. They listen only on `127.0.0.1:4186` and `127.0.0.1:4187`. Keep the ignored owner source local. The fixture server receives only synthetic data. In a third terminal run:

```powershell
node scripts/render-stills.mjs --phase-06
node scripts/capture-story.mjs
```

The first command regenerates the two procedural fallback poses in `public/images/`. The second writes private desktop and emulated-mobile screenshots and recordings, drives the Alongside entry, tests image loading failure and native dialog focus, and checks script-free reading at eight widths. Pass `--stills` to omit video recording. To avoid GPU contention, run profilers separately from media capture and Lighthouse.

## Production privacy and measurement

Run `node scripts/scan-story-build.mjs` after the production build. The scanner reads the ignored owner input locally and emits counts and numeric marker IDs, never draft text. It inspects server output, client assets, source maps, top-level manifests and the public asset inventory. A failure requires review of the matched artifact. The e2e suite separately verifies withheld routes and robots metadata. The scanner complements the independent production and preview data paths. It cannot validate consent, visual redaction or arbitrary future integrations.

To reproduce the build isolation check, set both review variables in a local terminal before the
build. The production process ignores them. Omit the career variable when its private input is absent.

```powershell
$env:DIGITAL_MIND_STORY_REVIEW_FILE = (Resolve-Path private/planning/story-review.json).Path
$env:DIGITAL_MIND_REVIEW_FILE = (Resolve-Path private/planning/career-review.json).Path
npm run build
node scripts/scan-story-build.mjs | Tee-Object private/phase-06-evidence/privacy.json
```

With `npm run start -- --port 4173` in a separate terminal, use the existing production probes:

```powershell
node scripts/profile-core.mjs
node scripts/audit-lifetime.mjs
node scripts/audit-handles.mjs
```

Profile the Phase 05 checkpoint and Phase 06 using the same hardware, browser channel, viewports and scripted 24-second native scroll. FPS and frame timing reflect a lab workload. Complete the Chrome Lighthouse mobile Accessibility and Best Practices audit for production and the private narrative separately. Retain the `noindex, nofollow` release hold.

## Offline package

Collect `privacy.json`, `phase-05-core.jsonl`, `phase-06-core.jsonl`, `lifetime.jsonl` and `handles.log` under `private/phase-06-evidence/` from the commands above. The performance and lifecycle probes print their readings to stdout. Save the Phase 05 and Phase 06 runs under their respective filenames. Run `node scripts/package-story-review.mjs`. Then run:

```powershell
Compress-Archive -Path 'private/phase-06-review/*' -DestinationPath 'private/phase-06-review.zip' -Force
```

Extract the archive and open `index.html`. Verify both local videos and representative image links. Keep the ZIP private. Automated checks do not provide physical-device, human assistive-technology or timed recruiter usability sign-off.

## Phase 07 case studies

Start `node scripts/review-projects.mjs` on the owner's computer. The process requires the ignored
project input and listens at `127.0.0.1:4188`. In a second terminal run:

```powershell
$env:DIGITAL_MIND_E2E_PREVIEW = '1'
npm run test:e2e -- tests/e2e/projects.spec.ts
Remove-Item Env:DIGITAL_MIND_E2E_PREVIEW
node scripts/capture-projects.mjs
```

The browser suite checks case links, history, invalid identifiers, no-script diagrams, native
keyboard/touch disclosures, missing optional material, Recruiter, reversible Creations and imagery
failure under the static fallback. The capture command writes 17 stills, two interaction recordings
and 32 script-free layout checks at eight widths. Pass `--stills` to refresh the screenshots without
re-recording the interactions. The path for authentic screenshots is still awaiting a cleared file.

Use a fresh loopback port for the production suite if an earlier preview is running. Include the
project review variable in the production isolation build with the story and career variables above.

```powershell
$env:DIGITAL_MIND_PROJECT_REVIEW_FILE = (Resolve-Path private/planning/project-review.json).Path
npm run build
node scripts/scan-story-build.mjs --projects
$env:DIGITAL_MIND_E2E_PORT = '4180'
npm run test:e2e
```

Run `node scripts/profile-core.mjs` with a current production process on that port and the same
browser, hardware and settings as the Phase 06 pass. Run mobile Lighthouse on the loopback Work,
case study, Recruiter and Creations routes. Separate profiling and auditing from capture.

Collect the logs and measurements into `private/phase-07-evidence/` as named in
`scripts/package-project-review.mjs`. Then run:

```powershell
node scripts/package-project-review.mjs
node scripts/verify-project-gallery.mjs
Compress-Archive -Path 'private/phase-07-review/*' -DestinationPath 'private/phase-07-review.zip' -Force
Expand-Archive -LiteralPath 'private/phase-07-review.zip' -DestinationPath 'private/phase-07-zip-check' -Force
node scripts/verify-project-gallery.mjs private/phase-07-zip-check/index.html
```

The offline verifier decodes stills, plays and seeks the two recordings, resolves local files and
checks gallery reflow. Browser emulations and automated audits leave physical devices, assistive
technology and timed human recruiter usability as open checks.

## Phase 08 graph review

Run `node scripts/review-projects.mjs --mind` for the loopback preview on port 4189. The existing
career and project inputs and the graph curation manifest must be present under `private/planning`.

```powershell
npm run check
npm run format
npm run build
node scripts/scan-story-build.mjs --mind
npm run test:e2e
$env:DIGITAL_MIND_E2E_MIND = '1'
npm run test:e2e -- tests/e2e/mind.spec.ts tests/e2e/projects.spec.ts
Remove-Item Env:DIGITAL_MIND_E2E_MIND
node scripts/capture-mind.mjs
```

To reproduce the privacy exercise, set all four review file variables before the production build.
Use `DIGITAL_MIND_GRAPH_REVIEW_FILE`, `DIGITAL_MIND_PROJECT_REVIEW_FILE`,
`DIGITAL_MIND_STORY_REVIEW_FILE` and `DIGITAL_MIND_REVIEW_FILE`. The production build should exclude
all review records even with those variables set. Scan the built artifacts and check guessed
node URLs against the running production server.

For controlled rendering tests, keep the production and review servers idle with other browsers
closed. Run `node scripts/profile-mind.mjs` and the existing `node scripts/profile-core.mjs`
against the production server port in `DIGITAL_MIND_E2E_PORT`. The Mind profile additionally uses
the rich local review data on port 4189 and reports actual draws during a bounded orbit, idle draws,
geometry uploads, filter updates, projected-point picking, encoded and decoded script bodies, and
WebGL context release during route transitions.

The gallery expects three same-directory documents alongside `index.html`. Copy the final technical
report and owner questionnaire to `technical-report.md` and `owner-review.md`, and include the
verification summary as `review-evidence.json`. Verify the source and extracted galleries offline.

```powershell
node scripts/verify-project-gallery.mjs private/phase-08-review/index.html
Compress-Archive -Path 'private/phase-08-review/*' -DestinationPath 'private/phase-08-review.zip' -Force
Expand-Archive -LiteralPath 'private/phase-08-review.zip' -DestinationPath 'private/phase-08-zip-check' -Force
node scripts/verify-project-gallery.mjs private/phase-08-zip-check/index.html
```

## Phase 09 release candidate

Use a fresh production server on port 4199 and the rich review server on port 4189.
Configure all four existing review input variables before the production build, even though
production ignores the data. This exercises the isolation boundary.

```powershell
$env:DIGITAL_MIND_REVIEW_FILE = (Resolve-Path private/planning/career-review.json).Path
$env:DIGITAL_MIND_STORY_REVIEW_FILE = (Resolve-Path private/planning/story-review.json).Path
$env:DIGITAL_MIND_PROJECT_REVIEW_FILE = (Resolve-Path private/planning/project-review.json).Path
$env:DIGITAL_MIND_GRAPH_REVIEW_FILE = (Resolve-Path private/planning/mind-review.json).Path
npm run check
npm run format
npm run build
npm run start -- --port 4199
```

Run the private server in a second terminal with `node scripts/review-projects.mjs --mind`.
In the verification terminal, set the same review variables if overriding the default file paths.

```powershell
$env:DIGITAL_MIND_E2E_PORT = '4199'
npm run test:e2e
node scripts/scan-story-build.mjs --mind --origin=http://127.0.0.1:4199
node scripts/profile-core.mjs
node scripts/profile-mind.mjs
node scripts/audit-lifetime.mjs
node scripts/audit-handles.mjs
$env:DIGITAL_MIND_E2E_MIND = '1'
npm run test:e2e -- tests/e2e/mind.spec.ts tests/e2e/projects.spec.ts
Remove-Item Env:DIGITAL_MIND_E2E_MIND
npm audit
git diff --check
```

The served scan checks both response type and status before matching private markers. It checks
rendered documents, Flight payloads, guessed project and graph paths, private manifests, gallery
paths and the unavailable résumé. The artifact check includes route-cache bodies and assets.

The Windows Chromium suite exercises the production and private runtime contracts. Additional
automation uses installed Edge, Playwright Firefox and Playwright WebKit. The browser tooling,
raw Lighthouse reports and screenshot/video capture commands live under ignored `private/`.
To reproduce the additional checks with the existing local inputs, run:

```powershell
npx playwright install chromium firefox webkit
npm install --prefix private/phase-09-tools --no-audit --no-fund lighthouse@13.6.0 axe-core@4.14.1 chrome-launcher
$env:CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
node private/phase-09-tools/node_modules/lighthouse/cli/index.js http://127.0.0.1:4199/ --quiet '--chrome-flags=--headless=new --no-first-run' --output=json --output-path=private/phase-09-evidence/rc-home-1.json
node private/phase-09-audit.mjs chromium
node private/phase-09-audit.mjs chromium --production
node private/phase-09-audit.mjs edge
node private/phase-09-audit.mjs firefox
node private/phase-09-audit.mjs webkit
node private/phase-09-interactions.mjs
node private/phase-09-walkthrough.mjs
```

Keep browser tests and profilers sequential when collecting comparable timings. Chrome emulation,
Playwright WebKit and Lighthouse do not replace a real phone, Safari or human assistive-technology
review. The private owner checklist gives concrete steps for those checks.

```powershell
node private/phase-09-gallery.mjs
node scripts/verify-project-gallery.mjs private/phase-09-review/index.html
Compress-Archive -Path 'private/phase-09-review/*' -DestinationPath 'private/phase-09-review.zip' -Force
Expand-Archive -LiteralPath 'private/phase-09-review.zip' -DestinationPath 'private/phase-09-zip-check' -Force
node scripts/verify-project-gallery.mjs private/phase-09-zip-check/index.html
```
