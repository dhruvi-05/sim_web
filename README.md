# LuvUphysics Simulations

React + TypeScript + Vite + Tailwind CSS v4 + React Router. Each simulation is an **untouched standalone HTML file** shown in an iframe.

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check, build, then per-page SEO + sitemap
npm run preview      # serve the production build
npm run check:sims   # verify every "live" registry entry has its file
```

## Adding a simulation (no new React code)

1. Copy the HTML file to `public/sim-files/<name>.html`. If it has extra assets (images, JS), put them in `public/sim-files/` too, with the same relative paths it already uses.
2. Open `src/data/simulations.ts`. Edit the matching placeholder, or add an entry:
   ```ts
   { id: "sim026", title: "…", slug: "…", category: "optics", status: "live",
     file: "/sim-files/<name>.html", description: "…", levels: [], keywords: ["…"] }
   ```
   Optional fields (`objectives`, `instructions`, `equations`, `observations`, `thumbnail`, `intro`) render on the simulation page only when supplied.
   Set `recordsReadings: true` if the learner can record readings (it then appears on the **3D Labs** page); every other live simulation appears on **Complex Concepts**, never both. Set `featured: true` to show it as the large card on the home page.
3. For a thumbnail, save a 960×600 JPEG as `public/assets/thumbnails/<slug>.jpg` and set `thumbnail`. Without one, a category tile is shown.
4. Run `npm run check:sims`, open the page, and test it. Only then set `status: "live"`.

The card, category page, library entry, search result, related-simulations list, simulation page, sitemap entry and page metadata are all generated from that one entry.

**Why `sim-files/` and not `simulations/`?** Pages like `/simulations/projectile-motion` are website routes. If the raw file were `/simulations/projectile-motion.html`, hosts with "pretty URLs" (Cloudflare Pages included) would serve the raw file at the page URL. Keeping files in a separate folder avoids this.

## Deploy

Set your domain first (used for canonical links, Open Graph and `sitemap.xml`):

```bash
cp .env.example .env     # then edit VITE_SITE_URL
```

**Cloudflare Pages** (the gate described below does not run there, see that section): connect the repo, build command `npm run build`, output directory `dist`, and add `VITE_SITE_URL` under Environment variables. `public/_redirects` already handles client-side routing. Then add your custom domain under Custom domains.

**Vercel**: import the repo (Vite preset is detected), add `VITE_SITE_URL`, deploy. `vercel.json` handles routing. Add the custom domain under Settings → Domains.

After deploying, submit `https://your-domain/sitemap.xml` in Google Search Console.

## Protecting the simulation files

The simulations are plain HTML files, so a browser has to receive them to run them. That means they can never be made *impossible* to copy. What this project does is shut the easy routes:

| Route | Result |
|---|---|
| Typing `/sim-files/<name>.html` in the address bar, a bookmark, or a new tab, then Ctrl+S | Redirected to the simulation's page instead of the raw file |
| `wget` / `curl` with no browser headers, or `fetch()` from the browser console | `403 Forbidden` |
| Another website embedding your simulation in an iframe | Blocked (`frame-ancestors 'self'`) |
| Right-click → "Save frame as / View frame source", Ctrl+S, Ctrl+U inside a simulation | Blocked (deterrent only) |
| Search engines indexing the raw files | Blocked (`robots.txt` and `X-Robots-Tag`) |
| The viewer's old "Open in new tab" button | Removed |

**What it does not stop:** someone using the browser's developer tools (Network tab), or a script that imitates a browser's request headers, can still get a copy. If a simulation must never be copied, it would have to run on a server instead of in the browser. For everything else, rely on copyright and the Terms page.

How it works: `middleware.ts` (Vercel Routing Middleware, Node.js runtime) serves a file only when the browser is loading it as an iframe inside your own site. It is a single self-contained file and needs no configuration: it uses your site's own address. The static security headers for `/sim-files/*` are in `vercel.json`.

- Run `npm run test:guard` to check the rules.
- To switch the protection off, delete `middleware.ts`.
- Very old browsers that send no `Sec-Fetch-*` headers (Safari before 16.4) are allowed through only if the request comes from one of your own pages.
- Hosting on Cloudflare Pages instead? Vercel middleware does not run there. An equivalent Pages Function using the same rules is in the git history (commit `26ddbae`, `functions/sim-files/[[path]].ts`).

## Forms

No backend is included. Until you set `VITE_FORM_ENDPOINT`, both forms validate and then show a clearly labelled **demonstration** notice. Nothing is sent, and no success message is shown. Point `VITE_FORM_ENDPOINT` at any service that accepts a JSON POST (Formspree, Web3Forms, a Cloudflare Worker, a Supabase function) and the forms will report success only when it replies 2xx.

## Things to review before launch

- **Placeholder simulations.** The 24 "Coming soon" entries use standard curriculum titles and indicative levels so the library has shape. Replace them with your real list.
- **Contact details** (email, phone) are marked "to be added". Nothing was invented.
- **Privacy Policy and Terms** are templates and should be reviewed.
- **Level tags** are optional; `levels: []` shows no tag. Edit them in the registry.

## Not built yet (by design)

The "Ask LuvUphysics" assistant is not included. Admin panel, database and analytics are also left for later; metadata lives in one file so Supabase can replace it without touching the components.
