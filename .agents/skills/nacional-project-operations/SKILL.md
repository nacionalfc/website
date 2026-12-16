---
name: nacional-project-operations
description: Explain or perform routine local project operations using the Nacional FC repository's documented commands and hosting setup.
---

# Nacional Project Operations

Use for common tasks such as installing dependencies, starting or stopping Astro, checking logs, validating data, building, previewing, and understanding deployment. Read `docs/OPERATIONS.md` and inspect `package.json` and relevant configuration before giving commands.

- Use the repository's npm scripts instead of guessing CLI aliases.
- Explain prerequisites and whether a command starts a background process, writes build output, or affects an external service.
- Do not invent Cloudflare project names, credentials, branch names, or deployment steps. The Cloudflare Pages versus Wrangler configuration must be resolved as documented before adding or running a direct deploy command.
- Do not run external deployment, publish, push, or merge actions without explicit instruction.

Give the shortest safe sequence that answers the request, and point to the canonical operations documentation.
