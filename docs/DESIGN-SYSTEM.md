# Design System — Nacional FC

## 1. Design objective

Create an original, professional, responsive website for the official Nacional Futebol Clube of Manaus. WP Club Manager's Victory theme may inform sports-club information architecture, but the design must not be a literal reproduction.

The initial release focuses on Home, fixtures/results, and approved institutional information, with player and staff pages following when their content is available. The design system also supports optional news and future competition/statistics features.

## 2. Brand source of truth

The club's official visual identity and assets are supplied by the project owner.

Use the supplied:
- Official crest and logo variants.
- Royal-blue and white brand colours.
- Brand typography and font files/guidance.
- Approved photography and media.
- Clear-space, minimum-size, background, and other logo usage rules.

Do not invent official hex values. Do not redraw, approximate, recolour, distort, or replace the official crest. Do not present generic stock photography as an image of the club, its players, supporters, stadium, or history.

Keep source brand assets in a clearly documented location such as `public/brand/`, subject to the owner's asset organisation and licensing requirements.

## 3. Visual direction

- Official blue is `#173E7D`, sampled from the supplied favicon. White (`#FFFFFF`) is the secondary interface colour.
- Darker and lighter blues may support hierarchy and contrast, but should not be presented as additional official identity values.
- Use a Victory-informed, editorial-first layout: a clear club identity header, prominent navigation, a club identity hero, and recent news when available. Adapt its information hierarchy rather than copying its WordPress theme or assets.
- The current shell uses a royal-blue identity header and darker navigation band on larger screens. On mobile, use a single-row crest, short club name, and menu button; the expanded menu supports nested disclosures for page groups.
- Intended primary navigation order is Início, Notícias, Calendário, Resultados, Classificação, Elenco, Clube, and História. Keep labels and order in `src/data/navigation.ts`; Clube uses page IDs under `clube/`. The História item is currently commented out. Its content includes both the root page `historia` and nested page IDs such as `historia/presidentes`, so decide whether the root page belongs inside its dropdown before enabling it.
- Content-driven navigation links appear only when their pages are visible in the current build. Draft pages are excluded from production, so do not expose links to their unavailable routes.
- The homepage uses a club identity hero independent of news availability, with a navy-to-royal-blue gradient and an optional approved photo backdrop. It includes direct links to the calendar and results. See `docs/HOME-HERO.md` for image replacement guidance.
- The homepage has its own vertical sequence: hero, a three-column football section ordered Próximo jogo, Último resultado, Classificação, news when available, an empty sponsors placeholder, and the global footer.
- News articles, institutional pages, and roster pages use a main-content column and a shared sidebar containing Próximo jogo, Classificação, and Último resultado. On mobile, the sidebar follows the main content. Football calendar, results, and classification pages remain full-width.
- The news index uses a paginated vertical feed with the shared football sidebar. Do not add player or other unapproved sports widgets.
- Use white and neutral surfaces to support readability.
- Use blue for navigation, calls to action, selected states, and identity elements.
- Use darker/lighter blue variants only where consistent with the supplied identity and contrast requirements.
- Avoid introducing unrelated accent colours.
- Prefer strong photography, confident typography, clear spacing, and restrained decoration.
- Avoid cluttered card grids, excessive gradients, gratuitous animation, and unnecessary carousels.
- The result should feel like the club's own digital platform, not a generic theme.
- Keep crest colors and artwork unchanged; let the surrounding blue-and-white interface carry the primary club palette.

The blue and white values above are the approved digital palette for this implementation. Supporting blue shades and neutral surfaces are UI variations, not separate official brand colours.

## 4. Typography

Use official brand typography if specified and supplied. Otherwise propose a readable web-safe/hosted pairing for Tech Lead approval.

Requirements:
- Strong, compact display headings where appropriate.
- Highly readable body text.
- Comfortable line length for articles (target approximately 65–80 characters per line on desktop).
- Responsive type sizes using fluid scaling where appropriate.
- Clear hierarchy for page title, section title, metadata, captions, and body copy.
- Tabular numerals for future scores/statistics where useful.

Do not load unnecessary font weights or external font services without approval.

## 5. Layout and responsive behaviour

Use a mobile-first approach. Define breakpoints based on layout needs rather than assuming a device list. A reasonable initial test matrix:
- Small mobile: 320–374px.
- Standard mobile: 375–767px.
- Tablet: 768–1023px.
- Desktop: 1024px and above.
- Wide desktop: 1440px and above.

Requirements:
- No horizontal overflow.
- Navigation works with touch and keyboard; never rely on hover.
- Content remains readable without zooming.
- Images maintain intended aspect ratios and do not distort.
- Grids collapse appropriately.
- Touch targets are comfortably sized.
- Header/footer remain usable on narrow screens.
- Do not hide essential content on mobile.

## 6. Initial page patterns

