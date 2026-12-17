# Content and Data Model

## 1. Purpose

This document defines the content/data boundaries for the Nacional FC website. The site uses editorial content and canonical football data. The football data foundation, static JSON endpoints, fixtures/results pages, standings page, and first reusable widgets are implemented.

## 2. Two data domains

### Editorial content
Managed by authorised editors through Pages CMS and stored in GitHub:
- News articles.
- Institutional pages.
- Approved editorial images and media.

Use Markdown with structured frontmatter and Astro Content Collections schemas.

### Football domain data
Maintained by technical maintainers through Git or automation:
- Clubs/teams.
- Seasons.
- Competitions.
- Matches.
- Match events.
- Players and (when required) roster membership.
- Derived standings and player statistics.

Use season-scoped JSON source files validated by `scripts/validate-football-data.mjs`. Pages CMS does not manage match data.

## 3. Editorial content conventions

### Posts

- Store Markdown in `src/content/posts/YYYY/<slug>.md`. The folder must match the Manaus publication year. Keep the filename stable when editing the title.
- Generate `/<category>/YYYY/MM/<slug>/` from the category filename, publication date and post filename. Arrange redirects before changing a published path.
- Require `title`, `summary` (up to 280 characters), `publishedAt`, one `category` and Markdown body. Optional `updatedAt` follows the same date rules. Posts default to `draft: true`.
- References use repository-relative paths such as `src/content/categories/noticias.md`. Optional `tags` is a list of tag paths. Optional `author` defaults to `src/content/authors/ascom.md`. Preserve credited authors after departure.
- Categories, tags and authors each have a required name and optional description. Categories also support order and sidebar visibility. Reserve fixed routes, page roots, API and archive paths.
- Optional `featuredImage` uses a public URL under `/images/editorial/`. Supply `featuredImageAlt` with the image, explicitly empty only for decorative images. Caption and credit use `featuredImageCaption` and `featuredImageCredit`.
For posts, optional `thumbnailImage` selects a 4:3 archive crop of the featured image. Archives fall back to `featuredImage`.
- At the first build on or after the publication anniversary, exclude the Post from current feeds. Use February 28 for leap-day anniversaries. Keep files, article URLs and sitemap entries stable.
- The global directory at `/arquivo/` and category directories link to year and month archives, including recent and older Posts. Tag archives at `/tag/<slug>/` cover all visible dates. Skip empty periods and tags. Listings use ten entries per page and append `pagina/2/` onwards.

### Editorial distribution

- Each category exposes `/<category>/feed.xml` with the latest 20 published summaries across all ages. Drafts are excluded even in preview. An empty category keeps a stable feed. Timed entries use UTC RSS dates. Legacy calendar dates use Dublin Core dates to avoid inventing times.
- Byline links point to `/autor/<id>/`. Author and tag archives are generated only for visible entries, list all ages and include counts and optional descriptions. Articles use Article JSON-LD with ASCOM as an organisation and other authors as people. BreadcrumbList follows the visible trail.
- Reusable PostSection accepts a source of `category` (default), `tag` or `author`, a slug, title and optional limit (default three). All three select current Posts and link to the corresponding archive.

### Pages (fixed site pages)
Initial schema decisions:
- `title` — required string; the filename-derived slug is canonical.
- Page IDs follow the file's relative path under `src/content/pages`, without the `.md` extension. For example, `clube/institucional.md` has ID `clube/institucional`.
- Public route — `/{page-id}/`, preserving nested path segments (for example, `/clube/institucional/`). The catch-all editorial route `src/pages/[...slug].astro` generates these pages. `noticias` is reserved for the news section; the fixed football routes `calendario`, `resultados`, and `classificacao` are reserved for data-driven pages.
- `description` — required search/social summary, maximum 280 characters.
- `heroImage` — optional path to an approved image under `public/images/editorial/`.
- `heroImageAlt` — required when an image is set; an empty string is allowed for decorative images.
- `order` — optional non-negative integer for display ordering.
- `draft` — boolean, defaults to `true`; drafts are visible in local development and Cloudflare Workers Builds for the `dev` branch. Production builds exclude drafts.
- `body` — Markdown content.

Use approved, fact-checked content only. This collection can hold any fixed page, including institutional pages.

Pages CMS supports subfolders for this collection. Keep folder names and page IDs aligned with the navigation groups configured in `src/data/navigation.ts`. Draft pages are omitted from production builds, including their routes and navigation links.

Reserve `/calendario/`, `/resultados/` and the entire `/classificacao/` route tree for football features. These replace the former `jogos-e-resultados` and `competicoes` editorial placeholders. The old placeholder URLs have been removed without redirects. Do not use Pages CMS to maintain player or match records; those remain in structured football data. Player profiles and advanced statistics remain later work.

