# Football pages, tables, and widgets

## Purpose and current state

The canonical football data model, validator, domain loader, and versioned static JSON endpoints are in place. The website presentation remains future work. The draft editorial pages `jogos-e-resultados`, `competicoes`, and `estatisticas` are placeholders; replace or extend them with data-driven presentation before publishing football content. Do not treat placeholder copy as verified facts.

Read this guide with `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/DATA-MODEL.md`, and `docs/DESIGN-SYSTEM.md` before implementing a feature.

## Handoff for the next implementation session

Implement the first public football pages and widgets using the canonical data and functions described below. This scope is approved in `AGENTS.md`; do not wait for another architecture approval. Start by inspecting the Git state, current routes, page content, shared layout, and styles. Preserve any pending user changes. Keep Astro SSG and the existing CSS approach; do not add a UI framework or data dependency.

1. Replace the placeholder for `jogos-e-resultados` with a responsive fixtures/results view using `getSeasons`, `getCompetitions`, and `getCompetitionMatches`. Include scheduled and played matches, make the selected season/competition understandable, group or label rounds, show unknown kickoff times as “Horário a definir”, and show scores only for played matches. Use Manaus local time. Avoid fetching an individual JSON file for each row.
2. Replace the `competicoes` placeholder with calculated standings from `getCompetitionStandings`. Preserve seeded zero-stat teams. Label upcoming/partial tables as provisional and complete tables according to coverage; do not claim a table is final without complete coverage.
3. Add reusable match and standings widgets from the same functions, with no duplicated data. Follow the design-system sidebar reservation and existing responsive patterns. Keep widgets concise and link to the relevant full page.
4. Ensure the editorial `[slug].astro` route and any fixed route do not generate conflicting pages for the football slugs. Keep keyboard access, semantic table markup, focus states, and mobile layouts in scope.
5. Run `npm run validate:football`, `npx astro check`, and `npm run build`. Inspect the rendered pages at desktop and mobile widths and inspect generated API responses under `dist/api/v1/football/`.

Current data baseline (checked 2026-12-14): Amazonense 2027 has 28 confirmed first-phase fixtures in rounds 1–7, including all seven Nacional match files. It remains `upcoming`, with 0 played results and the seeded zero table; the 37-match expected edition total includes later phases, whose fixtures are intentionally not included. Round 7 has a confirmed date and venue but no kickoff times in the official schedule. Do not fill those times by inference. The Série C 2027 entry has no match data. The specific 2027 data source and in-season update workflow are documented below and in `docs/DATA-MODEL.md`.

## Data access

For pages and widgets rendered by Astro, import the build-time functions from `src/lib/football.ts`:

- `getSeasons()` for season choices and status.
- `getTeams(seasonId)` and `getCompetitions(seasonId)` for season metadata.
- `getCompetitionMatches(seasonId, competitionId)` for one sorted list combining compact opponent results with Nacional's individual records.
- `getCompetitionStandings(seasonId, competition)` for calculated group tables.
- `getResultCoverage(seasonId, competition)` for `status`, `expectedMatchCount`, `matchCount`, and played-only `resultCount`.
- `getIndividualMatches(seasonId)` or `getMatchById(seasonId, matchId)` when full Nacional match details are needed.

Use the static JSON API for external consumers or a feature that truly needs browser-side data. Do not fetch one JSON file per match row. The build-generated endpoints are:

```text
/api/v1/football/seasons.json
/api/v1/football/seasons/{seasonId}/teams.json
/api/v1/football/seasons/{seasonId}/competitions.json
/api/v1/football/seasons/{seasonId}/competitions/{competitionSlug}/results.json
/api/v1/football/seasons/{seasonId}/competitions/{competitionSlug}/standings.json
/api/v1/football/seasons/{seasonId}/matches/{matchId}.json
```

