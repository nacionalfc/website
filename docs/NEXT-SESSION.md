# Nacional FC session handoff

Read AGENTS.md, [the team guide](CODEX-TEAM.md) and [football behaviour](FOOTBALL-FEATURES.md). Inspect Git status and recent commits. Keep changes bounded to the assignment given by the Tech Lead. This handoff records priorities and proposals. It grants no publishing, deployment or Git permissions.

## Next actions before production

The read-only audit is complete. Start with the first unresolved action within the Tech Lead's requested scope. Check the current branch, working tree and commits against the baseline before relying on these findings. Work on `dev` or the assigned feature branch. **Merging into `master` automatically deploys to nacionalfc.com.br.** Leave commits and release decisions to the Tech Lead.

### Suggested opening prompt

> Read AGENTS.md and docs/NEXT-SESSION.md. Start with the institutional content review using the news-editor role. Compare the current Institucional and Presidência drafts with approved material. Return proposed Brazilian Portuguese edits, sources, missing information and decisions for the Tech Lead. Keep drafts unpublished and wait for review before applying edits.

### Audit baseline — 17 December 2026

Candidate `9b32d5d` on `dev` matched the local `origin/dev` reference. All three [editorial phases](EDITORIAL-PLAN.md) were merged. This evidence applies to that commit, not to subsequent builds or the hosted deployment.

