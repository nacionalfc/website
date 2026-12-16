# Homepage hero

The homepage hero introduces Nacional Futebol Clube and links visitors to the calendar and results. It is implemented as the standalone Astro component `src/components/home/HomeHero.astro`, so its content and visual treatment can evolve without coupling them to the news feed.

## Current presentation

- With no image configured, the hero uses a layered navy-to-royal-blue gradient.
- The hero identifies the club, explains the site's purpose, and links directly to the calendar and results.
- The hero and its links remain visible independently of published news.
- The background image is decorative; important information must remain in the HTML text and links.

## Optional background image

To enable a backdrop, add or replace the approved image at `public/images/home/home-hero.webp`, then set `backgroundImage` in `src/data/home.ts` to `/images/home/home-hero.webp`. To return to the gradient, set it back to `undefined`.

Use one image at all screen sizes. Recommended image specifications:

- WebP, landscape, **1920 × 900 px** (approximately 2.1:1).
- Keep the main subject on the right and leave the left side relatively quiet for hero text and buttons.
- Avoid text, logos, and the crest baked into the image; the site renders its own copy and branding.
- Use only club-approved or appropriately licensed imagery. Do not depict generic stock imagery as Nacional FC.

The site uses `background-size: cover` and a blue overlay to keep text readable. Mobile uses a slightly shifted crop, so keep the main subject away from the extreme edges. If a candidate image does not crop well on mobile, adjust the CSS focal position or choose a better crop while retaining the single-image setup.

When changing the image manually, replace the file at the same path and commit it with the source change. No CMS entry or runtime image service is involved.