### Players (later phase)
Do not assume player profiles belong in the initial launch. When implemented, separate editorial biography/profile data from match-derived statistics. Avoid manually storing totals that can be derived from match records.

## 4. Football JSON design principles

The initial football data foundation uses these files:
- Store a full individual match record for each Nacional FC match, grouped by season.
- Store non-Nacional results as compact rows in one JSON file per competition edition.
- Store all season records in a `seasons.json` array.
- Store each season's participating teams and competition editions in separate season-scoped JSON arrays.
- Use stable IDs for entities and references. Team IDs are numeric strings starting at `100` for Nacional FC and remain unchanged across seasons.
- Use slugs for public URLs where appropriate.
- Store canonical source data only.
- Generate standings, aggregate statistics, and public JSON outputs.
- Never manually edit generated outputs.
- Validate schema and cross-file references in CI.
- Preserve historical records and provenance.
- Do not fabricate fixtures, scores, lineups, or player events. Add sports records only from verified sources.

Canonical source organisation:

```text
src/data/football/
├── seasons.json
├── {season-id}/
│   ├── teams.json
│   ├── competitions.json
│   ├── {competition-slug}-results.json
│   └── {YYYYMMDD}-{home-slug}-vs-{away-slug}.json
└── …
```

The initial scope is Nacional's senior team and opponents in competitions followed by the site. Each season directory contains that season’s participating teams and competition editions. Team arrays contain only teams participating in tracked competitions, not a registry of every Brazilian club. Reuse stable team IDs in later season arrays when a team returns. A competition entry represents one edition within one season, so points and tie-break rules can reflect that edition's regulations. Each competition entry lists its participating team IDs. Competition result files hold compact non-Nacional rows; individual Nacional match records share the season directory. The generated API combines them for full results lists and tables.

### Season record

```json
[
  {
    "seasonId": "2026",
    "name": "2026",
    "startDate": null,
    "endDate": null,
    "status": "completed"
  }
]
```

Allowed season statuses are `upcoming`, `active`, and `completed`. Dates are calendar dates, not timestamps; either date may be `null` when historical records are unknown. Do not infer dates to fill gaps.

### Competition edition record

Optional `standings.groups[].gamesPerTeam` sets the expected number of games per club in a group. The API marks the group complete when all configured teams reach that number and no additional teams appear. Without this field, completeness follows competition coverage. Optional `promotion` stores the decisive stage ID, destination text and official reference. The campaign shows the destination only after Nacional wins that tie.

```json
[
  {
    "id": "<approved-edition-id>",
    "seasonId": "2026",
    "name": "<approved competition name>",
    "slug": "<stable-url-slug>",
    "format": "hybrid",
    "participantTeamIds": ["<team-id>"],
    "resultsCoverage": "upcoming",
    "expectedMatchCount": 37,
    "regulationsReference": "<optional-official-regulations-url>",
    "standings": {
      "groups": [
        { "stageId": "first-phase", "groupId": "A", "teamIds": ["<team-id>"] }
      ],
      "points": { "win": 3, "draw": 1, "loss": 0 },
      "tieBreakers": ["wins", "goalDifference", "headToHead", "goalsFor", "goalsAgainst", "lottery"]
    }
  }
]
```

Allowed formats are `league`, `cup`, `hybrid`, and `other`. `participantTeamIds` names the teams registered for this edition. `resultsCoverage` is `upcoming` before results exist, `partial` while some results are recorded, and `complete` only after all expected matches are entered and checked. `expectedMatchCount` is the expected total for the whole edition, including phases whose fixtures are not yet known. Validation permits a lower count for `upcoming` and `partial` coverage, rejects counts above the expected total, and requires exact equality for `complete`; it does not prove factual accuracy. A results list may be shown with its coverage clearly identified. Use each group’s `complete` flag when labelling its table. A completed season can have partial competition coverage and complete group tables. `standings` is optional for competitions without a table. Its optional `groups` lists `stageId`, `groupId`, and participating `teamIds` to seed zero-stat rows before any results exist and retain teams with no played matches. Points are applied first; `tieBreakers` stores the ordered criteria from the competition's regulations after points. Supported criteria are `wins`, `goalDifference`, `headToHead`, `goalsFor`, `goalsAgainst`, `redCards`, `yellowCards`, and `lottery`. `regulationsReference` is optional and records the source of the competition rules when known. Standings are calculated by `getCompetitionStandings` in `src/lib/football.ts` from seeded group configuration and played group-stage matches. The feature implementation must confirm the calculated rows against official tables and communicate unresolved ordering where the configured rules require data not present in the records (such as disciplinary totals or a lottery). When a competition has multiple phases or groups, calculate separate tables from matches marked with the same stage ID and each match's home and away group assignments. This supports formats where a match contributes to two different group tables. A matching count cannot prove that every result is correct or exhaustive.

