# Football pages, tables, and widgets

## Purpose and current state

The canonical football data model, validator, build-time domain functions, and versioned static JSON endpoints are in place. The public football experience is available through `/calendario/`, `/resultados/`, and `/classificacao/`, with reusable homepage widgets. The former editorial placeholders `jogos-e-resultados` and `competicoes` are not the public football routes; `estatisticas` remains future work. Never treat placeholder copy as verified facts.

Read this guide with `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/DATA-MODEL.md`, and `docs/DESIGN-SYSTEM.md` before implementing a feature.

## Current page behavior

- **Calendário** lists Nacional's scheduled matches across competitions, grouped by month and ordered soonest first. It uses canonical scheduled records only; do not invent fixtures or kickoff times.
- **Resultados** lists Nacional's played matches across competitions, newest first and grouped by month. Rows show the score, competition and round, time and venue, and link to a match-specific official report when the source record provides one.
- **Classificação** renders one competition per static page. The season selector links to `/classificacao/{season}/` and scrollable competition links open `/classificacao/{season}/{competition}/`. The current season follows the active, upcoming, then latest season fallback. Only seasons with competitions are selectable. Both the root and season shortcuts render Amazonense by default, falling back to the first registered competition. Dedicated competition paths are canonical and appear in the sitemap. The widget links directly to the displayed competition. Public route aliases and short labels live in `src/lib/classification.ts` and do not change football API slugs. Full tables include position, club, points, played, wins, draws, losses, goals for, goals against, and goal difference. Group tables are provisional until the group is complete. Show Nacional’s knockout ties in chronological order with separate home–away rows and crests for each leg. Penalties follow the match order. Two-leg aggregate scores list Nacional first. Show the unavailable state only when neither groups nor played ties exist.
- **Homepage widgets** appear in a three-column section below the hero, ordered Próximo jogo, Último resultado, Classificação. On narrow screens, the columns stack vertically. The match widgets use the nearest scheduled match and latest played match respectively. The classification widget shows four positions, always including Nacional, with position, club, and points; it accepts a competition ID and defaults to the next scheduled match's competition. Match and standings rows display each team's supplied crest path; a neutral placeholder is used when the path is empty.
- The widgets are standalone Astro components. News archive and article, institutional, and roster pages use a shared sidebar ordered Próximo jogo, Classificação, Último resultado; calendar, results, and classification pages stay full-width. Keep cards concise, individually surfaced on a white background, equal-height when grouped, and linked to their full page. The global header's deluxe crest remains a separate asset and is not replaced by a team-row crest.

Current coverage is recorded in `src/data/football/`. The Amazonense 2026 edition has 39 completed results, including 13 individual Nacional match records. The completed 2026 season contains 42 Nacional matches in total. Série D includes 20 Nacional results and 20 other Grupo A1 results. Copa Norte includes eight Nacional results and ten other Grupo A results. Both groups are complete. Copa do Brasil includes one knockout match. All three competitions retain partial overall coverage. The Amazonense 2027 Group A is upcoming with eight seeded teams and zero statistics; scheduled matches do not count as results. The Série C 2027 currently has no result data or seeded standings groups, so do not present a Série C table as populated. Check canonical records and cited official sources before changing these statements or publishing new counts.

## Data access

For pages and widgets rendered by Astro, import the build-time functions from `src/lib/football.ts`:

- `getSeasons()` for season choices and status.
- `getTeams(seasonId)` and `getCompetitions(seasonId)` for season metadata.
- `getCompetitionMatches(seasonId, competitionId)` for one sorted list combining compact opponent results with Nacional's individual records.
- `getCompetitionStandings(seasonId, competition)` for calculated group tables.
- `getResultCoverage(seasonId, competition)` for `status`, `expectedMatchCount`, `matchCount`, and played-only `resultCount`.
- `getIndividualMatches(seasonId)` or `getMatchById(seasonId, matchId)` when full Nacional match details are needed.
- `getNextNationalMatch`, `getLatestNationalResult`, and `getNationalClassificationPreview` from `src/lib/football-widgets.ts` for reusable widget data. The classification preview accepts an optional competition ID.

Use the static JSON API for external consumers or a feature that truly needs browser-side data. Do not fetch one JSON file per match row. The build-generated endpoints are:

```text
/api/v1/football/seasons.json
/api/v1/football/seasons/{seasonId}/teams.json
/api/v1/football/seasons/{seasonId}/competitions.json
/api/v1/football/seasons/{seasonId}/competitions/{competitionSlug}/results.json
/api/v1/football/seasons/{seasonId}/competitions/{competitionSlug}/standings.json
/api/v1/football/seasons/{seasonId}/matches/{matchId}.json
```

The results response has `seasonId`, `competitionId`, `status`, `expectedMatchCount`, `matchCount`, played-only `resultCount`, and `results`. Rows include scheduled fixtures and played matches. Each result row contains the compact match summary. Nacional rows also contain `matchId` and `detailsUrl`; the detail endpoint returns the full source record. The standings response has the same coverage metadata and `groups`, each with `stageId`, `groupId`, `complete`, and table rows. See the generated files under `dist/api/v1/football/` after a build for concrete examples.

Keep domain calculations in `src/lib/football.ts` or a dedicated domain module, not inside Astro markup. The football pages and widgets render from build-time data; use the static API for external consumers or a feature that genuinely needs browser-side data. Keep client-side JavaScript minimal.

## Data and calculation limits to account for

- The validator checks structure, IDs, references, duplicate games, filenames, and declared counts. It cannot verify facts against the referenced source.
- `resultCount` counts only played matches; `matchCount` includes scheduled fixtures. A complete edition requires the expected number of played results, but this count does not prove every result is correct.
- Standings start with configured group participants at zero, then calculate from played group-stage matches. The classification page uses `group.complete` for provisional positions. The widget badge and its position markers currently follow overall competition coverage.
- Confirm table output against the competition's official rules and published table, including participants with no played matches and any tie-break rule that needs data not stored in the current model, such as cards or a lottery.
- Do not invent missing dates, kickoff times, venues, scores, standings, match reports, or club facts. Keep unknown data unknown.

Current data note (checked 2026-12-14): `regulationsReference` is optional. The Amazonense 2027 record expects 37 matches for the full edition and is `upcoming`; its first-phase Group A team order follows the [FAF 2026 final standings](https://fafamazonas.com.br/site/campeonato/campeonato-amazonense-serie-a-2026/) for returning clubs, followed by Fast Clube. The widget and full table start with zero statistics. The first played group match ends this display order. Previous results never count toward current points or tie-breaks. All 28 first-phase fixtures across seven rounds are entered, including individual records for Nacional's seven matches; kickoff times for round 7 are not yet published. Later-phase match records are not included. The Série C 2027 record remains `upcoming` with its existing expected count.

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
5. Open `/classificacao/`, a season shortcut and every affected competition URL. Confirm the season selector opens the default competition and the widget links directly to its preview. Check one visible competition, the selected link, keyboard navigation and horizontal scrolling. For a single competition, expect no tab strip.
6. Compare canonical and Open Graph URLs with the dedicated competition path on every view. Check that the sitemap lists each dedicated path once and omits the shortcuts. Confirm the API still uses the season-scoped competition slug.

These commands and source comparisons answer different questions: automated validation catches malformed or inconsistent data; official-source review establishes factual accuracy.
