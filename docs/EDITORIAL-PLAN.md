# Nacional FC editorial Posts implementation plan

**Status** Phases 1 and 2 merged into dev. Phase 3 in review on `feature/editorial-enhancements`.

Use Astro content collections, Markdown, Pages CMS and static generation. Keep the existing Páginas workflow. Follow [Architecture](ARCHITECTURE.md), [Data model](DATA-MODEL.md) and [Design system](DESIGN-SYSTEM.md). The decisions below guide the migration from the current flat news collection.

## Phase 1 — Editorial foundation before launch

Work on `feature/editorial-foundation` from `dev`. Reuse the current article and listing designs.

### Content and editor

1. Fix the current build failure. The retrospective draft references an existing JPEG but omits `featuredImageAlt`. Verify descriptive text against the image. Allow explicit empty alt text for decorative images only. Move the misplaced rich-text media options from the alt field to the body field. Verify image selection, replacement, removal and saving in Pages CMS.
2. Configure Posts, Categories, Tags and Authors as separate collections. Start with Notícias and ASCOM. Use stable filename identifiers for references. Require one category, allow multiple optional tags and default the byline to ASCOM. Preserve known attribution when contributors leave. Support optional category descriptions, sidebar order and visibility.
3. Organise content by original publication year.

```text
src/content/
  posts/2026/retrospectiva-2026.md
  categories/noticias.md
  tags/
  authors/ascom.md
  pages/
public/images/editorial/posts/2026/
```

4. Enable nested Posts and test the Pages CMS filename template `/{year}/{primary}.md` with backdated entries and drafts crossing New Year. Check the directory against the Manaus publication year. If creation year is used, document how to place files in the correct year before publication. Keep existing media URLs working.
5. Preserve title, summary, Markdown body, publication and optional update dates, draft default, featured image and alt text. Add optional caption and credit. Support explicit Manaus publication times and verify CMS timezone handling. Preserve legacy date-only values without inventing times.
6. Migrate the retrospective as a draft in Notícias. Derive the public slug from the filename alone. Generate `/{category}/YYYY/MM/{slug}/` using publication date. Preserve `/noticias/2026/12/retrospectiva-2026/`. Check references, duplicate URLs and collisions with fixed routes, static pages, football, API, tag and archive paths. Plan redirects before changing published paths.

### Presentation and lifecycle

- Keep Notícias linked to `/noticias/`. Adapt the existing horizontal feed and article template to show taxonomy and attribution. Keep football widgets first.
- Make the homepage section reusable with category, heading and limit parameters. Show up to three current Notícias posts, newest first. Hide the section when empty. Keep the category page accessible with an empty state and archive link.
- At the first build on or after the 12-month publication anniversary in Manaus, remove the Post from current feeds. Provide a basic listing at `/arquivo/` and a discreet “Publicação do arquivo” label. Keep the original file, URL and sitemap entry. Never transfer or delete files automatically. Football season dates have no effect on editorial visibility.
- Keep production drafts private. Verify draft previews locally and on the configured dev preview. Check the target branch before CMS tests. Preserve canonical and social metadata. Update architecture, data model and editorial workflow documentation.

## Phase 2 — Editorial templates and archives

### Phase 2A — Archive routes and listings

- Share one archive layout across category, tag and date views. Use horizontal thumbnails, headlines, dates and excerpts, with text-only rows when images are absent. Show ten entries per page with numbered links under `/pagina/2/`. Stack the sidebar below content on mobile.
- Expand `/arquivo/` into a year and month directory with counts. Generate `/arquivo/YYYY/`, `/arquivo/YYYY/MM/`, equivalent category date paths and `/tag/{slug}/`. Date and tag archives include all published ages. Skip empty periods and tags. Omit a general Posts index.
- Add breadcrumbs and link article tags to their archives. Category directories show all publication years below the current feed.

### Phase 2B — Editorial navigation

- Add editorial sidebar widgets for categories, archives and recent Posts after the existing football widgets. Keep current football context clear on old articles.
- Add previous and next links and up to three related Posts. Prefer shared tags, then category, then recency. Exclude the current Post and hide empty sections.

## Phase 3 — Distribution and enhancements

Create `feature/editorial-enhancements` from updated `dev` after Phase 2 acceptance and merge.

- Generate category RSS feeds at `/{category}/feed.xml`, article and breadcrumb JSON-LD, author archives and enhanced taxonomy views.
- Extend reusable editorial sections. Evaluate static search and a specialised Memória presentation using the same Posts and taxonomy model. Coordinate future transfers with the [Memória plan](MEMORIA-PLAN.md).
- Defer scheduling, sticky posts and advanced editorial workflows until separately approved.

### Phase 3 decisions

- Defer static search while category, author and date navigation cover the small collection. When volume warrants it, pilot a post-build index of published article bodies only. Check Portuguese accents, duplicate results, mobile payload and draft exclusion before adding a search dependency.
- Use the existing Posts model for Memória. Keep the homepage scoped to Notícias. A specialised view grouped by historical subject remains a future option. Follow the separate [Memória plan](MEMORIA-PLAN.md) for archival transfers, undated material and historical football records.

## Memória republications

The pilot on dev includes two unpublished posts by Maneca, [Parabéns Nacional](../src/content/posts/2010/parabens-nacional.md) and [O surgimento da camisa azul do Nacional](../src/content/posts/2010/camisa-azul.md).

1. Use the original publication date for `publishedAt` and the year folder. Choose a short, stable slug. Reference `src/content/categories/memoria.md` and the original author explicitly so the byline does not default to ASCOM. Add relevant tags when available.
2. Keep the author's wording and punctuation intact. Separate the **Nota da redação**, original text and **Sobre a publicação original**. Link the original title, identify the source and date, and credit editorial additions. Explain period-specific figures where needed. Attribute later comments separately with a direct link and date.
3. Record evidence and open questions in [Clube context](CLUB-CONTEXT.md) when reusing a recollection in institutional copy. Attribute the account and check historical claims independently before presenting them as established facts.
4. Keep `draft: true` pending editorial and republication clearance. Local and hosted dev previews can show drafts. Confirm rights before sharing externally, including through a dev deployment.
5. Check older posts through the category year archive and author page. Drafts stay out of RSS. Production omits the Memória category and feed while it has no published posts. Check that institutional links have a published destination before releasing the referring page.

## Acceptance and release for every phase

Editorial templates may compose existing football widgets. Keep [football](FOOTBALL-FEATURES.md) data, calculations, pages, API contracts and widgets independent of Posts. Retain the single Astro build. Editorial validation errors can still block deployment of football updates.

Run the applicable checks and record results and blockers.

```sh
npm run check
npm test
npm run validate:football
npm run build
npm run test:built
```

- Verify CMS authoring, taxonomy integrity, stable links, archive boundaries, empty and draft-only collections and production filtering. Check the homepage with mixed categories.
- Compare football routes, canonical links, widgets and generated API content against the baseline, including with zero published Posts.
- Review keyboard use, focus, image alternatives and layouts at 360px, 768px and 1440px.
- Obtain Tech Lead acceptance before each merge into dev. Leave commits to the human developer. Production release requires separate approval.
