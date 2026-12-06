# cb-com

The site at christianbonham.com: one résumé page on Next.js, built and run with bun.

## Commands

```
bun install
bun run dev           # http://127.0.0.1:3100
bun run verify        # lint · typecheck · test · build
bun run start         # serves the build on $PORT (default 3000)
```

## Updating the résumé

The wording lives in the résumé project, not here. `~/Projects/resume/2026/build/data.js`
is the single source of truth, and its `web` export is the version this site shows.

1. Edit `data.js` in the résumé project.
2. Here, run `bun run content:sync`. It rewrites `content/resume.json`.
3. Review `git diff content/resume.json`, run `bun run verify`, commit, and push.

`content/resume.json` is generated; do not edit it by hand. The sync leaves the phone
number out, and a test fails the build if one ever appears.

Things that belong to the site rather than the résumé (the lead-in line, the GitHub link,
employer logos, and which diploma PDFs are linked) are in `lib/site.ts`.

## Deploying

Railway runs `bun run build` then `bun run start`, and probes `/health`. The service is
declared in `.railway/railway.ts`. No environment variables are required.
