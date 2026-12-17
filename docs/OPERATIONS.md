# Project Operations

This guide covers routine work in the Nacional FC website repository. The Tech Lead owns scope, architecture, acceptance, and release approval. Do not commit, push, merge, or publish unless explicitly asked.

## Requirements and setup

- Node.js `>=22.23.4` and npm.
- From a fresh checkout, install the locked dependencies with `npm ci`.

## Local development

```sh
npm run dev
```

Astro starts in background mode and normally serves `http://localhost:4321`.

```sh
npm run dev:status
npm run dev:logs
npm run dev:stop
```

Use the status command if startup did not return a URL. Check logs before restarting a server that reports an error.

## Checks and production build

```sh
npm test
npm run check
npm run validate:football
npm run build
npm run test:built
npm run preview
```

Use `npm test` before building. Node’s built-in test runner exercises the football modules using Vite to load TypeScript and Astro-style glob imports without opening a listening port. The suite uses historical records and isolated in-memory results. To check timezone independence on Linux, run `TZ=UTC npm test` and `TZ=America/Manaus npm test`.

Run `npm run test:built` after a fresh production build. It reads generated classification pages, canonical metadata, sitemap entries and standings JSON. Neither suite verifies external sources.

`npm run check` runs Astro's diagnostics and type checks. `npm run validate:football` validates canonical football data only. `npm run build` runs football validation, generates the static site in `dist/`, and generates football API cache headers. Preview the generated build locally with `npm run preview` after building.

For football record changes, follow [the football data update guide](templates/football/README.md), verify the cited factual sources, and inspect generated output under `dist/`. Never edit generated output by hand.

## Editorial content

Posts and institutional pages are Markdown content managed through Pages CMS and stored in GitHub. New entries default to draft. Local development and the configured `dev` branch preview may include drafts; production filters them out. Follow the content schemas in [DATA-MODEL.md](DATA-MODEL.md). Only use approved facts and media. Pages CMS commits through GitHub; confirm the target branch in Pages CMS before saving editorial changes.

For [Phase 1](EDITORIAL-PLAN.md), test Pages CMS on the feature branch only. Use a local preview for drafts. The hosted draft preview is enabled on dev.

1. Choose Posts, select a category, optionally assign tags and author, and enter dates in Manaus time. Check the saved Markdown path and time, especially around New Year. If the editor uses creation year, move the draft into its publication year before publishing. Keep the filename stable.
2. Upload approved photographs under the publication year in editorial/posts. Check image selection, replacement and removal. Verify the saved alt field including explicit empty quotes for decorative images. Preserve credits.
3. Preview the article, category and homepage. The homepage selects up to three current Notícias entries. Check the production build excludes drafts and retains older published URLs.
4. Run `npm test` for football and editorial date tests. The Astro check excludes the downloaded third-party scripts in the saved zerozero example.


## Preview and production publishing

The Tech Lead confirmed that merging into `master` automatically deploys to production at `nacionalfc.com.br`. Treat every such merge as a public release. Use `dev` for development and previews. Check the preview commit against the proposed release commit, especially when local `dev` is ahead of the remote. Preview builds can include drafts, so inspect the production build separately.

During release review, confirm the connected repository, watched branches, build command, output directory (`dist`), environment variables and rollback procedure in Cloudflare. Record any settings that cannot be verified without dashboard access.

There is currently no project deploy script. Do not add or run `wrangler pages deploy` or `wrangler deploy` as a substitute for checking the intended setup. The current `wrangler.jsonc` has a Workers Static Assets `assets.directory` configuration, while the approved architecture names Cloudflare Pages. Cloudflare documents `pages_build_output_dir` for Wrangler-managed Pages configuration. Resolve this configuration mismatch with the Tech Lead before introducing a direct deployment command or changing hosting configuration.

### Release procedure

1. Complete the [release checklist](NEXT-SESSION.md#production-release-checklist). Record the candidate commit and the last known good deployment. A release candidate tag is optional and requires an agreed versioning scheme and explicit authorisation.
2. Keep `master` unchanged until the Tech Lead explicitly approves the release. Approval of a feature or preview alone does not authorise a merge.
3. After the authorised merge, verify the deployed commit and build status in Cloudflare. Check the homepage, calendar, results, standings and representative API responses on `https://nacionalfc.com.br/`. Confirm drafts are absent.
4. Report failures to the Tech Lead with the affected URLs and deployment details. Obtain explicit authorisation before initiating a rollback.

Do not put Cloudflare credentials, API tokens, or other secrets in the repository. Do not publish illustrative drafts or unapproved history, match, player, or club information.

## Codex workflows

Project agents are in `.codex/agents/`; reusable skills are in `.agents/skills/`. Invoke a skill in Codex by name, such as `$nacional-history-research` or `$nacional-project-operations`. Agents provide specialist instructions; the Tech Lead still assigns work, makes product decisions, and accepts results. See [CODEX-TEAM.md](CODEX-TEAM.md).
