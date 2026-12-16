---
name: nacional-astro-change
description: Implement a bounded, approved change in the Nacional FC Astro website while following its architecture and repository conventions.
---

# Nacional Astro Change

Use this workflow for implementation tasks in this repository.

- Read `AGENTS.md`, inspect `git status`, and read the docs relevant to the requested area. Use `docs/ARCHITECTURE.md` for boundaries, `docs/DESIGN-SYSTEM.md` for UI, and `docs/DATA-MODEL.md` for content or data changes.
- Confirm the requested behavior and keep the diff within that scope. Preserve unrelated changes.
- Follow the existing Astro and CSS approach. Do not add a UI framework, Tailwind, or dependencies without Tech Lead approval.
- Use English in code and Brazilian Portuguese for public site copy. Use only approved club facts and media.
- For football records, follow `docs/templates/football/README.md`; source JSON is canonical and generated output must not be edited manually.
- Football badges must read the per-season team's crest paths and preserve neutral fallbacks for empty variants. The deluxe crest in the global header is a distinct asset and must not be replaced by a match-list crest.
- For visual changes, use `$nacional-design-review`; report a blocked screenshot review if the available environment cannot produce the requested viewport captures.
- Run only relevant checks available in the repository and report exact commands and observed results. Do not commit, push, merge, or publish.

Finish with a concise summary, changed files, checks run, limitations, and decisions that need the Tech Lead.
