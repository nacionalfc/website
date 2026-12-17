# Clube session handoff

**Resume at Phase 0.** The [roadmap](CLUB-ROADMAP.md) is agreed. Initial research leads are below. The context document has yet to be created. [Institucional](../src/content/pages/clube/institucional.md) and [Presidência](../src/content/pages/clube/presidencia.md) are provisional drafts. No public copy is approved by this handoff.

## Suggested opening prompt

> Read AGENTS.md, docs/CLUB-ROADMAP.md and docs/CLUB-NEXT-SESSION.md. Use the news-editor role and $nacional-news-draft. Inspect Git status and existing work on dev. Resume the first unfinished Phase 0 task, creating or updating docs/CLUB-CONTEXT.md in Brazilian Portuguese. Return evidence, conflicts and focused questions for the Tech Lead. Update the Clube handoff. Leave public pages unchanged.

## Phase 0 checklist

- [ ] Inspect existing drafts, club-supplied records and identity assets. Check for an existing context document before creating one.
- [ ] Catalogue the sources below with stable IDs, URLs, section names and access dates. Distinguish original evidence from repeated accounts. Use [historical research guidance](HISTORY-RESEARCH.md) for disputed origins and symbols.
- [ ] Build the reference described in the roadmap. For each claim record the source and location, verification date, relevant period, intended page and status. Use Confirmado pelo clube, Verificado, Pendente or Divergente. Mark historical scope separately. Record editorial choices independently from evidence.
- [ ] Reconcile the leads below where possible. Ask the Tech Lead about remaining gaps that affect the first two pages. Record dated corrections, who confirmed them and the earlier conflicting evidence.
- [ ] Submit the reference for review. Record accepted facts and omissions before moving to Phase 1.

### Starting evidence and open questions

- [FAF club profile](https://fafamazonas.com.br/site/clubes/nacional/) and [Wikipedia](https://pt.wikipedia.org/wiki/Nacional_Futebol_Clube_%28Amazonas%29) agree on Manaus, 13 January 1913 and blue and white. Check preferred use of Naça, Leão da Vila Municipal, nacionalino and azulino. Use Wikipedia to locate sources. Both list two mascots. The Tech Lead selected only the lion for Clube.
- The FAF championship list gives 44 state titles through 2026 while its narrative says 42. Check official competition records before using a total. Preserve the disagreement in notes. Refer competing foundation accounts to História.
- [Election coverage by ge Amazonas](https://ge.globo.com/am/futebol/times/nacional-am/noticia/2024/11/16/saullo-vianna-e-aclamado-como-novo-presidente-do-nacional-am-para-o-trienio-20252027.ghtml) reports the 16 November 2024 acclamation and names the slate. Check the 2025–2027 term, Saullo Velame Vianna’s approved profile and the current appointments, spelling and portfolios of Assem Mustafa Neto and Mario Jorge Santiago da Cruz Filho against club records.
- Sponsor lists and venue capacities differ between sources. Avoid importing either into the profile. Obtain approved contact channels and facilities information separately. The [social links](../src/data/social-links.ts) are provisional.

## Page review

- [ ] Phase 1 — Propose Institucional and Presidência separately. Remove placeholders and empty statutory headings from the proposal. Use Brazilian Portuguese forms such as “triênio”, “equipe” and “planejamento”. Resolve the unfinished history link by omission while the destination is unpublished.
- [ ] Phase 2 — Gather executive and council records and approved identity material for Diretoria, Conselhos and Símbolos.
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
