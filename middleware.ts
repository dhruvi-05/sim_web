/**
 * Vercel Routing Middleware: gates /sim-files/* (see src/lib/simGuard.ts).
 * Only used on Vercel; Cloudflare ignores this file and uses /functions instead.
 */
import { next } from "@vercel/edge";
import { SIM_HEADERS, decide, pageFor } from "./src/lib/simGuard";

export const config = { matcher: "/sim-files/:path*" };

export default function middleware(request: Request) {
  const verdict = decide(request);
  if (verdict === "redirect") {
    return new Response(null, { status: 302, headers: { Location: pageFor(new URL(request.url).pathname), "Cache-Control": "no-store", Vary: SIM_HEADERS.Vary } });
  }
  if (verdict === "deny") {
    return new Response("Forbidden", { status: 403, headers: { "Cache-Control": "no-store", Vary: SIM_HEADERS.Vary, "X-Robots-Tag": "noindex" } });
  }
  return next({ headers: SIM_HEADERS });
}
