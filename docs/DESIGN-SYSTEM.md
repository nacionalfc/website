# Design System — Nacional FC

## 1. Design objective

Create an original, professional, responsive website for the official Nacional Futebol Clube of Manaus. WP Club Manager's Victory theme may inform sports-club information architecture, but the design must not be a literal reproduction.

The initial release is focused on Home, News, and Institutional pages. The design system must support future player, match, competition, and statistics components without a redesign.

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
- Use a Victory-informed, editorial-first layout: a clear club identity header, prominent navigation, a lead story, and recent news. Adapt its information hierarchy rather than copying its WordPress theme or assets.
- The current shell uses a royal-blue identity header and darker navigation band on larger screens. On mobile, use a single-row crest, short club name, and menu button; the expanded menu lists one link per row.
- Larger-screen primary navigation includes Início, Calendário, Resultados, Classificação, Notícias, and Elenco, with a Clube dropdown for institutional pages.
- On the homepage, feature the latest visible news article when available. When the site has no published news, show the club identity and a restrained development notice only in development builds.
- On the news index, use a paginated vertical feed in the main column; when its sidebar is introduced, the reusable Próximo jogo widget is approved for placement there. Do not add player or other unapproved sports widgets.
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
2. Hero using approved club photography/brand assets and a clear institutional message.
3. Separate white football widgets: Próximo jogo, Classificação, Último resultado.
4. Featured/latest news.
5. Club introduction or institutional highlight.
6. Optional approved call to action.
7. Footer and contact/social information.

Football widgets are build-time rendered from canonical data and should use clear empty states when the relevant records are unavailable. Keep match and standings widgets reusable for sidebars, but do not show fabricated data. Match widgets reserve a 64px area for approved club crests; until assets are supplied, this remains a neutral placeholder.

### News listing
- Use a two-column desktop layout: a vertical article feed and a right sidebar reserved for future widgets.
- Do not use a hero or featured lead treatment on this page.
- Each feed item may include a supplied image, publication date, headline, summary, and link to the full article.
- Provide crawlable pagination and collapse the sidebar below the feed on smaller screens.
- Clear empty state only if appropriate.

### News article
- Clear headline, category, publication date, and byline.
- Featured image with appropriate alternative text.
- Readable article body.
- Optional related articles.
- Social metadata and canonical URL.
- Avoid distracting sidebars on mobile.

### Institutional pages
- Consistent page hero/title treatment.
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
