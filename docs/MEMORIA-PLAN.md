# Nacional FC digital memory implementation plan

**Status** — Planning handoff, December 2026. Preserve the 2027 launch schedule. This document does not authorise repository creation, production changes, publication or removal of season data. Confirm the scope of each implementation task with the Tech Lead.

## Start here

Build a durable collection that can survive a website rewrite and support a future Portuguese-language digital memory site. Start with an inventory and a reproducible pilot. Defer the permanent schema until the pilot exposes the gaps in the sources.

Read [History research](HISTORY-RESEARCH.md), [Data model](DATA-MODEL.md), [Football templates](templates/football/README.md), [Football features](FOOTBALL-FEATURES.md) and [Architecture](ARCHITECTURE.md). Inspect the current Git state, season manifest, validators and public routes. Recheck the baseline below before relying on it.

## Proposed repository layout

Use this as a starting point for the private `memoria` repository. The paths illustrate responsibilities and remain open to revision after the inventory. Create directories as material arrives. The joint tree shows possible future holdings, including 2026 only after transfer.

```text
memoria/
├── README.md
├── CONTRIBUTING.md
├── docs/
│   ├── CONTENT-MODEL.md
│   └── EDITORIAL-GUIDELINES.md
├── articles/
│   ├── 2013/<article-id>-<slug>.md
│   └── undated/<article-id>-<slug>.md
├── football/
│   ├── teams/
│   │   ├── 100.json
│   │   └── <teamId>.json
│   ├── seasons.json
│   └── seasons/
│       ├── 1914/
│       ├── 1994/
│       │   ├── teams.json
│       │   ├── competitions.json
│       │   ├── <competition-slug>-results.json
│       │   ├── <competition-slug>-classification.json
│       │   ├── squad.json
│       │   └── <YYYYMMDD>-<home-slug>-vs-<away-slug>.json
│       └── 2026/
├── people/
│   ├── players/<playerId>/
│   │   ├── profile.json
│   │   └── biography.md
│   ├── coaches/
│   └── presidents/
├── history/
│   ├── honours/
│   ├── milestones/
│   └── facilities/
├── sources/
│   └── catalogue.json
└── schemas/
```

- Store permanent identity in `football/teams/`. Each season's `teams.json` references those IDs and records period-specific display information. Preserve the existing website schema through an adapter if needed. Keep individual Nacional match files at the season root to follow the current template. Use `tbd-<stable-match-id>.json` for unknown dates.
- Keep documented classifications separate from generated standings. Only create records backed by evidence. The 1994 tree illustrates file types without asserting that those records have been recovered.
- Keep source references in the catalogue. Store recovery scripts, original files, intermediate JSON, candidate Markdown, review reports and pilot snapshots in a separate private workspace. Keep Astro, deployment configuration and generated output outside the preservation collection.
- For the article pilot, test frontmatter fields `id`, `title`, `publishedAt`, `author`, `sourceId`, `sourceRecordId`, `originalUrl` and optional `related` IDs. Keep original publication and recovery dates distinct. Use explicit unknowns and retain the article ID when a date or slug changes.

## Ownership and season rollover

- The website owns current and upcoming football records in `src/data/football/`. Keep the most recently completed season there too for quick checks.
- The proposed private `memoria` repository owns reviewed historical articles and transferred seasons. Use portable Markdown with YAML frontmatter for prose and structured JSON for football facts. Keep presentation and generated HTML, statistics and API responses out of the canonical records.
- Give each season one editable source. Track its owner and the revision used by each consumer. A pilot snapshot is read-only and reproducible. Apply corrections at the owner and regenerate the snapshot.
- Track season lifecycle, evidence coverage and repository ownership independently. A completed season can have incomplete evidence and can still belong to the website.

**Proposed rollover trigger** — Review the older season for transfer when a newer season becomes the most recently completed season. Never delete or transfer automatically on a calendar date.

