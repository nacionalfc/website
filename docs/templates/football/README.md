# Football data templates

These are fill-in templates, not canonical records. Keep them here; the football validator only reads JSON under `src/data/football/`.

For a season, create `src/data/football/<seasonId>/` and copy `teams.json` and `competitions.json` there. Add the season to the array in `src/data/football/seasons.json`. Each season has one team array and one competition array, regardless of the number of participating clubs or competitions.

For each competition, copy `competition-results.json` to `<competition-slug>-results.json` in that season directory. Enter only non-Nacional games in this compact results file. Store each Nacional game as its own JSON file in the same directory, named `YYYYMMDD-<home-slug>-vs-<away-slug>.json` using the match's local date and lowercase team slugs. Keep the stable match ID inside its record; rescheduling changes the filename date, not the ID. If the date is unknown, use `tbd-<stable-match-id>.json`.

The public API generates one combined results list per competition and a details URL for each Nacional match. Opponent results do not need individual files.

Replace every `__FILL_IN__` value. Team IDs are numeric strings starting with `100` for Nacional FC and must be reused across seasons. Competition participants must reference teams in that season's `teams.json`. Set `expectedMatchCount` when known. Keep `resultsCoverage` as `partial` until the competition's relevant results have been entered and verified; only then set it to `complete`.

Use the match-specific official source for Nacional records and a shared source for compact result rows. A verified record must have a reference. `regulationsReference` is optional; omit it when no valid regulation source URL is available. Use `date` as `YYYY-MM-DD` in `America/Manaus` and `kickoff` as an ISO timestamp with an explicit offset. Leave unknown facts null or omit them; never invent values. Season start and end dates may be null for historical seasons when unknown.

These templates intentionally contain placeholders and will fail validation until completed.

## Update and verification steps

1. Add or correct canonical JSON records in the appropriate season directory. When a match is rescheduled, update its record and date-based filename while keeping the stable match ID.
2. Compare each changed result with its cited official source. Check match date, teams, home/away order, score, penalties, and stage. Independently compare calculated group totals and standings with the official competition table.
3. Run `npm run validate:football` for schema and consistency checks, then `npm run build` to generate the site and API files.
4. Inspect the relevant files under `dist/api/v1/football/`. Confirm result totals, coverage status, Nacional detail URLs, and standings. Review the Git diff before submitting the update.

The validator cannot fetch sources or prove factual accuracy. Matching `expectedMatchCount` confirms only the declared record count; it does not verify the results themselves.
