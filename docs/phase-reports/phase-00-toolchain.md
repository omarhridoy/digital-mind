# Phase 00 addendum — development and creative toolchain

- **Date:** 16 December 2026
- **Goal / scope:** Install and verify the Windows/VS Code development and creative toolchain from
  the supplied setup kit. This addendum does not change application dependencies or begin Phase 01.
- **Branch:** `phase-00-discovery`
- **State:** Ready for owner review (not approved); requested readiness checks completed with
  documented warnings.
- **Owner review decision:** Pending.

## MCP connectivity and Context7

| MCP             | Result            | Live evidence                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Context7        | PASS              | `resolve-library-id` and `query-docs` responded. Retrieved [React Three Fiber `9.8.2` docs](https://github.com/pmndrs/react-three-fiber/tree/v9.8.2/docs), library ID `/pmndrs/react-three-fiber`, including Canvas setup, `useFrame`, and performance guidance. `Canvas` creates the scene/camera and renders; `useFrame` must run below Canvas and should avoid React state updates in the render loop. |
| Playwright      | PASS              | The isolated browser listed a fresh `about:blank` tab, opened both local routes, returned accessible snapshots, and saved all four requested screenshots.                                                                                                                                                                                                                                                 |
| Chrome DevTools | PASS WITH WARNING | Listed its isolated page, navigated both routes, read console/network data, and captured a local performance trace summary. Saving a raw trace file was denied by the MCP's configured workspace-root policy.                                                                                                                                                                                             |
| Blender         | PASS WITH WARNING | `get_addon_status` and read-only `get_scene_info` responded. Blender `5.3.1`; protocol `21` matched. MCP server `2.6.6` is running; `2.6.7` is available. No update was applied.                                                                                                                                                                                                                          |

## Browser route checks

The dev server was started with `npm run dev -- --hostname 127.0.0.1 --port 3000` and stopped after
the browser checks. Both routes returned HTTP 200. Playwright snapshots confirmed the expected
headings and reciprocal links. Screenshots were saved under new filenames, preserving the original
Phase 00 images.

| Route        | Desktop, 1440 × 900                                                  | Mobile, 390 × 844                                                  |
| ------------ | -------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `/`          | [Home desktop](assets/phase-00-toolchain-home-desktop.png)           | [Home mobile](assets/phase-00-toolchain-home-mobile.png)           |
| `/recruiter` | [Recruiter desktop](assets/phase-00-toolchain-recruiter-desktop.png) | [Recruiter mobile](assets/phase-00-toolchain-recruiter-mobile.png) |

Playwright reported one home-page console error: `GET /favicon.ico` returned 404. The recruiter
route had no console errors. Chrome DevTools' recruiter console showed only React DevTools/HMR
informational messages; its 19 listed requests returned 200 or 304. Home's 19 listed resources
returned 200, while the initial navigation separately reported the favicon 404. No route code was
changed to address it.

## Chrome DevTools trace

The trace was captured against the local development home route at 1× CPU and without network
throttling. The returned trace summary reported:

- LCP (lab): 96 ms; TTFB: 35 ms; render delay: 61 ms.
- CLS: 0.00. No CrUX/field data was available; INP was not reported.
- Insights flagged render-blocking requests, document latency (estimated 6.8 kB potential wasted
  bytes), and a character-set declaration check.

These are local development measurements, not production or field performance results. Attempts to
save the raw `.json.gz` trace to both `%LOCALAPPDATA%` and a path under this workspace were rejected
because neither path was within Chrome DevTools MCP's configured write roots. The trace summary is
recorded here; no raw trace artifact is available.

## Blender scene inspection

`get_scene_info` read the currently open, unsaved default `Scene`: one mesh (`Cube`, 2 × 2 × 2 at
the origin), one light, and one camera; Cube was active/selected in Object mode. The scene uses
Eevee, frames 1–250 at 24 fps, 1920 × 1080, unit scale 1.0. No `.blend` file or scene data was
modified. Blender MCP reports its libraries, generators, media generation, and cloud rendering as
off, and telemetry consent as false. The server reports `2.6.7` available; no server or add-on
update was performed.

## ArtCraft inventory

| Installed item    | Version / evidence                                         | Automation and export formats                                                                                                                                                                                                                                                                                         |
| ----------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ArtCraft Launcher | `0.20.9`; registered app and executable metadata agree.    | A signed `craft-ai-mcp.exe` is bundled; `--help` reports `craft-ai-mcp --stdio`. It has no file version metadata and was not started or configured. The unified gateway is opt-in through the suite's AI-MCP/launcher settings.                                                                                       |
| PdfCraft          | `0.23.2`; both app and `pdfcraft-cli` report this version. | CLI supports `tools`, JSON-schema `run`, `mcp` over stdio, and optional authenticated local UI control. PDF documents remain PDF; page rendering supports PNG, JPG, TIF, and PAM output. MCP was not configured.                                                                                                      |
| VectorCraft       | `0.25.3`; app and CLI `--version` agree.                   | CLI and opt-in stdio MCP are available. The installed CLI lists writable formats: `.vectorcraft`, `.svg`, `.svgz`, `.pdf`, `.ai`, `.png`, `.jpg`, `.gif`, `.webp`, `.tif`, `.bmp`, `.vctemplate`, `.txt`, `.dxf`, `.eps`, `.emf`, `.wmf`, `.plt`, `.tga`, `.psd`, `.cmx`, `.pct`, and `.dwg`. MCP was not configured. |
| ArtCraft Studio   | WARNING: NOT DETECTED                                      | No Studio registration or executable was found in the inspected ArtCraft install directories. Studio-specific export formats and automation are therefore unverified.                                                                                                                                                 |

The local executable inventory found PdfCraft and VectorCraft under the ArtCraft application
directory and the Launcher under the per-user programs directory. Official automation documentation:
[PdfCraft](https://github.com/storytold/pdfcraft#built-for-agents-too),
[VectorCraft MCP](https://github.com/storytold/vectorcraft/blob/main/docs/mcp.md), and the
[suite AI-MCP flag](https://github.com/storytold/craft-libs/blob/main/crates/flags/README.md).
No ArtCraft MCP was enabled, no app was launched, and no user document was opened or modified.

## Project checks

| Command                 | Result                                                                                                                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run lint`          | PASS, exit 0.                                                                                                                                                                                    |
| `npm run typecheck`     | PASS, exit 0.                                                                                                                                                                                    |
| `npm test`              | PASS, 1 file / 3 tests.                                                                                                                                                                          |
| `npm run check`         | PASS, exit 0 (lint, typecheck, and unit tests).                                                                                                                                                  |
| `npm run format`        | PASS on the final run. The first run flagged generated `.playwright-mcp` YAML and this report; `.playwright-mcp/` was added to `.prettierignore` and this report was formatted before rerunning. |
| `npm run build`         | PASS, exit 0; `/` and `/recruiter` prerendered as static routes.                                                                                                                                 |
| `CI=1 npm run test:e2e` | PASS, 4 Playwright tests. CI mode prevented the suite from overwriting the existing foundation screenshots. Only `NO_COLOR`/`FORCE_COLOR` environment warnings appeared.                         |

## Installation and configuration record

- Existing Node.js `24.22.3`, npm `11.19.1`, Git `2.41.0.windows.3`, VS Code `1.150.0`, and
  Codex CLI `0.178.0-alpha.5` were preserved. Node satisfies the current engine requirements for
  the three npm-backed MCP packages.
- Existing Chrome `122.0.6261.112` was preserved; Playwright and Chrome DevTools both successfully
  navigated and inspected the local routes with it.
- Existing VS Code extensions: Codex `26.1212.41730` and ESLint `3.0.34`. Installed Prettier
  `12.4.0`, Error Lens `3.30.0`, GitLens `19.8.0`, Playwright `1.1.19`, and Pretty TypeScript
  Errors `0.8.7`. Workspace recommendations are in `.vscode/extensions.json`.
- Blender `5.3.1` was installed through WinGet after owner-approved elevation. Existing uv `0.13.9`
  was not upgraded. As `uvx` was absent, the `mcp-for-blender==2.6.6` add-on was installed with the
  equivalent `uv tool run` command and the Blender server was configured with the supplied safe
  TOML merge helper. Timestamped user-config backups were created. Blender status reported the
  installed add-on as protocol-compatible (`up_to_date: true`); server `2.6.7` is available, but no
  update was applied.
- User-level Codex configuration contains pinned top-level packages: Context7
  `@upstash/context7-mcp@4.9.11`, Playwright `@playwright/mcp@0.0.87`, Chrome DevTools
  `chrome-devtools-mcp@1.16.0`, and Blender `mcp-for-blender==2.6.6`. Their live connections are
  verified above. No project-scoped `.codex/config.toml` was added.
- Existing Chrome `122.0.6261.112` and ArtCraft Launcher were not upgraded. The VS Code CLI printed
  Node.js `DEP0169` deprecation warnings during extension installation; all extensions reported
  successful installation. `tailwindcss` is absent from the project, so Tailwind IntelliSense was
  not installed.
- No application dependencies, app source, lockfiles, or architectural decisions changed. The
  only additional ignore edit was `.playwright-mcp/` in `.prettierignore` for local MCP snapshots.

## Limits and next action

- The missing `/favicon.ico` is the only observed browser error. The raw DevTools trace file could
  not be saved due to MCP write-root restrictions; its measured summary is recorded above.
- These are local smoke checks on isolated Chromium emulation, not a full accessibility audit,
  physical-device check, production performance test, or field Core Web Vitals measurement.
- **Next action:** Omar reviews this evidence. Phase 01 remains gated on explicit owner approval of
  Phase 00. No commit, push, or deployment was made.
