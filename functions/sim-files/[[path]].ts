/**
 * Cloudflare Pages Function: gates /sim-files/* (see src/lib/simGuard.ts).
 * Cloudflare runs this automatically for any file in the /functions folder.
 * Remove this file (and middleware.ts) to turn the protection off.
 */
import { SIM_HEADERS, decide, pageFor } from "../../src/lib/simGuard";

interface Ctx {
  request: Request;
  env: { ASSETS: { fetch: (r: Request) => Promise<Response> } };
}

export const onRequest = async ({ request, env }: Ctx): Promise<Response> => {
  const verdict = decide(request);
  if (verdict === "redirect") {
    return new Response(null, { status: 302, headers: { Location: pageFor(new URL(request.url).pathname), "Cache-Control": "no-store", Vary: SIM_HEADERS.Vary } });
  }
  if (verdict === "deny") {
    return new Response("Forbidden", { status: 403, headers: { "Cache-Control": "no-store", Vary: SIM_HEADERS.Vary, "X-Robots-Tag": "noindex" } });
  }
  const res = await env.ASSETS.fetch(request);
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(SIM_HEADERS)) headers.set(k, v);
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
};
