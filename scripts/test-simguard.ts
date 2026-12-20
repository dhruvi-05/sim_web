// Unit test for the gate: npm run test:guard
import { decide, pageFor, type Verdict } from "../src/lib/simGuard";
const O = "https://example.com";
const req = (h: Record<string, string>, method = "GET") => new Request(`${O}/sim-files/death-sphere.html`, { method, headers: h });
const cases: [string, Request, Verdict][] = [
  ["our viewer's iframe (Chrome/Firefox/Safari 16.4+)", req({ "sec-fetch-dest": "iframe", "sec-fetch-site": "same-origin" }), "allow"],
  ["viewer's HEAD existence check", req({ "sec-fetch-dest": "empty", "sec-fetch-site": "same-origin" }, "HEAD"), "allow"],
  ["typed URL / bookmark / new tab", req({ "sec-fetch-dest": "document", "sec-fetch-site": "none" }), "redirect"],
  ["link clicked on our own site, opened in a tab", req({ "sec-fetch-dest": "document", "sec-fetch-site": "same-origin" }), "redirect"],
  ["link clicked on another site", req({ "sec-fetch-dest": "document", "sec-fetch-site": "cross-site" }), "redirect"],
  ["another site embeds it in an iframe", req({ "sec-fetch-dest": "iframe", "sec-fetch-site": "cross-site" }), "deny"],
  ["script fetch() from our own pages (e.g. DevTools console)", req({ "sec-fetch-dest": "empty", "sec-fetch-site": "same-origin" }), "deny"],
  ["script fetch() from another site", req({ "sec-fetch-dest": "empty", "sec-fetch-site": "cross-site" }), "deny"],
  ["older Safari: iframe from our page (Referer only)", req({ referer: `${O}/simulations/death-sphere`, accept: "text/html" }), "allow"],
  ["older Safari: typed URL (no Referer, wants HTML)", req({ accept: "text/html,application/xhtml+xml" }), "redirect"],
  ["curl / wget with no headers", req({}), "deny"],
  ["curl with a Referer from another site", req({ referer: "https://evil.example/" }), "deny"],
  ["Referer that only looks like ours", req({ referer: "https://example.com.evil.example/" }), "deny"],
];
let bad = 0;
for (const [name, r, want] of cases) {
  const got = decide(r);
  if (got !== want) bad++;
  console.log(`${got === want ? "PASS" : "FAIL"}  ${name}  ->  ${got}${got === want ? "" : ` (wanted ${want})`}`);
}
const pages: [string, string][] = [["/sim-files/death-sphere.html", "/simulations/death-sphere"], ["/sim-files/death-sphere", "/simulations/death-sphere"], ["/sim-files/", "/simulations"], ["/sim-files/../x", "/simulations"], ["/sim-files/a%20b.html", "/simulations"]];
for (const [p, want] of pages) { const got = pageFor(p); if (got !== want) bad++; console.log(`${got === want ? "PASS" : "FAIL"}  pageFor(${p}) -> ${got}`); }
process.exit(bad ? 1 : 0);
