# Clube session handoff

**Resume with Phase 3 evidence gathering.** All four Clube pages are drafts. [Phase 2](CLUB-PHASE-2.md) copy and crest placement are in place. The Tech Lead confirmed SoundCloud playback. Publication decisions remain open.

## Suggested opening prompt

> Read AGENTS.md, docs/CLUB-ROADMAP.md, docs/CLUB-CONTEXT.md and this handoff. Inspect Git status on dev. Use news-editor to inventory approved material for Estrutura, Transparência and Contato. Identify missing evidence and propose only sections supported by the available material. Keep Diretoria and Conselhos deferred and all drafts unpublished.

## Phase 0 checklist

- [x] Inspect existing drafts, club-supplied records and identity assets. Check for an existing context document before creating one.
- [x] Catalogue the sources below with stable IDs, URLs, section names and access dates. Distinguish original evidence from repeated accounts. Use [historical research guidance](HISTORY-RESEARCH.md) for disputed origins and symbols.
- [x] Build the reference described in the roadmap. For each claim record the source and location, verification date, relevant period, intended page and status. Use Confirmado pelo clube, Verificado, Pendente or Divergente. Mark historical scope separately. Record editorial choices independently from evidence.
- [x] Reconcile the leads below where possible. Ask the Tech Lead about remaining gaps that affect the first two pages. Record dated corrections, who confirmed them and the earlier conflicting evidence.
- [x] Obtain Tech Lead review. Record accepted facts and omissions before moving to Phase 1.

See the [source catalogue and decisions](CLUB-CONTEXT.md) for all evidence and corrections.

## Page review

- [x] Phase 1 — Approved Institucional and Presidência copy applied as drafts.
- [x] Phase 2 — Prepared separate Símbolos and Hino drafts with all three crests and SoundCloud playback.
- [ ] Before release — Confirm anthem reproduction permissions, complete outstanding browser and keyboard review and record page-by-page publication decisions. Add the requested presidential portrait and optional lion image when approved assets arrive. Keep their placeholders hidden.
- [ ] Phase 3 — Gather facilities and document permissions for Estrutura and Transparência. Advance Contato whenever public details are confirmed.
- [ ] Phase 4 — Prepare Imprensa and the Press Kit inventory, including permissions and update ownership.
- [ ] For each approved edit, preserve `draft: true`, check metadata, mobile and desktop navigation, keyboard access, images and links in local preview. Follow [operations](OPERATIONS.md) for preview and build prerequisites. Run `npm run check`, `npm test`, `npm run build` and `npm run test:built`. Confirm production omits draft routes and menu entries. Record results per page. Leave publication to the Tech Lead.

## Recommended agents

Use the [team guide](CODEX-TEAM.md) to select one bounded assignment at a time.

| Agent | Assignment |
| --- | --- |
| `news-editor` | Lead the reference and editorial proposals with `$nacional-news-draft`. |
| `history-research-editor` | Investigate disputed historical claims with `$nacional-history-research`. Return linked notes for História. |
| `football-data-steward` | Cross-check sporting claims against official records and available canonical data. Report gaps without changing data. |
| `web-designer` | Review identity assets, responsive presentation and accessibility with `$nacional-design-review`. |
| `web-developer` | Apply approved page changes and verify routes and previews with `$nacional-astro-change`. |
| `reviewer` | Independently review evidence, page changes, draft isolation and test results. Report findings read-only. |

## End of each session

Update the resume line and opening prompt for the next assignment. Check off completed work only. Append a dated entry below with the page or phase, files touched, decisions and approval status, checks actually run, blockers, next action and recommended agent. Keep factual corrections in the context document and link to them. Update the [launch handoff](NEXT-SESSION.md) only when launch readiness changes.

### Session log

- 17 December 2026 — Recorded scope and research leads. Next assignment for `news-editor` is the Phase 0 reference. Public drafts unchanged.

- 17 December 2026 — Phase 0 reference submitted for review. Local links and match records checked. Next assignment for news-editor is to record the leadership confirmation and profile decisions before Phase 1.
- 17 December 2026 — Phase 0 closed. Tech Lead confirmed both vice-presidents and approved the biography and title-count decisions. Phase 1 proposals presented in chat. Next assignment for news-editor is wording review. Revisit the reference as História and Memória evidence arrives.
- 17 December 2026 — Applied both approved drafts. Astro check, unit tests, preview and production builds including football validation, built tests and diff checks passed. Verified generated preview content, hidden portrait note and production route exclusion. Mobile, desktop and keyboard review remains open. Next editorial task is Phase 2 evidence collection.
- 17 December 2026 — Phase 2 proposals and image slots documented. Election notice reviewed. Awaiting wording review, current governance records and approved assets. No public page changes.
- 17 December 2026 — Tech Lead deferred Diretoria and Conselhos. Revised Símbolos proposal and asset guidance. Next assignment is wording review only.
- 17 December 2026 — Edited supplied Símbolos and Hino as separate drafts. Astro check, unit tests, preview and production builds, lyrics comparison and built tests passed. Reviewed 360, 768 and 1440 px screenshots before moving the blank SoundCloud iframe into a disclosure. Verify playback and permissions before publication. Awaiting Blue Star artwork.
- 17 December 2026 — Tech Lead confirmed SoundCloud playback. All three supplied emblems are in Símbolos. Only the optional lion image remains pending on that page.
- 17 December 2026 — Updated Símbolos and Press Kit guidance for social media. See T4 in CLUB-CONTEXT.md for the Blue Star chronology and Polish eagle research lead.
- 17 December 2026 — Session close. Phase 2 draft checks passed, including production exclusion. Resume with Phase 3 evidence gathering. Historical questions in T4 remain with Memória.