| Checkpoint | Website | Memoria |
| --- | --- | --- |
| 2027 upcoming or active | Keep completed 2026 and 2027 | Test a read-only 2026 snapshot |
| 2027 completed | Retain 2027 and any upcoming season | Transfer 2026 only after acceptance |
| Archive delayed or checks fail | Keep 2026 available as well | Resolve issues and repeat checks |

The extra season is acceptable while migration is pending. Do not remove 2026 to start 2027. Do not register the entire historical collection in the live season manifest. The results list and match widgets search across registered seasons.

## First football pilot

1. Record the website revision and capture a baseline with `npm run validate:football`, `npm run check` and `npm run build`. Inspect the generated resources under `dist/api/v1/football/`. The documented 2026 baseline is Amazonense with 39 played matches, including 13 individual Nacional matches. This describes the registered competition only.
2. Reproduce 2026 from the canonical season manifest, teams, competitions, compact opponent results and individual Nacional records. Preserve IDs, source references, crest references, local dates and explicit time offsets. Keep generated outputs separate. Follow current filename and team-array conventions for website inputs.
3. Compare every record and public response with the baseline. Verify dates, participants, stages, scores, penalties, rules and tables against cited official sources. Recalculate totals independently. Log unresolved discrepancies even when counts match.
4. Inventory supplied Amazonense 1994 material to test documented final positions, competition stages, rules, squads and gaps. Inventory supplied 1914 material to test historical names, discontinued teams, missing crests and uncertain dates. Treat these as research targets until verified.
5. Present a proposed schema, identity mapping, source catalogue, discrepancy report and repeatable comparison procedure for review. Keep the existing website schema intact during experimentation.

### Football modelling decisions to test

- **Club identity** — Propose a shared registry with one allocation process for both repositories. Reconcile existing IDs first. Keep Nacional as `100` and existing numeric strings stable. Allocate new IDs above the highest allocated value without a three-digit limit. Never encode chronology, reuse retired IDs or match clubs solely by name.
- **Historical representation** — Keep the name used in each season and evidence for any rename, merger or succession. Preserve separate identities where continuity is uncertain. Distinguish active, inactive, dissolved, merged and unknown status. Missing recent evidence does not establish dissolution. Preserve unknown dates and use the website's neutral crest fallback. Review any period-specific crest policy before changing existing asset conventions.
- **Coverage** — Track results, classification, regulations, squads, line-ups and goals independently. Preserve unknown totals and dates in research records. Never invent values to pass the live validator. Keep unsupported records in staging pending schema approval.
- **Tables** — Preserve a verified published final classification as source evidence with its own citation. Calculate group standings from matches and the applicable rules. Label partial calculations provisional or withhold them. Investigate differences between final placements and calculated tables.
- **People** — Separate stable player identities, biographies, season membership, appearances and match events. A squad entry alone does not prove an appearance. Derive statistics only from confirmed evidence and show the scope of coverage. Keep ambiguous nicknames unresolved.
- **Provenance** — Reference stable source IDs and precise locations. Record conflicting accounts, verification, attribution and rights separately. Keep research notes and private details out of public exports.

## Article recovery pilot

1. Inventory recovered 2013–2015 material and check whether 2016–2018 sources exist. Group by source and template before year. Sample 5–10 items per template where possible and choose 20–30 varied articles for the first conversion.
2. Keep original HTML, PHP, database dumps and private working files outside Git. Preserve a restricted offline backup where permitted. Read legacy PHP as text. Never execute it. Extract relevant posts and metadata from an isolated WordPress export or database copy. Exclude credentials, private accounts and unrelated records.
3. Convert one whole article at a time through a common intermediate record. Preserve original record ID or file reference, title, known publication date, attribution, original URL and encoding. Use stable archive IDs independent of dates. Keep undated articles identifiable without guessing a year.
4. Normalise encoding to UTF-8. Remove navigation, scripts, images and advertising while preserving wording, accents, links, lists, tables and match details. Flag meaningful captions, unresolved shortcodes, truncation and encoding damage. Compare hashes and similar titles or bodies across sources. Review conflicting versions before merging.
5. Review against the original and confirm text publication rights separately from image removal. Keep unresolved material private. Store accepted Markdown under a proposed `articles/<year>/` or `articles/undated/` path. Link approved articles to teams, matches, players and competitions by stable ID where supported.
6. Re-run the pilot to check stable IDs, no duplicates and no overwritten editorial corrections. Expand in batches of about 50, then 100–500 once reliable. Report imported, skipped, duplicate and unresolved items per batch.

