# Nacional FC session handoff

Read AGENTS.md, [the team guide](CODEX-TEAM.md) and [football behaviour](FOOTBALL-FEATURES.md). Inspect Git status and recent commits. Keep changes bounded to the assignment given by the Tech Lead. This handoff records priorities and proposals. It grants no publishing, deployment or Git permissions.

## Starting point

The 2026 records include 42 Nacional matches, complete Amazonense coverage, Série D group A1 and Copa Norte group A, plus Nacional’s knockout campaigns. Preserve the difference between group completeness and competition coverage. Amazonense 2027 uses returning clubs’ 2026 finishing order followed by Fast Clube until the first played group match. Verify current data before assuming a season is still upcoming.

The football regression suite is in place. Follow [Operations](OPERATIONS.md) for commands. Keep hypothetical scores in tests. Keep public classification links, canonical metadata, API slugs, sidebar widgets and the existing Manaus time convention stable.

## Next assignment — Resultados proposal

Suggested opening prompt for the next session:

> Use the web-developer role and the nacional-astro-change workflow to review Resultados. Prepare a bounded proposal for Tech Lead approval before changing the interface. Use the existing Classificação navigation as the reference. Ask for a web-designer review when a layout is available.

Propose the following behaviour for supporters browsing historical seasons.

- Generate static season pages such as `/resultados/2026/`. Let `/resultados/` display the latest season with played Nacional matches. Include only seasons with results in the selector. Preserve a clear empty state if none exist.
- Use “Todas” for the whole season and link to individual competitions using the same short segments as Classificação. Changing seasons opens all competitions. Give each dedicated page its own canonical URL and sitemap entry. Keep the root shortcut canonical to the default season.
- Derive the summary and list from the same filtered set of played Nacional matches. Count each leg separately. Show J, V, E, D, GP, GC and SG from Nacional’s perspective. A shootout changes progression only. Retain the match score when counting wins, draws and losses.
- Preserve reverse chronological order, Manaus month headings, match crests, shootout details and official references. Resolve teams by season. Never include compact opponent-only rows in Nacional’s summary.
- Check 42 games in 2026, split into 13 Amazonense, 20 Série D, eight Copa Norte and one Copa do Brasil. Verify totals against visible rows and check direct links, browser history and keyboard navigation. Review Calendário separately after acceptance.

## Following assignments

1. Have the web-designer and reviewer perform a read-only audit using nacional-design-review and nacional-release-review. Cover the homepage, calendar, results, standings, news and available content pages at 360, 768 and 1440px. Report severity, locations and screenshot evidence for overflow, crest sizing, focus, contrast, keyboard access, metadata and broken links. Identify any blocked checks.
2. Review Institucional and Presidência drafts. List missing approved text, contacts and assets. Use the history-research-editor role and [history plan](MEMORIA-PLAN.md) for archive work separately. Roster pages await authoritative material. News staffing does not block launch.
3. Use nacional-project-operations to review Pages CMS, GitHub previews, production build settings, analytics approval and launch checks against [the roadmap](ROADMAP.md). Resolve the Cloudflare Pages and Workers Static Assets configuration discrepancy with the Tech Lead before changing hosting or deploying.

Defer individual reports, player statistics, events, lineups, advanced archive statistics and nationwide coverage. Keep the approved static architecture. Report changed files, checks, limitations and decisions after each assignment. Leave acceptance and commits to the Tech Lead.
