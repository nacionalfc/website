# Delivery Roadmap

See the [Clube roadmap](CLUB-ROADMAP.md) for institutional content phases and page briefs.

See the [next-session handoff](NEXT-SESSION.md) for the audit findings, prioritised launch actions and final release checklist.

See the [editorial Posts implementation plan](EDITORIAL-PLAN.md) for the implemented publishing, archive and distribution features.

## Guiding principle

Launch a useful football and club-information website quickly, then evolve it through verified content and match updates. News publication is optional until editorial staffing is available.

## Current product sequence

1. Prepare approved institutional content and verify social destinations.
2. Resolve draft media permissions and preview protection. Review sharing assets, seasonal copy, contact information and analytics.
3. Confirm deployment and rollback readiness. Review the final candidate and hosted preview against the release checklist.
4. Release only with explicit Tech Lead approval. Merging into `master` automatically deploys to `nacionalfc.com.br`.
5. Revisit the Resultados proposal after launch, subject to Tech Lead prioritisation.

Maintain verified fixtures and results throughout. Player and staff pages await authoritative content. News publication can follow when editorial staffing is available.

The current site has canonical football data, calendar/results/classification routes, reusable widgets, and team crest rendering. The homepage and shared editorial layouts are implemented. The remaining release work is content approval, visual/accessibility review, operational configuration, and any issues found during acceptance.

## Visual review

Use local screenshots at 360px, 768px, and 1440px widths. Review the homepage, calendar, results, classification, the news archive, and any institutional, roster, or article pages available in the build. Check mobile stacking, tablet transitions, desktop sidebar alignment, crest sizing, keyboard use, focus visibility, contrast, and overflow. If a browser cannot produce screenshots in the current environment, report the visual review as blocked and identify the pages that still need human review.

## Delivery checkpoints

### Completed foundation

- Astro, strict TypeScript, static builds, repository guidance, and the supplied design system.
- Canonical season-scoped football data, validation, derived standings, and versioned static API output.
- Calendar, results, classification, reusable football widgets, supplied team crests, and the shared content sidebar.
- Homepage hero and content templates, with news hidden gracefully when no articles are published.

### MVP content and launch readiness

- Publish approved institutional and club information.
- Confirm Pages CMS editing and preview workflows for agreed content. News publication is not a launch blocker while no editor is available.
- Supply contact details and approve analytics configuration if these are required.
- Review SEO/social metadata, accessibility, responsive layouts, and performance.
- Confirm Cloudflare configuration and production deployment workflow with the Tech Lead; do not infer project names, credentials, or deployment commands.

### Later work

- Add player and staff pages once authoritative roster content is available.
- Add news articles when editorial staffing is available.
- Consider individual match reports, player statistics, match events, and lineups only after their source and maintenance workflows are agreed.

## Launch acceptance

- All agreed public pages contain approved content and assets; no fabricated facts or production placeholders remain.
- Calendar, results, standings, team crests, responsive widgets, and sidebars render correctly at mobile, tablet, and desktop sizes.
- Navigation and interactive controls work with keyboard and touch, with visible focus and no horizontal overflow.
- SEO/social metadata and approved analytics are configured.
- Production build and the approved deployment workflow succeed; the main user journeys work on the deployed site.
- The club's authorised representative approves branding and content.

## Ongoing quality gates

For each change, review the diff, run relevant checks, verify football facts against cited sources, inspect responsive states where possible, and update documentation when decisions change. Obtain Tech Lead acceptance before merging or publishing.
