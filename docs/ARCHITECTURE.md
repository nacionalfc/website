# Architecture — Nacional FC Website

## 1. Architecture summary

The public website is a statically generated Astro application.

| Concern | Choice |
|---|---|
| Framework | Astro |
| Language | TypeScript, strict mode |
| Rendering | Static Site Generation (SSG) |
| Editorial CMS | Pages CMS |
| Editorial formats | Markdown with structured frontmatter |
| Football source data | Season-scoped JSON files under `src/data/football/` |
| Validation | Zod / Astro content schemas and custom cross-reference validation |
| Source control | GitHub |
| Hosting | Cloudflare Pages |
| Database | None in the initial architecture |
| Runtime backend | None in the initial architecture |

The exact Astro, Pages CMS, Node.js, and deployment versions should be selected and recorded when the repository is initialised. Prefer supported stable releases and commit the package lockfile.

## 2. High-level flow

### Editorial content
1. An authorised editor signs in to Pages CMS.
2. The editor creates or updates Markdown content and uploads approved media.
3. Pages CMS commits changes to the configured GitHub branch.
4. GitHub/Cloudflare Pages triggers a build.
5. Astro validates content and generates static pages.
6. Cloudflare Pages publishes the new deployment.

A content change becomes public after a successful deployment; this is not a live database-backed publishing model.

### Football data and static API
1. An authorised technical maintainer or automation updates JSON source records in Git.
2. `npm run validate:football` checks schemas, identifiers, relationships, file names, duplicate results, and declared match counts.
3. Astro imports canonical data through `src/lib/football.ts`; domain functions combine match summaries and calculate standings at build time.
4. Astro generates pages and versioned static JSON endpoints under `/api/v1/football/`.
5. The build writes Cloudflare Pages cache rules for football API resources; Cloudflare Pages publishes the static output.

## 3. Repository organisation

The following is a target structure, not a requirement to create every directory immediately. Keep the actual repository lean and introduce directories when needed.

