---
name: nacional-news-draft
description: Plan, draft, review or edit Nacional FC news, season retrospectives and institutional copy in Brazilian Portuguese using approved sources.
---

# Nacional News Draft

Read `AGENTS.md` and the Posts and Pages conventions in `docs/DATA-MODEL.md`. Follow the requested editorial stage. A review is read-only unless the user also authorises edits.

For Clube assignments, read `docs/CLUB-NEXT-SESSION.md` and `docs/CLUB-CONTEXT.md`. Distinguish approved identity guidance from historical leads awaiting evidence.

## Reporting and verification

- Work from supplied or approved material. When researching externally, prefer Nacional FC for club announcements, the Federação Amazonense de Futebol (FAF) for state competitions and the Confederação Brasileira de Futebol (CBF) for national competitions and regulations.
- Use ge Amazonas and A Crítica for reporting and context. Consult other reliable outlets when they offer stronger evidence. Link each externally sourced addition to its evidence in separate editorial notes.
- Calculate season statistics from the relevant Nacional match records in `src/data/football/<season>/`. Follow `docs/FOOTBALL-FEATURES.md`. Cross-check with zerozero.pt when useful. Count match results before penalty shootouts and report shootout outcomes separately. Use Manaus dates when comparing match listings across time zones.
- Preserve names, dates, quotations and meaning. Flag conflicting records, missing attribution and unsupported claims. Never invent facts or resolve discrepancies by guesswork.

## Voice and emphasis

Write natural Brazilian Portuguese in the club's institutional voice. Lead with what matters to Nacional and its supporters. Celebrate achievements through specific moments and verified figures. Cover setbacks accurately and avoid sensationalism.

For club retrospectives, keep the focus on collective achievements. Include individual contributions when relevant to the brief. Make dates, competition names, stages and statistical periods explicit enough for journalists to reuse the information accurately.

## Editorial workflow

1. Verify the facts and propose an angle and outline when planning a feature.
2. Draft the headline, summary and article. Keep source notes and outstanding factual questions separate from public copy.
3. When a local preview is requested, use `src/content/posts/YYYY/<slug>.md` for posts (Manaus publication year) and `src/content/pages/<section>/<slug>.md` for nested institutional pages. Keep new drafts unpublished with `draft: true`. Check the rendered content and share its local URL. See `docs/OPERATIONS.md` for preview commands.
4. For a journalistic review, identify factual issues separately from stylistic suggestions. Show proposed wording and await approval before applying changes unless already authorised. Preserve the user's edits.
5. When selecting photographs, suggest specific moments and dates. Keep placeholders out of rendered copy. Use only approved images and check credits, usage rights and alternative text.
6. Report any remaining questions for final approval. Approval of wording alone does not authorise publication.
