---
project: cb-com
type: child
shape: a web app with its source at the root — christianbonham.com, the public résumé site (Next.js, built and run with bun)
remote: https://github.com/christianbonham/cb-com.git
venture_slug: resume
venture_remote: null           # the venture has no git remote yet, by choice
parent: ../..

relationships:                 # projects and repos in scope — NOT only children
  - path: ../..
    remote: null
    relation: the Résumé venture, this repo's parent — it plans and records the work, and holds the résumé build system whose data.js is the source of this site's content

services:                      # names and identifiers only — NEVER values
  github: { owner: christianbonham, repo: cb-com, variables: [] }
  railway: { project: cb-com, service: cb-com, variables: [] }
  porkbun: { domain: christianbonham.com, variables: [] }
---

# project.md — the Project Details Manifest

What this repo is, what it connects to, and which venture it belongs to. The front matter above
is the machine-readable part; the full account of the format is the venture's own
`.mvp-mcp/project.md`.

- **This is a child of the Résumé venture** (`venture_slug: resume`). Planning, the change feed,
  and the résumé rules live in the venture tree, not here. This repo holds only the site's code.
- **Deploys:** Railway builds and deploys `main` on push; `/health` is the healthcheck. DNS for
  christianbonham.com is at Porkbun, and the zone also carries the domain's mail records
  (MX, SPF, DKIM), which must survive any DNS change.
- **Content:** `bun run content:sync` copies the `web` export of the venture's
  `2026/build/data.js` into `content/`. `RESUME_DATA` (optional, local only) overrides the path
  to that file.
- **This machine's facts** go in `.mvp-mcp/local.md`, which git ignores and which does not exist
  until this checkout is connected.

**Variable NAMES in git; variable VALUES never.** The site needs no secrets today.
