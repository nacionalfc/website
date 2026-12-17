# Clube editorial roadmap

Use the [Clube handoff](CLUB-NEXT-SESSION.md) for current progress and the first task to resume. This roadmap records editorial scope and sequencing. The [project roadmap](ROADMAP.md) governs launch priorities. Later phases do not block launch.

## Editorial boundaries

Write public copy in Brazilian Portuguese for supporters, members of the press, partners and visitors. Clube answers questions about Nacional Futebol Clube today. A foundation date and a brief, verified statement of sporting significance belong in the profile. Leave origin stories, campaigns, honours lists, former presidents, previous uniforms and the evolution of the crest to História.

Use **Símbolos** for the current identity. Present the lion as mascot. Describe the eagle as part of the Brasão. Leave its history as a mascot to História. **Heráldica** is a possible future História topic. Exclude Sócios and other sporting departments from this plan.

## Phase 0 — Establish the reference

Have the news editor prepare `docs/CLUB-CONTEXT.md` in Brazilian Portuguese as an internal research document. Follow the [source checklist](CLUB-NEXT-SESSION.md#phase-0-checklist). Cover identification, foundation and location, terminology, symbols, governance, facilities, sporting context, communication channels and sources. Maintain a dated record of corrections and editorial decisions. Keep disputed history in linked research notes.

The Tech Lead reviews the reference before page drafting. Identify which facts are usable and which must be omitted pending confirmation. Unrelated gaps can remain open.

## Pages and delivery sequence

Use the existing [Markdown Pages collection](DATA-MODEL.md) under `src/content/pages/clube/`. The slug forms `/clube/<slug>/`. Preserve existing URLs. The order below is menu order, independent of delivery phase.

| Order | Page and slug | Phase | Editorial brief and required evidence |
| --- | --- | --- | --- |
| 1 | Institucional · `institucional` | 1 | Aim for 200–300 words and a compact fact sheet. Introduce the club, Manaus, foundation, identity and present sporting relevance. Avoid transient rankings, unsupported mission statements and empty document headings. |
| 2 | Presidência · `presidencia` | 1 | Short, neutral profile, term and confirmed vice-presidents with exact portfolios. Retain relevant club ties. Omit match narratives and link to former presidents only once their page is public. |
| 3 | Diretoria · `diretoria` | Deferred | Group current executives by department using the approved roster and titles. Keep presidential biographies on Presidência and coaching staff with Elenco. |
| 4 | Conselhos · `conselhos` | Deferred | Verify statutory bodies, including whether Conselho Deliberativo and Conselho Fiscal apply. Confirm composition, responsibilities and terms from statutes and current records. |
| 5 | Símbolos · `simbolos` | 2 | Cover Brasão (Escudo de Gala), Escudo, Estrela Azul on the white second kit, colours and lion. Use supplied identity assets. |
| 6 | Hino · `hino` | 2 | Present the supplied lyrics, recording and author profile separately. Confirm permissions before publication. |
| 7 | Estrutura · `estrutura` | 3 | Verify the sede social and CT Barbosa Filho names, uses, addresses, visitor access and photo rights. Distinguish club property from match venues. |
| 8 | Transparência · `transparencia` | 3 | Centralise authorised statutes, regulations, assembly notices, minutes and financial documents. Check versions and disclosure approval. Omit empty categories. |
| 9 | Imprensa · `imprensa` | 4 | Confirm press contacts and accreditation procedures. Add the Press Kit when approved resources are available. |
| 10 | Contato · `contato` | 3 or earlier | Publish verified public addresses, hours, departmental contacts and official social channels as supplied. |

For the Press Kit, prepare short and extended profiles, an identification sheet, approved logos and crest files, colour and usage guidance, credited photography, leadership details, verified sporting facts and media contacts. Record reuse terms, maintenance responsibility and review dates. Start within Imprensa. Evaluate nested navigation and seek Tech Lead agreement before adding a dedicated `/clube/imprensa/press-kit/` route.

## Review and handoff

1. For each page, verify time-sensitive facts again and propose the title, description, body and any image credits or alt text. Keep evidence and questions separate from public copy.
2. Submit wording for review before editing pages. Apply accepted changes as drafts. Omit unsupported sections and links to unpublished destinations.
3. Check preview and production behaviour using the [handoff checklist](CLUB-NEXT-SESSION.md#page-review). Record approval, deferral and next work per page. Wording approval does not grant publication or deployment authority.
