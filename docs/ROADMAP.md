# Delivery Roadmap

## Guiding principle

Launch a polished, useful institutional and editorial website first. Add sports-management features in later increments as the season and operational needs require them.

The phases below are proposed delivery slices, not fixed dates. The Tech Lead controls sequencing and acceptance.

## Phase 0 — Repository and project setup

### Work
- Create GitHub repository and local working copy.
- Initialise Astro with strict TypeScript and minimal starter.
- Commit package lockfile.
- Add `AGENTS.md` and project documentation.
- Add supplied brand assets and document their usage.
- Establish formatting/type-check/build commands.
- Configure basic GitHub Actions checks.
- Connect Cloudflare Pages preview/production deployment when ready.

### Acceptance
- Clean install works.
- Local development server runs.
- Production build succeeds.
- CI runs on pull requests.
- No unapproved framework or dependency is introduced.

## Phase 1 — Design foundation

### Work
- Translate supplied brand guidelines into design tokens.
- Establish typography, spacing, containers, and responsive rules.
- Implement base layout, header, navigation, and footer.
- Implement shared buttons, links, section headings, and image patterns.
- Establish metadata and SEO primitives.

### Acceptance
- Visual identity matches supplied materials.
- Header/navigation works across mobile, tablet, and desktop.
- Keyboard navigation and focus states work.
- No horizontal overflow.
- Components are reusable without over-abstraction.

## Phase 2 — MVP content and pages

### Work
- Configure Astro content collections for news and fixed pages.
- Configure Pages CMS collections and media handling.
- Build homepage.
- Build news index and article template.
- Build institutional page template and agreed initial pages.
- Add contact/social details once approved.
- Add sitemap, robots, canonical URLs, and social metadata.

### Acceptance
- Editors can maintain agreed content through Pages CMS.
- Content schema validation works.
- New/updated editorial content triggers a successful deployment.
- All initial pages render correctly.
- No fabricated facts or placeholder content remains in production.
- Club representative approves content and visual identity.

## Phase 3 — Launch readiness

### Work
- Accessibility review.
- Responsive visual review.
- Performance and image optimisation.
- SEO and social preview validation.
- Analytics configuration if approved.
- Domain and redirect configuration.
- Production deployment verification.
- Editorial handover/documentation.

### Acceptance
- Production URL and domain work.
- HTTPS and redirects are correct.
- Main user journeys work.
- Build/deployment can be repeated.
- Editorial team understands publishing workflow.
- Launch approval is obtained.

## Phase 4 — Football data foundation (implemented)

### Work
- Maintain season-scoped source records and stable IDs under `src/data/football/`.
- Validate schemas, references, filenames, duplicate results, and declared match counts with `npm run validate:football`.
- Combine Nacional match records and compact opponent results through `src/lib/football.ts`.
- Generate standings and versioned static JSON endpoints during the Astro build.
- Document data entry, factual source review, and website consumption in `docs/DATA-MODEL.md`, `docs/templates/football/README.md`, and `docs/FOOTBALL-FEATURES.md`.

### Acceptance
- Invalid data fails validation and the production build.
- Referential integrity is checked.
- Canonical data is distinct from generated output.
- No actual match data is fabricated.
- Historical corrections and provenance are supported.

## Phase 5 — Football pages and widgets

See `docs/FOOTBALL-FEATURES.md` for the current implementation handoff, data access interfaces, coverage behavior, and acceptance checks.

### Work
- Build fixtures and results presentation from the combined competition results.
- Build competition standings from derived group tables.
- Add reusable fixtures/results/standings widgets as approved.
- Consider individual match report pages in a separate scope; match detail JSON alone is not a report page.

### Acceptance
- Results and standings match verified source records and competition rules.
- Partial result coverage is clear and never presented as a final table.
- Pages and widgets work at mobile and desktop widths and are keyboard accessible.
- Derived statistics are reproducible and no unsupported facts are displayed.

## Later sports features

### Work
- Player profiles and derived statistics.
- Match events and lineups if the data-entry process is agreed.

### Acceptance
- Player statistics are derived from verified source data.
- Features remain responsive, accessible, and within the approved data model.

## Ongoing quality gates

For every phase:
- Review the diff.
- Run relevant checks.
- Test responsive states.
- Validate accessibility implications.
- Update documentation when decisions change.
- Obtain Tech Lead acceptance before merging/publishing.
