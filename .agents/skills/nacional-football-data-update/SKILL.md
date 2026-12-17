---
name: nacional-football-data-update
description: Prepare or verify canonical season-scoped football data updates for the Nacional FC website.
---

# Nacional Football Data Update

Use for source-data changes under `src/data/football/`. Read `AGENTS.md`, `docs/DATA-MODEL.md`, and `docs/templates/football/README.md`.

- Identify the season, competition, records, and official sources affected before editing.
- Preserve stable IDs and canonical file conventions. Do not edit generated files under `dist/` or hand-edit generated API output.
- Never guess dates, scores, participants, stages, penalties, lineups, or competition rules. Record unknowns and retain source provenance.
- Store crest SVG sources under `public/images/teams/<lowercase-uf>/`. Use `scripts/generate-team-crests.sh` to create 64px, 128px, and 256px WebP variants beside each source. Preserve the source SVGs and use stable paths across seasons for the same team.
- Before accepting team crest paths, confirm every non-empty `crest.small`, `crest.medium`, and `crest.large` path resolves to a file under `public/`. Leave unavailable variants as empty strings so the UI can show its neutral fallback.
- Compare changed records with cited sources, then run `npm run validate:football` for structural checks.
- Check group membership, games per team and group completeness separately from season status and competition coverage. For knockout ties, check each leg, aggregate goals by team, exclude shootout goals and verify progression against official sources. After competition changes, follow the route checks in `docs/FOOTBALL-FEATURES.md`.
- When the task asks for generated-output verification, run `npm run build`, inspect relevant output under `dist/api/v1/football/`, and compare results and standings with official sources. A validator pass or expected count alone is not factual verification.

Report changed records, source references, checks and results, unresolved facts, and any source-versus-output discrepancy. Do not commit or publish.