```text
website/
├── .github/
│   └── workflows/
├── docs/
├── public/
│   ├── brand/
│   └── images/
├── scripts/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── news/
│   │   ├── pages/
│   │   └── ui/
│   ├── content/
│   │   ├── posts/<year>/
│   │   ├── categories/
│   │   ├── tags/
│   │   ├── authors/
│   │   └── pages/
│   ├── data/
│   │   └── football/        # canonical season-scoped source data
│   ├── domain/
│   │   └── football/        # add only if domain logic needs its own module
│   ├── layouts/
│   ├── pages/
│   └── styles/
├── .pages.yml
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

Do not put all code in a single component. Avoid creating empty folders for speculative features.

## 4. Separation of concerns

- `src/content/`: editorial content managed through Astro content collections and Pages CMS.
- `src/data/`: canonical structured data, including the season-scoped football JSON records.
- `src/domain/`: domain rules and calculations independent of UI.
- `src/components/`: reusable presentation components.
- `src/layouts/`: page-level composition and shared document structure.
- `src/pages/`: route definitions and page composition.
- `src/styles/`: design tokens, global styles, typography, and component-level styling where appropriate.
- `scripts/`: validation, imports, and generation tasks that run outside the browser.

Astro pages/components may call domain functions at build time. Domain calculations must not be embedded in markup components.

## 5. Astro content

Use Astro Content Collections for editorial content where appropriate. Define explicit schemas and validate frontmatter. News and institutional content should use Markdown/MDX only if there is a demonstrated need for MDX components; prefer Markdown for ordinary editorial writing.

Initial collections:
- `posts` with `categories`, `tags` and `authors`
- `pages` for fixed site pages, including institutional pages.

Player profiles may later be a collection or structured records, but this should be decided when that feature is scoped. Do not prematurely commit to a CMS editing model for sports data.

## 6. Pages CMS

Pages CMS edits repository files through GitHub. It is not a relational database and should not be treated as one.

The `.pages.yml` configuration must:
- Match the actual directory and file conventions.
- Expose only fields that editors should maintain.
- Provide required fields and sensible defaults.
- Configure media paths consistently with Astro's public asset paths.
- Avoid asking editors to enter derived values.
- Be validated against current Pages CMS documentation and actual UI behaviour before acceptance.

The `pages` collection allows subfolders so institutional Markdown files can be organised under route prefixes such as `clube/` and `historia/`. Page IDs preserve those relative paths, and Astro's catch-all editorial route emits matching nested URLs. Posts use year folders and filename slugs. The editorial module validates references, derives category permalinks and selects current or archived posts during the build. Editorial layouts consume football widgets. Football domain logic and widgets never query Posts. The shared build can still fail on invalid editorial input.

The publishing decision is to commit editorial changes directly to the production branch. Pages CMS reads configuration per branch, so editors must select the production branch when working in the CMS; `.pages.yml` does not redirect writes to another branch. Confirm the production branch name and GitHub App access when connecting the repository. Do not assume GitHub permissions map perfectly to CMS roles.

New post and page entries default to draft status. Local development and Cloudflare Workers Builds for the `dev` branch show drafts; production builds filter them out. The preview layout displays a banner to identify its illustrative content. The frontmatter schema and CMS fields are documented in `docs/DATA-MODEL.md` and configured in `src/content.config.ts` and `.pages.yml`.

## 7. Styling and UI

Build an original design system using the official club identity. Use semantic HTML and reusable Astro components. The choice of CSS approach should be made during foundation work; avoid adding a framework solely by habit.

Keep JavaScript islands limited to genuinely interactive elements. Ordinary navigation, articles, and content should be statically rendered.

## 8. Football data and static JSON resources

Football records are canonical JSON files under `src/data/football/`, grouped into a season directory. Each season has team and competition arrays, compact non-Nacional results per competition, and one full record per Nacional match. See `docs/DATA-MODEL.md` and `docs/templates/football/README.md` for the file format and update process.

The website uses `src/lib/football.ts` functions during static generation. It should not fetch one record per row in the browser. The public, versioned static JSON endpoints serve external consumers and client-side features that need a data request. They are generated build artifacts, not a live API or a second source of truth.

Available endpoints are listed in `docs/DATA-MODEL.md`. Results feeds combine compact opponent results with Nacional records; only Nacional records have individual detail endpoints. Standings are derived from played group-stage matches. Consumers must account for the response's coverage status before presenting a table as final.

## 9. Deployment and environments

- Local development: Astro dev server.
- Pull request/preview: use hosting preview deployments where configured.
- Production: Cloudflare Pages connected to the GitHub repository.
- Production build must be reproducible from the committed source and lockfile.
- Store secrets only in the hosting provider's secret/environment configuration; never commit them.
- Configure the production domain, redirects, headers, and caching deliberately.

## 10. Quality attributes

### Performance
- Optimise and appropriately size images.
- Use modern image formats where supported.
- Avoid unnecessary client JavaScript and third-party scripts.
- Use static generation and caching.
- Prevent layout shifts by reserving image dimensions/aspect ratios.

### Accessibility
- Semantic landmarks and heading hierarchy.
- Keyboard-operable navigation and controls.
- Visible focus indicators.
- Appropriate accessible names and alternative text.
- Sufficient colour contrast.
- Respect reduced-motion preferences.

### SEO
- Unique page titles and descriptions.
- Canonical URLs.
- Open Graph and social metadata.
- Sitemap and robots configuration.
- Structured data only where accurate and appropriate.
- Descriptive, stable URLs.

The configured `site` URL in `astro.config.mjs` is the canonical host. The shared layout emits canonical and Open Graph/Twitter metadata. Article and fixed-page images are used as social preview images only when supplied in approved editorial content. `sitemap.xml` and `robots.txt` are generated as static endpoints from public routes and the configured site URL. Provisional social profile links are centralized in `src/data/social-links.ts` and should be verified before launch.

### Classification routes

Astro generates one HTML page per competition at `/classificacao/{season}/{competition}/` through `src/pages/classificacao/[...path].astro`. The root and season shortcuts render the default competition directly. All three views use the dedicated competition URL for canonical and Open Graph metadata. Only dedicated competition pages appear in the classification portion of the sitemap.

`src/lib/classification.ts` supplies the route segments and labels used by the page, sitemap and widget. It removes the trailing season suffix and applies public aliases. For example, `brasileirao-serie-d-2026` remains the API slug while the public page uses `/classificacao/2026/serie-d/`. Duplicate segments within a season fail the build.

## 11. Architecture decision process

Any material change to framework, rendering mode, CMS, hosting, persistence, or data contracts requires Tech Lead approval. Record significant approved changes in this document or a dedicated Architecture Decision Record under `docs/decisions/`.