The results response has `seasonId`, `competitionId`, `status`, `expectedMatchCount`, `matchCount`, played-only `resultCount`, and `results`. Rows include scheduled fixtures and played matches. Each result row contains the compact match summary. Nacional rows also contain `matchId` and `detailsUrl`; the detail endpoint returns the full source record. The standings response has the same coverage metadata and `groups`, each with `stageId`, `groupId`, and table rows. See the generated files under `dist/api/v1/football/` after a build for concrete examples.

## Feature scope for the next implementation

- Build the fixtures and results experience from the existing Jogos e Resultados placeholder, using one combined match list and the canonical season/competition metadata.
- Present calculated standings from competition data and clearly distinguish upcoming/partial provisional coverage from complete results. Never imply an upcoming or partial table is final.
- Build reusable, concise widgets from the same functions and records. Follow the existing design-system reservation for future widgets; confirm their final page placement and content with the Tech Lead during feature work.
- A match row may link to Nacional's detail JSON. A public match report page is not part of this phase unless separately approved; opponent detail pages are not available in the source model.

Keep domain calculations in `src/lib/football.ts` or a dedicated domain module, not inside Astro markup. Keep client-side JavaScript minimal; static build-time rendering is the default.

## Data and calculation limits to account for

- The validator checks structure, IDs, references, duplicate games, filenames, and declared counts. It cannot verify facts against the referenced source.
- `resultCount` counts only played matches; `matchCount` includes scheduled fixtures. A complete edition requires the expected number of played results, but this count does not prove every result is correct.
- Standings start with configured group participants at zero, then calculate from played group-stage matches. The UI must respect `upcoming`, `partial`, and `complete` coverage and avoid presenting incomplete standings as final.
- Confirm table output against the competition's official rules and published table, including participants with no played matches and any tie-break rule that needs data not stored in the current model, such as cards or a lottery.
- Do not invent missing dates, kickoff times, venues, scores, standings, match reports, or club facts. Keep unknown data unknown.

Current data note (checked 2026-12-14): `regulationsReference` is optional. The Amazonense 2027 record expects 37 matches for the full edition and is `upcoming`; its zero table is seeded from the first-phase Group A definition. All 28 first-phase fixtures across seven rounds are entered, including individual records for Nacional's seven matches; kickoff times for round 7 are not yet published. Later-phase match records are not included. The Série C 2027 record remains `upcoming` with its existing expected count.

## Updating results during the season

- Before any result is entered, keep the competition at `resultsCoverage: "upcoming"`; scheduled fixtures are allowed in individual Nacional files and the compact competition file. The configured Amazonense Group A still produces a table with all participants and zero statistics.
- After a match is played, update only canonical source data. For a Nacional match, create or update its individual match record, keep its stable ID, set `status` to `played`, add the verified score/date/stage/source, and name the file with the local date and home/away slugs. For a match without Nacional, change its scheduled compact row to `played` and add the verified score; if no fixture row existed, add a new compact row.
- After the first result, change coverage to `partial`. Keep `expectedMatchCount` at 37 for the entire Amazonense edition; it includes later phases even though their match records are intentionally not included yet.
- When final-phase fixtures and results are confirmed, add those records in a later update. Set coverage to `complete` only when all 37 matches have been played and the combined records have been source-checked.
- For every update, run `npm run validate:football` and `npm run build`, inspect the generated results and standings JSON, and compare the entries with FAF sources. Correct an existing record in place rather than adding a duplicate.

## Verification before acceptance

For any data update or page that uses football data:

1. Run `npm run validate:football` and `npm run build`.
2. Compare dates, teams, scores, penalties, and stages against the official references stored with the source records. Independently compare calculated group totals and positions with the official competition table.
3. Inspect the built results/standings JSON under `dist/api/v1/football/`; confirm counts, coverage status, and Nacional detail URLs.
4. Review the rendered pages at mobile and desktop widths. Check semantic table headers, keyboard access for controls, visible focus, readable status/coverage labels, and no fabricated content.

These commands and source comparisons answer different questions: automated validation catches malformed or inconsistent data; official-source review establishes factual accuracy.