Keep the canonical collection independent of Astro. Proposed safeguards include a protected main branch, disabled force pushes and branch deletion, pull requests for corrections and bulk imports, schema validation, milestone tags, independent versioned backups and periodic restore tests. Obtain approval before changing repository settings.

## Publication and transfer acceptance

Prefer a separate static archive build with versioned JSON generated from approved public records. Start with season, competition, results, standings and match details. Add documented classification and player resources as evidence permits. No live database is required for public reads.

Consider `/historia/arquivo/<year>/<slug>/` for articles and a future `memoria.nacionalfc.com.br` site. Keep archive entries out of current news, homepage feeds and current-season sidebars. Show the original publication context and historical navigation. Ensure routine fixture updates can build without regenerating the archive.

### Proposed delivery options

For an initial Astro integration, use a dedicated `archive` collection and layout. A pinned submodule under `external/memoria/` or a build-time checkout of an approved revision could supply inputs. Both include archive generation in the website build if Astro renders all articles there. For independent builds, publish separately and link from História. Compare `memoria.nacionalfc.com.br` and `historia.nacionalfc.com.br` before choosing a permanent home.

Provide a year index, optional month navigation, adjacent article links and a notice identifying the historical text and omitted photos. Keep undated entries discoverable without assigning a fictitious year. Reserve the archive routes against collisions with the existing editorial catch-all.

Use the existing static API as the compatibility baseline. Example paths below are relative to the future public host. The classification and squad endpoints are proposed additions.

```text
/api/v1/football/seasons.json
/api/v1/football/seasons/{seasonId}/teams.json
/api/v1/football/seasons/{seasonId}/competitions.json
/api/v1/football/seasons/{seasonId}/competitions/{competitionSlug}/results.json
/api/v1/football/seasons/{seasonId}/competitions/{competitionSlug}/standings.json
/api/v1/football/seasons/{seasonId}/competitions/{competitionSlug}/classification.json
/api/v1/football/seasons/{seasonId}/matches/{matchId}.json
/api/v1/football/seasons/{seasonId}/squad.json
```

### Transfer checklist

Before transferring a season, the implementing agent should:

1. Agree on the integration method and continuity plan for existing public URLs, including season listings, match details and API consumers. Test any redirects or compatibility files. Verify a clean build with the intended access to private inputs.
2. Check the calendar, results, season selector, standings and widgets before and after the simulated transfer. During the 2027 transition, the last played match may still be from 2026 until the first 2027 result. Verify the next fixture and that the previous season remains easy to find. Test mobile, desktop and keyboard access.
3. Refresh the snapshot from the final source revision, repeat validation and comparisons, and test restoration of the previous website state. Document the revisions, ownership switch and rollback steps. Keep the website authoritative if acceptance fails.
4. Obtain Tech Lead acceptance before switching ownership or removing website inputs. After transfer, route corrections to Memoria and regenerate consumers. Recheck affected URLs and builds. Update operational documentation.

## Decisions for the Tech Lead after the pilots

Confirm the rollover trigger, repository location and access, shared ID allocation, historical schemas, build integration and public URL policy. Choose the domain and hosting before publication. None of these decisions blocks the source inventory or the 2027 season.
