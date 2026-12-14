# Football pages, tables, and widgets

## Purpose and current state

The canonical football data model, validator, domain loader, and versioned static JSON endpoints are in place. The website presentation remains future work. The draft editorial pages `jogos-e-resultados`, `competicoes`, and `estatisticas` are placeholders; replace or extend them with data-driven presentation before publishing football content. Do not treat placeholder copy as verified facts.

Read this guide with `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/DATA-MODEL.md`, and `docs/DESIGN-SYSTEM.md` before implementing a feature.

## Data access

For pages and widgets rendered by Astro, import the build-time functions from `src/lib/football.ts`:

- `getSeasons()` for season choices and status.
- `getTeams(seasonId)` and `getCompetitions(seasonId)` for season metadata.
- `getCompetitionMatches(seasonId, competitionId)` for one sorted list combining compact opponent results with Nacional's individual records.
- `getCompetitionStandings(seasonId, competition)` for calculated group tables.
- `getResultCoverage(seasonId, competition)` for `status`, `expectedMatchCount`, and `resultCount`.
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

The results response has `seasonId`, `competitionId`, `status`, `expectedMatchCount`, `resultCount`, and `results`. Each result row contains the compact match summary. Nacional rows also contain `matchId` and `detailsUrl`; the detail endpoint returns the full source record. The standings response has the same coverage metadata and `groups`, each with `stageId`, `groupId`, and table rows. See the generated files under `dist/api/v1/football/` after a build for concrete examples.

## Feature scope for the next implementation

- Build the fixtures and results experience from the existing Jogos e Resultados placeholder, using one combined match list and the canonical season/competition metadata.
- Present calculated standings from competition data and clearly distinguish partial/provisional coverage from complete results. Never imply a partial table is final.
- Build reusable, concise widgets from the same functions and records. Follow the existing design-system reservation for future widgets; confirm their final page placement and content with the Tech Lead during feature work.
- A match row may link to Nacional's detail JSON. A public match report page is not part of this phase unless separately approved; opponent detail pages are not available in the source model.

Keep domain calculations in `src/lib/football.ts` or a dedicated domain module, not inside Astro markup. Keep client-side JavaScript minimal; static build-time rendering is the default.

## Data and calculation limits to account for

- The validator checks structure, IDs, references, duplicate games, filenames, and declared counts. It cannot verify facts against the referenced source.
- `expectedMatchCount` matching `resultCount` supports a completeness check but does not prove every result is correct.
- Standings are calculated from played group-stage matches. The UI must respect coverage metadata and avoid presenting incomplete standings as final.
- Confirm table output against the competition's official rules and published table, including participants with no played matches and any tie-break rule that needs data not stored in the current model, such as cards or a lottery.
- Do not invent missing dates, kickoff times, venues, scores, standings, match reports, or club facts. Keep unknown data unknown.

Current data note (checked 2026-12-14): `regulationsReference` is optional; omit it when no valid source URL is available. The 2027 competitions declare complete coverage and expected counts, but there are no 2027 result rows yet. Do not display those 2027 results or tables as complete; resolve their coverage and regulations from authoritative sources before using them.

## Verification before acceptance

For any data update or page that uses football data:

1. Run `npm run validate:football` and `npm run build`.
2. Compare dates, teams, scores, penalties, and stages against the official references stored with the source records. Independently compare calculated group totals and positions with the official competition table.
3. Inspect the built results/standings JSON under `dist/api/v1/football/`; confirm counts, coverage status, and Nacional detail URLs.
4. Review the rendered pages at mobile and desktop widths. Check semantic table headers, keyboard access for controls, visible focus, readable status/coverage labels, and no fabricated content.

These commands and source comparisons answer different questions: automated validation catches malformed or inconsistent data; official-source review establishes factual accuracy.