- All five commands in the [release checklist](#production-release-checklist) passed. There were 19 unit tests, two built-output tests and 66 parseable football JSON resources. These checks do not independently verify match facts.
- The local dev preview generated 29 HTML pages and production generated 14. Production excluded draft articles and pages. Both Posts were drafts, leaving Notícias and RSS empty. The club, roster and history pages were absent from public navigation.
- Internal page and asset references resolved. Sitemap destinations matched canonical URLs and Open Graph URLs agreed. No production page supplied a sharing image.
- Chrome checks at 360, 768 and 1440px found no horizontal overflow. The mobile menu opened by keyboard. Full keyboard, touch, contrast and screen-reader review remains open.
- Pages CMS Post creation and featured-image upload were reported working. Hosted preview identity, access controls, deployment settings and rollback readiness were unverified. An empty GitHub status list does not establish a successful deployment.

### 1. Prepare launch content — high priority

- [ ] **News editor and Tech Lead** — Review [Institucional](../src/content/pages/clube/institucional.md). Obtain approved club copy and documents. Replace placeholder text and complete or omit empty statutes and assembly sections.
- [ ] **News editor and Tech Lead** — Verify the leadership, dates and sporting claims in [Presidência](../src/content/pages/clube/presidencia.md). Review Brazilian Portuguese usage. Complete the unfinished historical link only if its destination is public, otherwise omit it. Record source and approval gaps. Keep unapproved material in draft.
- [ ] **Tech Lead** — Approve each page for publication or explicitly accept its deferral. Decide separately on the retrospective and Luan Carlos Posts. If both remain drafts, choose whether to retain the empty Notícias view or temporarily hide its menu entry. News is optional for launch.
- [ ] **Club and Tech Lead** — Verify Instagram, Facebook and X independently. Check the [footer destinations](../src/data/social-links.ts) and Twitter metadata in the [layout](../src/layouts/Layout.astro). Correct or omit unconfirmed accounts. Add contact details only when supplied and approved.

### 2. Protect unpublished material — high priority

- [ ] **Reviewer and Tech Lead** — Inventory `public/images/editorial/` against approved usage, credits and embargoes. The production build includes draft media such as `/images/editorial/posts/treinador-luan-carlos-16x9.webp`. Confirm permission for public access or move restricted originals outside public output and resolve affected references before rebuilding. Check the generated assets as well as HTML.
- [ ] **Tech Lead and web developer** — Verify preview access and indexing protection on the hosted response. The repository allows crawling and has no preview-specific noindex directive. If needed, implement preview-only noindex after approval and verify production remains indexable. Restrict access separately for confidential material. Noindex does not provide privacy.

### 3. Finish launch presentation — medium priority

- [ ] **Web designer and Tech Lead** — Obtain an approved 1200 × 630 default sharing image and alternative text. After approval, have the web developer add a fallback while preserving article-specific images. Verify absolute Open Graph and Twitter image URLs.
- [ ] **News editor and Tech Lead** — Check the Christmas and New Year message in [HomeHero](../src/components/home/HomeHero.astro) against the intended launch date. Agree on replacement copy and changeover date.
- [ ] **Tech Lead** — Confirm whether analytics is enabled through hosting, approved for launch or deferred. Avoid duplicate tracking. Record the decision.

### 4. Confirm deployment and recovery — critical release gate

- [ ] **Tech Lead and reviewer** — Follow [Operations](OPERATIONS.md#preview-and-production-publishing). Confirm the connected repository, watched branches, build command, output directory, preview environment and production draft exclusion in Cloudflare. Resolve the documented Pages versus Workers Static Assets configuration discrepancy before changing deployment configuration.
- [ ] **Tech Lead** — Record the hosted preview URL and commit, candidate commit, last known good production deployment identifier, rollback steps and responsible operator. Compare the hosted preview with the exact candidate. Keep missing access or evidence marked as pending. Do not push merely to refresh a preview.
- [ ] **Reviewer and web designer** — Repeat the checklist below after approved changes. Report findings by severity with affected paths, evidence, impact and proposed correction. Keep unverified checks separate. Return to the Tech Lead for acceptance before release.

### Session handoff

For each completed action, record the date, candidate SHA, reviewer, evidence and any Tech Lead decision beside the item. Leave unresolved items unchecked with the next owner and missing input. Never record credentials. Keep football maintenance independent of editorial changes and follow [football behaviour](FOOTBALL-FEATURES.md).

## Production release checklist

Repeat these checks on the final candidate after approved changes. The unchecked boxes below refer to final acceptance. Follow [Operations](OPERATIONS.md#checks-and-production-build) for commands. Compare draft-enabled preview with a fresh production build, then run built-output tests against production.

Review the homepage, Calendário, Resultados, Classificação, Notícias, archives and available content pages at 360, 768 and 1440px. Check touch and keyboard navigation, focus, contrast, screen-reader labels, overflow, sidebar stacking, crests, tables and empty states. Check public links, canonical and social metadata, sitemap, robots, RSS, draft assets, classification shortcuts and representative API responses.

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

## After launch — Resultados proposal

Use the web-developer role and `$nacional-astro-change` to prepare a bounded proposal for Tech Lead approval before changing the interface. Use Classificação as the navigation reference and request a design review when a layout is available.

Propose the following behaviour for supporters browsing historical seasons.

- Generate static season pages such as `/resultados/2026/`. Let `/resultados/` display the latest season with played Nacional matches. Include only seasons with results in the selector. Preserve a clear empty state if none exist.
- Use “Todas” for the whole season and link to individual competitions using the same short segments as Classificação. Changing seasons opens all competitions. Give each dedicated page its own canonical URL and sitemap entry. Keep the root shortcut canonical to the default season.
- Derive the summary and list from the same filtered set of played Nacional matches. Count each leg separately. Show J, V, E, D, GP, GC and SG from Nacional’s perspective. A shootout changes progression only. Retain the match score when counting wins, draws and losses.
- Preserve reverse chronological order, Manaus month headings, match crests, shootout details and official references. Resolve teams by season. Never include compact opponent-only rows in Nacional’s summary.
- Check 42 games in 2026, split into 13 Amazonense, 20 Série D, eight Copa Norte and one Copa do Brasil. Verify totals against visible rows and check direct links, browser history and keyboard navigation. Review Calendário separately after acceptance.

## Deferred work

Defer individual reports, player statistics, events, lineups, advanced archive statistics and nationwide coverage. Keep the approved static architecture. Report changed files, checks, limitations and decisions after each assignment. Leave acceptance and commits to the Tech Lead.
