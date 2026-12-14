# Football data layout example

Canonical source records live under `src/data/football/`. The public `/api/v1/football/` resources are generated from these files during the static build.

```text
src/data/football/
├── seasons.json
├── 2026/
│   ├── teams.json
│   ├── competitions.json
│   ├── campeonato-amazonense-serie-a-2026-results.json
│   ├── copa-verde-2026-results.json
│   ├── brasileiro-serie-d-2026-results.json
│   ├── 20260111-nacional-vs-itacoatiara.json
│   └── … Nacional matches only
└── 2027/
    ├── teams.json
    ├── competitions.json
    ├── campeonato-amazonense-serie-a-2027-results.json
    └── …
```

Each competition results file contains compact rows for games without Nacional. Each Nacional match has a full individual record; its filename begins with the local match date as `YYYYMMDD`, while its stable match ID is stored inside the JSON record. See `docs/DATA-MODEL.md` for the record schemas and `docs/templates/football/README.md` for the update workflow.
