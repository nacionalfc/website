---
name: nacional-release-review
description: Perform a read-only review of a Nacional FC website diff before Tech Lead acceptance or release.
---

# Nacional Release Review

Use when asked to review a diff or release candidate. Read `AGENTS.md`, inspect Git status and the complete relevant diff, and consult applicable project docs.

- Review for correctness, unintended scope, factual accuracy, accessibility, responsive behavior, SEO, and data/build integrity where applicable.
- Treat supplied and approved content/assets as the only factual and brand authority. Check source provenance for football and historical data.
- For classification changes, check season defaults, competition links, widget destinations and one rendered competition per route. Compare canonical and Open Graph URLs with dedicated sitemap entries. Check that public aliases preserve API slugs and that complete groups can coexist with partial competition coverage.
- Report actionable findings first, ordered by severity, with file and line references. Separate confirmed defects from questions and risks.
- This skill is read-only. Do not fix findings, commit, merge, or publish unless separately asked.
- Run checks only when the user asks for verification or release review entails checking them; report the commands actually run and any checks skipped.

Leave acceptance and release decisions to the Tech Lead.
