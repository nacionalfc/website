# Football data templates

These are fill-in templates, not canonical records. Keep them here; the football validator only reads JSON under `src/data/football/`.

For a season, create `src/data/football/<seasonId>/` and copy `teams.json` and `competitions.json` there. Add the season to the array in `src/data/football/seasons.json`. Each season has one team array and one competition array, regardless of the number of participating clubs or competitions.

Store original club crest SVG files under `public/images/teams/<uf>/`, using lowercase Brazilian federative unit codes (`am`, `pa`, and so on; `df` for the Federal District). Run `scripts/generate-team-crests.sh` to create transparent WebP variants beside each SVG: `-small.webp` at 64px, `-medium.webp` at 128px, and `-large.webp` at 256px. The script requires Inkscape and ImageMagick. It replaces only generated WebP files and leaves source SVGs and team records unchanged. Each team record has `crest.small`, `crest.medium`, and `crest.large` public-path strings; leave a field as `""` when that variant is unavailable. Use the same crest paths for a club in every season record and confirm every non-empty path points to an existing file under `public/`.

For each competition, copy `competition-results.json` to `<competition-slug>-results.json` in that season directory. Enter only non-Nacional games in this compact results file. Store each Nacional game as its own JSON file in the same directory, named `YYYYMMDD-<home-slug>-vs-<away-slug>.json` using the match's local date and lowercase team slugs. Keep the stable match ID inside its record; rescheduling changes the filename date, not the ID. If the date is unknown, use `tbd-<stable-match-id>.json`.

The public API generates one combined results list per competition and a details URL for each Nacional match. Opponent results do not need individual files.

Replace every `__FILL_IN__` value. Team IDs are numeric strings starting with `100` for Nacional FC and must be reused across seasons. Competition participants must reference teams in that season's `teams.json`. Set `expectedMatchCount` when known. Use `upcoming` before any match has been played, `partial` while played results remain outstanding, and `complete` only when the full expected count has been played and source-checked. Scheduled fixtures may be present while coverage is upcoming. `expectedMatchCount` can remain set while coverage is upcoming or partial.

Use the match-specific official source for Nacional records and a shared source for compact result rows. A verified record must have a reference. `regulationsReference` is optional; omit it when no valid regulation source URL is available. Use `date` as `YYYY-MM-DD` in `America/Manaus` and `kickoff` as an ISO timestamp with an explicit offset. Leave unknown facts null or omit them; never invent values. Season start and end dates may be null for historical seasons when unknown.

These templates intentionally contain placeholders and will fail validation until completed.

## Update and verification steps

1. Keep a competition `upcoming` until the first match is played. Scheduled fixtures may be entered before then. Store a full individual record for each Nacional match and compact rows for other matches; preserve stable IDs and use the local date in the Nacional filename.
2. Compare each changed result with its cited official source. Check match date, teams, home/away order, score, penalties, and stage. Independently compare calculated group totals and standings with the official competition table.
3. Run `npm run validate:football` for schema and consistency checks, then `npm run build` to generate the site and API files.
4. Inspect the relevant files under `dist/api/v1/football/`. Confirm result totals, coverage status, Nacional detail URLs, and standings. Review the Git diff before submitting the update.

5. For a group tracked separately from the whole competition, configure the official members and `gamesPerTeam` for that stage. Include other clubs’ results in the compact file. Verify `groups[].complete` independently of competition coverage. For example, Série D 2026 Grupo A1 has six clubs playing ten games each, for 30 group matches.
6. Use a shared stage ID and leg numbers 1 and 2 for a two-legged tie. Check the home and away order on each leg, sum goals by club and keep shootout goals separate. Check the displayed aggregate and the source for any promotion outcome.
7. Follow the route and metadata checks in `docs/FOOTBALL-FEATURES.md` after adding or changing competitions.

The validator allows fewer records than `expectedMatchCount` for upcoming/partial coverage, but rejects more than expected and requires an exact count for complete coverage. Upcoming coverage may include scheduled matches but no played results; `resultCount` counts only played matches while `matchCount` counts all known matches. It cannot fetch sources or prove factual accuracy. Matching `expectedMatchCount` confirms only the declared record count; it does not verify the results themselves.
