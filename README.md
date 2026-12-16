# The Digital Mind — Codex starter package

A personal portfolio by Omar Salauddin. This is documentation, **not yet an application**. The plan is to build an accessible HTML portfolio progressively enhanced with a procedural 3D neural core, cinematic chapter transitions and explorable semantic graph.

## Start locally (Windows, VS Code)

1. Extract this archive into a dedicated new folder called `digital-mind`; keep the five Markdown files and hidden `.gitignore` at the folder root. Do not extract into another app repository.
2. In VS Code, open **File > Open Folder** and choose that folder.
3. Install/enable the official [Codex extension](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) from OpenAI, then sign in with your ChatGPT account. Use its sidebar to start a local chat with the folder open. [Official IDE setup](https://developers.openai.com/codex/ide/).
4. In the integrated PowerShell terminal, check:

   ```powershell
   node --version
   npm --version
   git --version
   git status
   ```

   If this is a new folder and Git reports that it is not a repo:

   ```powershell
   git init
   git add AGENTS.md PROJECT.md DESIGN.md PROGRESS.md README.md .gitignore
   git commit -m "docs: establish Digital Mind project specification"
   ```

   If Git requires your name/email, configure your preferred Git identity. If any command is missing, install the appropriate tooling before scaffolding. Keep any GitHub remote private, as the spec contains private planning context. Local development does not require a remote.

5. In the Codex sidebar, paste:

   ```text
   Read AGENTS.md, PROJECT.md, DESIGN.md, PROGRESS.md and README.md.
   Inspect this folder and local tooling. Confirm this is the dedicated Digital
   Mind portfolio, then implement Phase 00 only from PROJECT.md §12.

   Begin with a short plan and identify blocking decisions. Verify compatible
   current framework versions before scaffolding. Preserve these planning
   documents; don't start Phase 01 or build 3D visuals yet. Work only in this
   repository. Run the phase's real checks and local smoke test, document exact
   results and any limitations, and update PROGRESS.md and a phase report.
   Stop for my review. Do not commit, push, merge, deploy or enable any paid
   services without my express instruction.
   ```

6. Review the diff, phase report and local page. Have Codex fix any unmet acceptance criteria before approving Phase 00. Next, start a new local Codex chat for Phase 01 with PROJECT.md and PROGRESS.md as the durable context.

The repo remains a documentation-only baseline until you start Phase 00. Do not execute create-next-app manually if you want Codex to manage the scaffold; it must account for the nonempty directory and preserve these files. Avoid force/overwrite/delete flags.

## Files

- `PROJECT.md`: comprehensive master specification and phased roadmap (Codex edition).
- `AGENTS.md`: persistent Codex repository guidance.
- `DESIGN.md`: visual direction, constraints and required review references.
- `PROGRESS.md`: build ledger and phase report template.
- `.gitignore`: starter exclusions; extend as foundation requirements evolve.

Keep the private source inputs (résumé, project plans, raw photos/medical data) elsewhere; only derived and approved public content is added to app code and public media. Review the specification itself before making the repository public.
