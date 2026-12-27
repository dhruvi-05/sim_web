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

## Accounts and payments

One free demo simulation, everything else behind a single **₹499 all-access pass** (valid 1 year) that belongs to the customer's **account**.

**How it works**
1. Visitors create an account (email + password, or Google) and log in. **Supabase Auth** handles this: sign-up, email confirmation, password reset.
2. A logged-in visitor presses *Unlock*. `api/[action].ts` creates a Razorpay order for ₹499 that is tagged with their account, and Razorpay's payment window opens.
3. After paying, the server checks Razorpay's signature, asks Razorpay to confirm the order is paid, at our price, for this product **and for this account**, and then records a row in the `purchases` table (`supabase/schema.sql`).
4. Razorpay also calls `/api/webhook`. This records the purchase even if the customer closed the tab straight after paying. A payment arriving through both routes is recorded once.
5. While the account has an active purchase, the server gives the browser a short-lived signed cookie (`luv_access`, 12 hours, renewed while the site is open). `middleware.ts` refuses every paid file in `/sim-files/` (HTTP 402) without it, so the paid simulations are locked on the server, not just hidden. The free demo is listed in `FREE_SLUGS`.
6. On any other device the customer just logs in: the pass is attached to the account. There are no payment IDs to remember.

**Setting it up (once)**
1. **Supabase** (supabase.com, free plan is fine): create a project, then
   - *SQL Editor*: paste and run `supabase/schema.sql`.
   - *Project Settings → API*: copy the Project URL, the `anon` public key and the `service_role` secret key.
   - *Authentication → URL Configuration*: Site URL = your live address; add Redirect URLs `https://YOUR-DOMAIN/account` and `https://YOUR-DOMAIN/reset-password`.
   - *Authentication → Providers → Email*: keep **Confirm email** switched on.
   - *Authentication → Emails → SMTP Settings*: connect a real email provider (Resend, Brevo, Amazon SES, ...). **This is required.** Supabase's built-in sender is for testing only: it allows about 2 emails per hour and delivers only to your own team members, so real customers would never receive their confirmation or reset emails.
   - Optional Google sign-in: *Authentication → Providers → Google*. Create an OAuth client in Google Cloud Console with the redirect URI `https://YOUR-PROJECT.supabase.co/auth/v1/callback`, paste its ID and secret into Supabase, then set `VITE_GOOGLE_AUTH=1` in Vercel.
2. **Razorpay**: create the account and finish KYC. In *Settings → Webhooks* add `https://YOUR-DOMAIN/api/webhook` for the **order.paid** event. Razorpay asks for a secret: enter any random text. The server does not rely on the webhook's contents (it re-reads the order from Razorpay with your keys), so the secret is not used.
3. **Vercel** environment variables (see `.env.example`), then **redeploy** (the `VITE_` ones are baked in at build time).

**Settings**
| What | Where |
|---|---|
| Price | `src/data/pricing.ts` **and** `DEFAULT_AMOUNT_PAISE` in `api/[action].ts` (or `PRICE_PAISE` in Vercel). `npm run build` fails if they disagree. |
| How long a pass lasts | `accessDays` in `pricing.ts` and `DEFAULT_ACCESS_DAYS` in the API (or `ACCESS_DAYS`) |
| Which simulation is the free demo | `free: true` in `src/data/simulations.ts` **and** `FREE_SLUGS` in `middleware.ts` (the build checks they match) |
| Owner accounts (always have access) | `ADMIN_EMAILS` in Vercel. Only a *confirmed* email counts, so keep **Confirm email** on. |

**Managing customers** (Supabase → SQL Editor; the snippets are at the bottom of `supabase/schema.sql`)
- Give someone free access (a teacher, a prize, a goodwill extension): insert a row with `source = 'manual'`.
- Take access away (after a refund): set that person's `expires_at` to now. It stops working within 12 hours.
- See who has an active pass: the third snippet.
- Refunds are made in the Razorpay dashboard; they do not end the pass by themselves, so also end it as above.

**Commands:** `npm run test:payments` (accounts, payments and the paywall rules against fake Supabase and Razorpay), `npm run check:config`.

**Local development:** `vite dev` has no `/api`, so paid pages show the paywall. Set `VITE_UNLOCK_ALL=1` in `.env.local` to view them unlocked while designing. This has no effect in a production build.

**Limits of this version**
- Someone can share their email and password, and one account can be signed in on several devices. A device limit needs more work.
- One price for one pass. Per-simulation prices, discounts, coupons and tax invoices are not included.
- The restore/log-in emails are only as reliable as the email provider you connect.
- The login and `/api/webhook` endpoints have no rate limit of their own beyond Supabase's. In Vercel, add a Firewall rule limiting `/api/*`.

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
