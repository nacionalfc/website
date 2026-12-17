# Nacional FC session handoff

Read AGENTS.md, [the team guide](CODEX-TEAM.md) and [football behaviour](FOOTBALL-FEATURES.md). Inspect Git status and recent commits. Keep changes bounded to the assignment given by the Tech Lead. This handoff records priorities and proposals. It grants no publishing, deployment or Git permissions.

## Starting point

The 2026 records include 42 Nacional matches, complete Amazonense coverage, Série D group A1 and Copa Norte group A, plus Nacional’s knockout campaigns. Preserve the difference between group completeness and competition coverage. Amazonense 2027 uses returning clubs’ 2026 finishing order followed by Fast Clube until the first played group match. Verify current data before assuming a season is still upcoming.

The football regression suite is in place. Follow [Operations](OPERATIONS.md) for commands. Keep hypothetical scores in tests. Keep public classification links, canonical metadata, API slugs, sidebar widgets and the existing Manaus time convention stable.

## Next assignment — read-only production readiness audit

**Merging into `master` automatically deploys to `nacionalfc.com.br`.** Continue on `dev`. Leave `master` unchanged until the Tech Lead explicitly approves the public release.

### Opening prompt

> Read AGENTS.md and docs/NEXT-SESSION.md. The football features and regression suite are in place. Start with a read-only production readiness audit using the web-designer and reviewer agents. Assess the site as a first-time visitor and report release blockers in priority order. Compare the development preview with the production build. Keep master unchanged because merging deploys to nacionalfc.com.br. Wait for my review before implementing fixes or starting Resultados.

### Audit instructions

- **Web designer** — Use `$nacional-design-review` on the homepage, Calendário, Resultados, Classificação, Notícias and available content pages at 360, 768 and 1440px. Check touch and keyboard navigation, focus, contrast, overflow, mobile stacking, crests, tables, widgets and empty states. Capture screenshots where possible.
- **Reviewer** — Use `$nacional-release-review` to inspect the candidate diff and run the checks below. Inspect generated HTML and API responses, internal links, canonical URLs, social metadata, sitemap and robots configuration. Flag placeholders, unfinished pages, exposed drafts, missing institutional content and unverified contact or social links.
- **Deployment review** — Follow [Operations](OPERATIONS.md#preview-and-production-publishing). Compare local, remote and preview commits. Check production settings, Pages CMS, analytics approval and rollback readiness. Record any access gaps. Do not push to refresh a stale preview or change hosting settings during the audit.

Deliver a release recommendation with findings ordered by severity. Use **Critical** for release blockers, **High** for issues to resolve before release, **Medium** for recommended improvements and **Low** for optional refinements. Include affected URLs or files, evidence, visitor impact and a proposed correction for each finding. Separate blocked checks from confirmed defects. Stop for Tech Lead review.

## After the audit — Resultados proposal

Use the web-developer role and `$nacional-astro-change` to prepare a bounded proposal for Tech Lead approval before changing the interface. Use Classificação as the navigation reference and request a design review when a layout is available.

Propose the following behaviour for supporters browsing historical seasons.

- Generate static season pages such as `/resultados/2026/`. Let `/resultados/` display the latest season with played Nacional matches. Include only seasons with results in the selector. Preserve a clear empty state if none exist.
- Use “Todas” for the whole season and link to individual competitions using the same short segments as Classificação. Changing seasons opens all competitions. Give each dedicated page its own canonical URL and sitemap entry. Keep the root shortcut canonical to the default season.
- Derive the summary and list from the same filtered set of played Nacional matches. Count each leg separately. Show J, V, E, D, GP, GC and SG from Nacional’s perspective. A shootout changes progression only. Retain the match score when counting wins, draws and losses.
- Preserve reverse chronological order, Manaus month headings, match crests, shootout details and official references. Resolve teams by season. Never include compact opponent-only rows in Nacional’s summary.
- Check 42 games in 2026, split into 13 Amazonense, 20 Série D, eight Copa Norte and one Copa do Brasil. Verify totals against visible rows and check direct links, browser history and keyboard navigation. Review Calendário separately after acceptance.

## Minimum launch content

Review Institucional and Presidência drafts. List missing approved text, contacts and assets. Keep the [history plan](MEMORIA-PLAN.md) separate from launch. Authoritative roster content and news staffing can follow later.

## Production release checklist

Repeat these checks on the final candidate after approved changes. Record the commit and evidence for each check.

- [ ] Critical and high findings resolved or explicitly accepted by the Tech Lead.
- [ ] Public content and branding approved. No placeholders or unintended drafts in production output.
- [ ] Responsive layouts, keyboard access and accessibility reviewed.
- [ ] SEO, social metadata and public links verified.
- [ ] Development preview matches the candidate and has been accepted.
- [ ] `npm test` passes.
- [ ] `npm run validate:football` passes.
- [ ] `npm run check` passes.
- [ ] `npm run build` passes.
- [ ] `npm run test:built` passes against that build.
- [ ] Deployment and rollback procedures confirmed.
- [ ] Tech Lead explicitly approves the production release.

Follow the [release procedure](OPERATIONS.md#release-procedure) for post-merge verification.

## Deferred work

Defer individual reports, player statistics, events, lineups, advanced archive statistics and nationwide coverage. Keep the approved static architecture. Report changed files, checks, limitations and decisions after each assignment. Leave acceptance and commits to the Tech Lead.
