# madhavbiju.is-a.dev

Vue 3 + Vite portfolio. Edit copy in `src/content.js`.

## Projects
The Projects page renders `src/projects.json` in file order. Add an object to add a card:

```json
{
  "name": "Project name",
  "desc": "One or two sentences.",
  "tech": ["Vue", "Laravel"],
  "year": 2026,
  "repo": "https://github.com/madhavbiju/…",
  "live": "https://…"
}
```

`tech`, `year`, `repo` and `live` are optional; the Live / Code links only show when set.

```bash
npm install
npm run dev
```

## Deploy (Cloudflare Workers)
`wrangler.jsonc` serves `dist/` as static assets, with unknown paths falling back to `index.html` so routes like `/about` work on reload.
- Build command `npm run build`, deploy command `npx wrangler deploy`, path `/` (the repo root).
- Production branch: `mv27`. Node comes from `.nvmrc`.
- The `name` in `wrangler.jsonc` must match the project name in the dashboard.

## Domain (is-a.dev)
1. Fork https://github.com/is-a-dev/register and add `domains/madhavbiju.json`:
   ```json
   {
     "owner": { "username": "madhavbiju" },
     "records": { "CNAME": "<project>.<your-subdomain>.workers.dev" }
   }
   ```
2. Open the PR. Once merged, add `madhavbiju.is-a.dev` under the Worker's Settings → Domains & Routes.
