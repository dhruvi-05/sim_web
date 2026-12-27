/**
 * Vercel Routing Middleware: protects the raw simulation files (/sim-files/*).
 *
 * A simulation file is served only when the browser is loading it as an <iframe>
 * inside this site. Typing the URL, opening it in a new tab, or a script fetching
 * it is refused (page navigations are redirected to the simulation's own page).
 *
 * What it cannot do: stop a determined person. Anything a browser can run, a browser
 * can be made to hand over (developer tools, or a command-line tool that sends the
 * same headers a browser would). This closes the casual routes only.
 *
 * It also enforces the paywall: every simulation except the free demos needs a valid signed
 * access cookie (issued by api/[action].ts while the logged-in account has an active pass). Without one the
 * file is refused with 402, so the paid simulations are locked on the server, not only hidden.
 *
 * Kept in ONE file with no local imports on purpose, so it does not depend on how
 * the host resolves modules. Test it with:  npm run test:guard  and  npm run test:payments
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { next } from "@vercel/functions/middleware";

export const config = { runtime: "nodejs", matcher: "/sim-files/:path*" };

export type Verdict = "allow" | "redirect" | "deny";

/** Slugs that anyone can open without paying. Must match `free: true` in the registry
 *  (src/data/simulations.ts); `npm run check:config`, part of the build, fails if it does not. */
export const FREE_SLUGS: string[] = ["airplane-lift-bernoulli", "bicycle-friction", "millikan-oil-drop"];

const COOKIE = "luv_access";
const b64sig = (secret: string, data: string) => createHmac("sha256", secret).update(data).digest();
/** True if the Cookie header holds a valid, unexpired access token signed with our secret. */
export function hasAccess(cookieHeader: string | null, env: Record<string, string | undefined> = process.env, now = Date.now() / 1000): boolean {
  const secret = env.ACCESS_TOKEN_SECRET;
  if (!cookieHeader || !secret) return false;
  const raw = cookieHeader.split(";").map((p) => p.trim()).find((p) => p.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  const [v, body, sig] = (raw ?? "").split(".");
  if (v !== "v1" || !body || !sig) return false;
  const given = Buffer.from(sig, "base64url"), want = b64sig(secret, `v1.${body}`);
  if (given.length !== want.length || !timingSafeEqual(given, want)) return false;
  try {
    const c = JSON.parse(Buffer.from(body, "base64url").toString());
    if (c.s !== "all" || typeof c.exp !== "number" || c.exp < now) return false;
    return true;
  } catch {
    return false;
  }
}

export const slugOf = (pathname: string) => pathname.replace(/^\/sim-files\/?/, "").replace(/\.html$/, "").replace(/\/$/, "");

const sameOrigin = (value: string | null, origin: string) => {
  if (!value) return false;
  try { return new URL(value).origin === origin; } catch { return false; }
};

export function decide(req: Request): Verdict {
  const url = new URL(req.url);
  const h = req.headers;
  const dest = h.get("sec-fetch-dest");
  const site = h.get("sec-fetch-site");

  // Modern browsers describe every request: what it is for (dest) and who started it (site).
  if (dest) {
    if (site !== "same-origin") return dest === "document" ? "redirect" : "deny"; // typed URL / other site
    if (dest === "iframe" || dest === "frame") return "allow";                    // our own viewer
    if (req.method === "HEAD") return "allow";                                    // the viewer's existence check: no body
    return dest === "document" ? "redirect" : "deny";                             // new tab, fetch(), script ...
  }

  // No Sec-Fetch headers: an older browser (Safari before 16.4) or a command-line tool.
  // Require that the request came from one of our own pages.
  if (sameOrigin(h.get("referer"), url.origin)) return "allow";
  return (h.get("accept") ?? "").includes("text/html") ? "redirect" : "deny";
}

/** /sim-files/death-sphere.html -> /simulations/death-sphere (file names equal slugs). */
export function pageFor(pathname: string): string {
  const name = pathname.replace(/^\/sim-files\/?/, "").replace(/\.html$/, "").replace(/\/$/, "");
  return /^[a-z0-9-]+$/.test(name) ? `/simulations/${name}` : "/simulations";
}

const VARY = "Sec-Fetch-Dest, Sec-Fetch-Site, Referer, Cookie";

/** Headers added to every simulation file that is served. */
export const SIM_HEADERS: Record<string, string> = {
  "Content-Security-Policy": "frame-ancestors 'self'", // other sites cannot embed it
  "X-Frame-Options": "SAMEORIGIN",
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "private, max-age=3600",
  Vary: VARY,
};

export default function middleware(request: Request): Response {
  const verdict = decide(request);
  if (verdict === "redirect") {
    const to = new URL(pageFor(new URL(request.url).pathname), request.url).toString();
    return new Response(null, { status: 302, headers: { Location: to, "Cache-Control": "no-store", Vary: VARY } });
  }
  if (verdict === "deny") {
    return new Response("Forbidden", { status: 403, headers: { "Cache-Control": "no-store", Vary: VARY, "X-Robots-Tag": "noindex" } });
  }
  // The file may be loaded by our own viewer. Paid simulations additionally need a valid pass.
  const slug = slugOf(new URL(request.url).pathname);
  if (!FREE_SLUGS.includes(slug) && !hasAccess(request.headers.get("cookie"))) {
    return new Response("Payment required", { status: 402, headers: { "Cache-Control": "no-store", Vary: VARY, "X-Robots-Tag": "noindex" } });
  }
  return next({ headers: SIM_HEADERS });
}
