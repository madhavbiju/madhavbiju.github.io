# madhavbiju.is-a.dev

Vue 3 + Vite portfolio. Edit copy in `src/content.js`.

```bash
npm install
npm run dev
```

## Deploy (Cloudflare Pages)
- Framework preset: none. Build command `npm run build`, output directory `dist`.
- No `404.html` is shipped, so Pages serves `index.html` for every path (SPA routing works).

## Domain (is-a.dev)
1. Fork https://github.com/is-a-dev/register and add `domains/madhavbiju.json`:
   ```json
   {
     "owner": { "username": "madhavbiju" },
     "records": { "CNAME": "<your-project>.pages.dev" }
   }
   ```
2. Open the PR. Once merged, add `madhavbiju.is-a.dev` under the Pages project's Custom domains.