### Home
Recommended hierarchy:
1. Global header and navigation.
2. Hero with a clear club message and links to the calendar and results.
3. Three-column football section: Próximo jogo, Último resultado, Classificação.
4. Recent news when available.
5. Sponsors section placeholder.
6. Footer and approved contact/social information.

Football widgets are build-time rendered from canonical data and should use clear empty states when the relevant records are unavailable. Keep match and standings widgets reusable for sidebars, but do not show fabricated data. Match lists and standings use the supplied team crest paths when available and a neutral placeholder when a path is empty. The deluxe crest in the global header is a distinct brand asset and must remain unchanged when adding team crests to football components.

### Classification

- Place the season selector beside the heading when space allows. Use scrollable competition links styled as tabs, with an underline and `aria-current="page"` for the selection. Keep the active link and keyboard focus visible. Omit the tabs for a single competition.
- Show one competition at a time. Label each Amazonense turn, highlight Nacional’s row and keep wide tables scrollable within their own container.
- Use `KnockoutList` with `MatchList` for dated home–away rows. Show both names and crests. Label legs “Ida” and “Volta” or a single match “Jogo único”. Keep shootouts in match order and show the aggregate below two legs with Nacional first.
- On narrow screens, stack crests above wrapping team names. Check long names such as Grêmio Novorizontino against the central score.

### News listing
- Use a two-column desktop layout: a vertical article feed and the shared football sidebar.
- Do not use a hero or featured lead treatment on this page.
- Each feed item may include a supplied image, publication date, headline, summary, and link to the full article.
- Provide crawlable pagination and collapse the sidebar below the feed on smaller screens.
- Clear empty state only if appropriate.

### Editorial navigation

- Posts and archive views use a scrolling sidebar. Keep the football group first and identify the current season context on historical content. Institutional pages retain their existing football-only sidebar.
- Follow with visible categories in CMS order and a keyboard-operable year/month directory with counts. Omit the directory widget on the global archive landing page, which already lists all periods.
- Show up to five current Posts on articles and archive views, excluding the open article. Omit the widget on current category feeds.
- Place chronological previous and next links after article tags across all visible categories. Show up to three related Posts ranked by shared tag count, matching category and recency. Hide empty groups.

### News article
- Clear headline, category, publication date, and byline.
- Featured image with appropriate alternative text.
- Readable article body.
- Optional related articles.
- Social metadata and canonical URL.
- Stack the shared widgets after article content on mobile.

### Institutional pages
- Consistent page title treatment with a compact, responsive H1 scale.
- Place the shared football sidebar beside institutional and roster content on desktop, and after the content on mobile.
- Clear heading hierarchy.
- Historical timeline only when verified dates and assets are supplied.
- Flexible text/image sections.
- Contact and facility information only when confirmed.

## 7. Components

Build reusable components where they express repeated design patterns, for example:
- Site header and footer.
- Responsive navigation.
- Container and section wrapper.
- Button/link styles.
- Section heading.
- News card and featured article.
- Article metadata/header.
- Breadcrumbs where useful.
- Institutional page hero.
- Image/caption treatment.

Do not create abstractions for one-off elements without a clear reuse case.

## 8. Accessibility

Target WCAG 2.2 AA.

- Use semantic HTML landmarks.
- Maintain logical heading order.
- Provide visible focus indicators.
- Ensure keyboard access to navigation and controls.
- Provide accessible names for icon-only controls.
- Supply useful alt text for informative images; use empty alt for decorative images.
- Check contrast for text, controls, and focus indicators.
- Respect `prefers-reduced-motion`.
- Do not communicate status by colour alone.
- Ensure mobile menu state is announced and operable.

## 9. Motion and interaction

Motion should be restrained and purposeful. Avoid autoplaying carousels and large motion effects. Any animation must respect reduced-motion preferences and must not delay access to content.

## 10. Image handling

- Prefer supplied, approved club imagery.
- Use Astro image optimisation where appropriate.
- Provide responsive image sizes and modern formats where supported.
- Reserve image dimensions/aspect ratios to prevent layout shift.
- Use descriptive filenames and meaningful alt text.
- Keep image focal points in mind for mobile crops.
- Respect copyright and usage permissions.

## 11. Performance

- Prefer static HTML and CSS.
- Minimise client-side JavaScript.
- Avoid large UI libraries for simple interactions.
- Avoid layout shifts.
- Lazy-load below-the-fold imagery where appropriate; do not lazy-load the primary LCP image indiscriminately.
- Measure performance on representative mobile conditions.

## 12. Design acceptance

Before acceptance:
- Compare desktop, tablet, and mobile screenshots.
- Verify the supplied identity assets are used correctly.
- Test navigation with keyboard, mouse, and touch.
- Check text and controls for contrast.
- Verify no horizontal overflow.
- Check image loading, cropping, and layout stability.
- Confirm that all copy and imagery are approved or clearly marked as non-production placeholders.