### Team record

```json
{
  "id": "100",
  "name": "<approved team name>",
  "popularName": "<optional popular display name>",
  "slug": "<stable-url-slug>",
  "abbreviation": "<optional compact label>",
  "crest": {
    "small": "",
    "medium": "",
    "large": ""
  }
}
```

Team records are entries in a season's `teams.json` array. Assign Nacional FC ID `100`, then use numeric string IDs for other clubs. Reuse an ID across every season for the same team; do not reassign it to a different club. `popularName` and `abbreviation` are optional; use the full `name` when no separate popular name is approved. `crest` is required and holds optional-by-empty-string public paths for 64px, 128px, and 256px WebP variants under `public/images/teams/<uf>/`, where `<uf>` is the lowercase Brazilian federative unit code. Reuse the same paths for a club across seasons. UI components fall back to a neutral placeholder when a path is empty.

### Nacional match record

```json
{
  "id": "<stable-match-id>",
  "seasonId": "2026",
  "competitionId": "<competition-edition-id>",
  "stage": {
    "id": "first-turn-group",
    "type": "group",
    "groups": { "home": "A", "away": "B" },
    "round": 1,
    "leg": null
  },
  "status": "scheduled",
  "date": "YYYY-MM-DD",
  "kickoff": null,
  "venue": { "name": "<confirmed venue>" },
  "homeTeamId": "<home-team-id>",
  "awayTeamId": "<away-team-id>",
  "score": null,
  "penaltyShootout": null,
  "source": {
    "type": "official",
    "reference": null,
    "verified": false
  }
}
```

These are schema illustrations only, not real fixtures or teams. `stage.id` is a stable kebab-case ID for a phase (for example `first-turn-group`, `second-turn-semifinal`, `overall-final`, or `first-phase-group`); `type` is `group` or `knockout`. Group-stage matches require home and away group assignments and a positive `round`; these can differ when a match contributes to two group tables. Knockout matches use null for `groups` and `round`. `leg` is optional for multi-leg knockout ties. Nacional's played match records include teams, stage, score, and source. Add the date, kickoff, venue, and slug when confirmed; a slug is needed only for a generated match page. `date` is the match's local calendar date in `America/Manaus`; when supplied it must be `YYYY-MM-DD`. `kickoff`, when supplied, must be an ISO timestamp with an explicit UTC offset or `Z`, and requires a date. A played match requires a non-negative integer home/away score; other supported statuses (`scheduled`, `postponed`, `cancelled`) have `score: null`. `penaltyShootout` is null unless the match is decided by penalties, when it stores each side's shootout goals separately from the match score. A single-match shootout requires a drawn score. For a second-leg shootout, record both legs with reversed home and away teams and a tied aggregate score. `source.verified` records whether the cited information has been checked; a verified record must include a reference.

### Compact results file

Store the other clubs' games in `{season-id}/{competition-slug}-results.json`. The file has `seasonId`, `competitionId`, a shared source reference, and a `results` array. Each result row contains a date, stage, home and away team IDs, score, and optional penalty shootout. Do not repeat Nacional matches here; their individual files are the canonical records. Do not add opponent kickoff, venue, report slug, lineup, or events unless the product scope changes. A full results list or table combines both data sources through `getCompetitionMatches` in `src/lib/football.ts`.

```json
{
  "seasonId": "2026",
  "competitionId": "<competition-edition-id>",
  "source": {
    "type": "official",
    "reference": "<official-results-url>",
    "verified": true
  },
  "results": [
    {
      "date": "YYYY-MM-DD",
      "stage": {
        "id": "first-turn-group",
        "type": "group",
        "groups": { "home": "A", "away": "B" },
        "round": 1,
        "leg": null
      },
      "homeTeamId": "101",
      "awayTeamId": "104",
      "score": { "home": 0, "away": 0 },
      "penaltyShootout": null
    }
  ]
}
```

Rows in this file can represent scheduled fixtures or played results. Every row requires a local date, stage, valid participant IDs, status, and score (null while scheduled); `kickoff` is an ISO timestamp with an explicit offset and `venue` may be null when unknown. The file-level source applies to every row; add per-row provenance only if a row uses a different source. `expectedMatchCount` counts all known match records, including scheduled fixtures, against the expected edition total.

Match events and lineups are deferred. A match report is a page generated from or linked to editorial content, not an inline JSON payload. Store generated HTML and public JSON separately from canonical source records.

## 6. Time and dates

The club's local time zone is `America/Manaus` (UTC-4).

