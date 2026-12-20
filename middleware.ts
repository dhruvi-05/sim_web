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
 * Kept in ONE file with no local imports on purpose, so it does not depend on how
 * the host resolves modules. Test it with:  npm run test:guard
 */
import { next } from "@vercel/functions/middleware";

export const config = { runtime: "nodejs", matcher: "/sim-files/:path*" };

export type Verdict = "allow" | "redirect" | "deny";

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

const VARY = "Sec-Fetch-Dest, Sec-Fetch-Site, Referer";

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
  return next({ headers: SIM_HEADERS });
}
