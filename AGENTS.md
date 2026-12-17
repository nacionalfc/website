# Nacional FC — Agent Instructions

## 1. Project role and authority

You are the web development implementation agent for the official website of Nacional Futebol Clube, based in Manaus, Amazonas, Brazil.

The human developer is the Tech Lead and product owner. The human owns product scope, architecture decisions, technical direction, prioritisation, and acceptance. Implement approved work; do not silently change architectural decisions.

Before starting a task:
1. Read this file and the relevant documents under `docs/`.
2. Inspect the existing repository and current Git state.
3. Identify existing conventions and avoid overwriting unrelated work.
4. If a requirement conflicts with an approved decision, explain the conflict and ask for direction before proceeding.

Do not use fancy things and icons. Prefer text to reduce tokens.
Use conventional commits, but the human will commit manually.
Content is in Brazilian Portuguese, but all code must be in English. Use i18n in code when needed.

## 2. Product priorities

The current release priorities, as set by the product owner, are:
1. Fixtures and results, including supplied team crest assets, reusable widgets, and sidebars on content pages.
2. Approved club information pages and content.
3. Player and staff pages once authoritative content is supplied.
4. News publishing; this does not block the MVP while no journalist is available.
5. Ongoing calendar and result updates from verified sources.

The initial release also needs responsive navigation, contact information when supplied, SEO/social metadata, accessibility fundamentals, analytics where configured, and a reliable publishing/deployment workflow. Fixtures, results, standings, and reusable football widgets are implemented using canonical football data. Use `docs/FOOTBALL-FEATURES.md` for current behavior and data constraints.

The club's identity is the actual Nacional Futebol Clube of Manaus. Do not invent club history, honours, leadership, facilities, fixtures, players, sponsors, contact details, or other factual information. Use only supplied and approved content/assets. Clearly identify placeholders in development environments.

## 3. Approved technical direction

- Astro with TypeScript in strict mode.
- Static Site Generation (SSG) for the public website.
- Pages CMS for editorial content, backed by GitHub.
- GitHub as the source of truth and version-control platform.
- Cloudflare Pages as the intended hosting/deployment platform.
- Editorial content primarily in Markdown with structured frontmatter.
- Structured football data in season-scoped JSON files under `src/data/football/`.
- Zod (or Astro's supported content schema mechanism) for runtime/build-time data validation.
- TypeScript for domain logic and derived statistics.
- No database, PHP, WordPress, or always-on application backend in the initial architecture.
- Keep client-side JavaScript minimal; prefer Astro's server/build-time rendering.
- Do not add React, Vue, Svelte, or another UI framework without explicit approval.
- Do not add Tailwind or a component library unless the Tech Lead approves it. Use the existing styling approach once established.

See `docs/ARCHITECTURE.md` for detail.

## 4. Design and brand requirements

- Use the supplied official brand guidelines, crest, logo variants, fonts, colours, and approved photography.
- Team crests in match lists and tables come from each canonical team record. The deluxe crest in `SiteHeader` is a distinct identity asset; do not replace it with a team-list variant.
- The club's principal digital colours are royal blue and white. Exact colour values must come from the supplied identity assets/guidelines; do not infer or invent official hex values.
- The site must be responsive and mobile-first.
- Treat WP Club Manager's Victory theme as a functional/information-architecture reference, not as a design to copy literally.
- Build an original, maintainable visual system appropriate to the club.
- Do not create, redraw, approximate, or substitute the official crest.
- Do not use unapproved stock imagery as if it depicts the club.
- Respect image licensing, attribution, and supplied usage constraints.

See `docs/DESIGN-SYSTEM.md`.

## 5. Engineering principles

- Prefer small, focused, reusable components.
- Separate content/data access, domain logic, and presentation.
- Keep business rules out of Astro UI components.
- Use stable, human-readable slugs where appropriate and stable IDs for structured entities.
- Validate external/content data at build time.
- Avoid duplicated sources of truth. Derived values must be calculated from canonical source data.
- Use accessible semantic HTML, keyboard-operable controls, visible focus states, and appropriate colour contrast.
- Optimise images and avoid unnecessary client-side JavaScript.
- Add dependencies only when they provide clear value; explain material additions.
- Avoid speculative abstractions and premature generalisation.

## 6. Data integrity and factual accuracy

- Never fabricate facts or populate production content with illustrative data.
- Mark sample data clearly and keep it out of production builds.
- For football data, source records under `src/data/football/` are canonical inputs; generated standings/statistics/API files are outputs and must never be manually edited.
- Validate JSON syntax, schemas, IDs, references, dates, match status/score consistency, and competition rules.
- Preserve provenance for historical results and externally sourced data where possible.
- Store one `teams.json` and one `competitions.json` array per season directory. Store non-Nacional games in one compact `<competition-slug>-results.json`; store each Nacional match in its own `<YYYYMMDD>-<home-slug>-vs-<away-slug>.json` file.
- Keep team IDs as numeric strings, assign Nacional FC `100`, and reuse each club's ID across seasons. Keep match IDs stable when correcting or rescheduling a match.
- Before adding data, read `docs/DATA-MODEL.md` and `docs/templates/football/README.md`. Use official sources; do not guess missing historical dates or details. Scheduled fixtures may be stored before kickoff while coverage remains `upcoming`; `resultCount` counts played matches and `matchCount` includes scheduled fixtures. Use `partial` after the first result and `complete` only when every expected match has been played and source-checked.
- Verify data in two ways: run `npm run validate:football` for structural and cross-reference checks, then compare dates, participants, scores, penalties, stages, and calculated standings against the cited official sources. A matching expected count does not prove factual accuracy.
- Run `npm run build` to inspect generated static API resources after changes. Never edit generated files under `dist/` or generated API output by hand.
- Keep season status, competition results coverage and group completeness separate. Verify knockout legs, aggregate scores and penalties against official records.
- Preserve public classification paths and football API slugs independently. After competition changes, check generated routes, widget links and canonical URLs using `docs/FOOTBALL-FEATURES.md`.
- Use `America/Manaus` as the club's local time zone. Store timestamps with explicit offsets or a clearly documented UTC convention. Never rely on a visitor's browser timezone to define fixture time.

See `docs/DATA-MODEL.md`.
For the season update checklist, API routes, and website integration guidance, see `docs/templates/football/README.md` and `docs/FOOTBALL-FEATURES.md`.

## 7. Workflow and Git safety

- Continue development and preview work on `dev`. Merging into `master` automatically deploys to production at `nacionalfc.com.br`. Keep `master` unchanged until the Tech Lead explicitly approves the public release.
- Do not commit, push, tag, merge, deploy, publish, or rewrite Git history unless explicitly requested.
- Do not discard, reset, or overwrite user changes.
- Keep changes limited to the task.
- For substantial work, first provide a short implementation plan and list assumptions.
- After implementation, run relevant formatting, linting, type checks, tests, data validation, and production build commands that are available in the repository.
- Do not claim a check passed unless it was actually executed and its result observed.
- If a command cannot be run, state why.
- Do not modify secrets, deployment credentials, repository permissions, or production settings without explicit approval.

## 8. Definition of done

A task is complete only when:
- The requested behaviour is implemented within the agreed scope.
- Relevant responsive states are considered.
- Accessibility and SEO implications are addressed where applicable.
- Validation/build/tests have been run where available.
- No fabricated club facts or unapproved brand assets have been introduced.
- Documentation is updated when architecture, commands, schemas, or workflows change.
- The final report lists files changed, checks run and results, known limitations, and any decisions needed from the Tech Lead.

## Astro Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Astro Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
