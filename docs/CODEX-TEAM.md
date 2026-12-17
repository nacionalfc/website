# Codex Team Guide

The human developer is the Tech Lead and product owner. Codex roles are specialists that investigate, draft, implement, or review bounded assignments. They do not own scope, factual approval, architecture, acceptance, merging, or publishing.

## Agents

Project-scoped Codex agent definitions live under `.codex/agents/`:

- `web-developer` — implements approved Astro and TypeScript changes.
- `web-designer` — prepares visual direction and design reviews against supplied identity assets.
- `news-editor` — drafts and edits current editorial content from supplied facts and sources.
- `history-research-editor` — catalogues historical sources and prepares evidence-linked research drafts. Use [HISTORY-RESEARCH.md](HISTORY-RESEARCH.md).
- `football-data-steward` — prepares canonical football data changes and factual verification reports.
- `reviewer` — performs read-only reviews and reports findings.

Ask for one bounded role at a time where practical. The history researcher does not publish to the website or establish a final archive schema without Tech Lead approval.

## Skills

Repo-local skills are in `.agents/skills/` and are available as reusable workflows:

- `$nacional-astro-change`
- `$nacional-design-review`
- `$nacional-news-draft`
- `$nacional-history-research`
- `$nacional-football-data-update`
- `$nacional-release-review`
- `$nacional-project-operations`

Descriptions route skills to relevant tasks. Explicitly invoke a skill when a particular workflow matters. Skills do not grant permissions or override `AGENTS.md`.

Ask Codex to use a named agent for a specialist assignment; for example, “Have `history-research-editor` catalogue these sources and return the evidence-linked notes.” In Codex CLI, use `/subagents` to inspect active agent threads. Delegation can use more model usage, so reserve parallel agents for independent tasks that benefit from it.

## News and season retrospectives

Use the [Nacional News Draft workflow](../.agents/skills/nacional-news-draft/SKILL.md) for source selection, match statistics, editorial tone and local previews. Write public copy in Brazilian Portuguese and keep verification notes separate. For a review request, propose changes before editing unless the user has already authorised revisions. Publication requires separate authorisation.

## Common task prompts

- **Implement:** “Use `$nacional-astro-change` to implement [approved behavior]. Keep it within [page/component], then report the diff and checks.”
- **Design:** “Use `$nacional-design-review` to review [page/screenshot] at mobile and desktop widths. Return findings and a proposed direction for Tech Lead approval.”
- **Current editorial:** “Use `$nacional-news-draft` to prepare a Brazilian Portuguese draft from these supplied sources. Flag every unsupported or unresolved claim.”
- **History:** “Use `$nacional-history-research` to catalogue these materials and produce an evidence-linked research note. Keep transcriptions, interpretations, and publication-ready copy distinct.”
- **Football data:** “Use `$nacional-football-data-update` to prepare this source-backed data correction, validate it, and compare the generated output with the cited source.”
- **Review:** “Use `$nacional-release-review` to review this diff and report only actionable findings. Do not edit files.”
- **Operations:** “Use `$nacional-project-operations` to explain how to [task] using the current repository commands and documented hosting setup.”

Codex skills are the repo's reusable task workflows. The npm scripts in `package.json` are the executable project commands; see [OPERATIONS.md](OPERATIONS.md). No direct Cloudflare deploy command is defined until the hosting configuration is reconciled.
