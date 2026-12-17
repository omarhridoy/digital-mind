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