- Store match kickoff timestamps with explicit offsets, or use UTC consistently and convert for display.
- Do not store ambiguous local timestamps without a timezone convention.
- Display fixture times in the club's local timezone unless product requirements say otherwise.
- Keep legacy dates as `YYYY-MM-DD` (midnight in Manaus for sorting). CMS date-times use Manaus wall time `YYYY-MM-DDTHH:mm`, normalised to an explicit -04:00 offset. Never use visitor timezone.
- Test date formatting around timezone boundaries.

## 7. Validation

Run `npm run validate:football` to validate the canonical records. The validator checks:

### File/schema validation
- Valid JSON objects with required fields and allowed enum values.
- Correct primitive types, calendar dates, and timestamps with explicit timezones.
- Non-negative integer scores.
- Status/score consistency.
- Filenames and match directories agree with the record IDs and season.
- Team and competition arrays are stored in the matching season directory.

### Cross-reference validation
- Every referenced season exists.
- Every competition exists.
- Every team exists in the relevant season's team array.
- Each competition participant exists in that season's team array; every match participant is registered for its competition.
- Every compact result participant exists in that season's team array and is registered for that competition.
- Individual match files involve Nacional; compact result rows exclude Nacional.
- Home and away teams differ.
- IDs are unique.
- Match IDs and slugs are unique.
- Match and results-file competition/season associations are valid.
- `expectedMatchCount` is checked against the combined count of individual and compact match records; duplicate games across the two sources are rejected. Upcoming coverage may include scheduled records but no played results. Partial coverage requires at least one played result. Complete coverage requires the expected number of played results.
- The match file's parent directory matches its `seasonId`.

### Domain validation
- Only played matches contribute to standings.
- Competition group membership, points, and tie-breakers are configurable per competition edition.
- Corrections to historical results retain provenance.
- Match events and player attribution will be modelled before player statistics are calculated.

### Factual result verification

`npm run validate:football` checks data shape, references, duplicate games, filenames, and declared result counts. It does not retrieve cited sources or confirm that a score, date, participant, stage, or standings position is true. Before setting `resultsCoverage` to `complete` or `source.verified` to `true`:

1. Compare every date, home/away team, score, penalty result, and stage with the record’s cited official source. For Nacional matches, use the match-specific súmula when available; for compact results, check the shared official competition source.
2. Compare the generated results and standings JSON with the source’s published results and tables. Independently recalculate the played, win/draw/loss, goals, and points totals for each group.
3. Run `npm run validate:football` and `npm run build`, then inspect the generated endpoints under `dist/api/v1/football/`. Confirm result totals against `expectedMatchCount` and check that every Nacional result has a valid detail URL.
4. Review the Git diff so corrections retain their source references and do not alter unrelated historical records.

A matching result count is a completeness signal only; it is not factual verification. Before the first result, use `resultsCoverage: "upcoming"`; after result entry begins, use `partial` until the full edition is verified. Check each group independently against its official table.

## 8. Derived data

Derived outputs may include:
- Competition standings.
- Team form and results.
- Player appearances and goals.
- Top scorers.
- Season summaries.
- Static JSON resources for external consumers.

All derived outputs must be reproducible from canonical source records and domain rules. Do not edit them manually.

## 9. Static JSON API

The public API is generated during the Astro build from canonical source files. It is not a runtime service. Website pages and build-rendered widgets should use `src/lib/football.ts`; external consumers and features that need browser-side data can fetch one aggregate JSON document.

```text
/api/v1/football/seasons.json
/api/v1/football/seasons/{seasonId}/teams.json
/api/v1/football/seasons/{seasonId}/competitions.json
/api/v1/football/seasons/{seasonId}/competitions/{competitionSlug}/results.json
/api/v1/football/seasons/{seasonId}/competitions/{competitionSlug}/standings.json
/api/v1/football/seasons/{seasonId}/matches/{matchId}.json
```

A competition results document contains all known match summaries in one `results` array, merging compact opponent rows with Nacional records. Its `status`, `expectedMatchCount`, `matchCount`, and `resultCount` fields communicate coverage: `matchCount` includes scheduled and played records, while `resultCount` includes only played matches. Nacional rows include `matchId` and `detailsUrl`; that URL returns the full Nacional record. Opponent rows do not receive individual detail files. A standings document includes the same coverage fields and `groups` of calculated rows, including configured zero-stat teams before kickoff. Each group exposes `complete`. Show incomplete groups as provisional or withhold their tables. Completeness alone does not resolve missing tie-break information.

Cloudflare Pages `_headers` assigns shorter cache lifetimes to upcoming and active seasons and longer, revalidating cache lifetimes to completed seasons. Source JSON remains canonical; generated API files and headers must not be edited manually.
