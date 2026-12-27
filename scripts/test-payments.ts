// Tests for accounts, payments and the paywall. Run: npm run test:payments
// Supabase and Razorpay are faked in memory, so no accounts or network are needed.
import { createHmac } from "node:crypto";
import { COOKIE, DEFAULT_ACCESS_DAYS, DEFAULT_AMOUNT_PAISE, SESSION_HOURS, handle, readToken, signToken, type Input } from "../api/[action]";
import middleware, { FREE_SLUGS, hasAccess } from "../middleware";

const SB = "https://proj.supabase.co", ANON = "anon-key", SERVICE = "service-key", RZ_SECRET = "rz_secret";
const ENV = { VITE_SUPABASE_URL: SB, VITE_SUPABASE_ANON_KEY: ANON, SUPABASE_SERVICE_ROLE_KEY: SERVICE, RAZORPAY_KEY_ID: "rzp_test_abc", RAZORPAY_KEY_SECRET: RZ_SECRET, ACCESS_TOKEN_SECRET: "x".repeat(40), ADMIN_EMAILS: "Owner@Example.com" };
const NOW = 1_800_000_000, DAY = 86400, HOUR = 3600;
const U1 = "11111111-1111-4111-8111-111111111111", U2 = "22222222-2222-4222-8222-222222222222", UOWNER = "33333333-3333-4333-8333-333333333333", UFAKE = "44444444-4444-4444-8444-444444444444";

/* ---- fake Supabase: logins + purchases table ---- */
const logins: Record<string, { id: string; email: string; email_confirmed_at: string | null }> = {
  "tok-u1": { id: U1, email: "kid@example.com", email_confirmed_at: "2026-01-01" },
  "tok-u2": { id: U2, email: "other@example.com", email_confirmed_at: "2026-01-01" },
  "tok-owner": { id: UOWNER, email: "owner@example.com", email_confirmed_at: "2026-01-01" },
  "tok-fake-owner": { id: UFAKE, email: "owner@example.com", email_confirmed_at: null }, // signed up with the owner's address, never confirmed it
};
let purchases: any[] = [];
let supabaseDown = false, restCalls: string[] = [];

/* ---- fake Razorpay ---- */
const orders: Record<string, any> = {}, orderPayments: Record<string, any[]> = {};
let razorpayDown = false, seq = 0;

const fakeFetch = (async (url: string, init?: any) => {
  const u = new URL(url), h = init?.headers ?? {};
  const json = (status: number, b: unknown) => ({ ok: status < 400, status, text: async () => (b === null ? "" : JSON.stringify(b)) }) as Response;
  if (u.host === "proj.supabase.co") {
    if (supabaseDown) return json(500, {});
    if (u.pathname === "/auth/v1/user") {
      if (h.apikey !== ANON) return json(401, {});                                   // the auth check must use the PUBLIC key
      const tok = /^Bearer (.+)$/.exec(h.Authorization ?? "")?.[1] ?? "";
      return logins[tok] ? json(200, logins[tok]) : json(401, { msg: "invalid JWT" });
    }
    if (u.pathname === "/rest/v1/purchases") {
      if (h.apikey !== SERVICE || h.Authorization !== `Bearer ${SERVICE}`) return json(401, {}); // the table needs the SERVICE key
      restCalls.push(`${init?.method ?? "GET"} ${u.search}`);
      if (init?.method === "POST") {
        const row = JSON.parse(init.body);
        if (!purchases.some((p) => p.razorpay_payment_id === row.razorpay_payment_id)) purchases.push(row);
        return json(201, null);
      }
      const uid = /user_id=eq\.([^&]+)/.exec(u.search)?.[1], gt = u.searchParams.get("expires_at")!.replace("gt.", "");
      const rows = purchases.filter((p) => p.user_id === uid && Date.parse(p.expires_at) > Date.parse(gt)).sort((a, b) => Date.parse(b.expires_at) - Date.parse(a.expires_at)).slice(0, 1);
      return json(200, rows.map((r) => ({ expires_at: r.expires_at })));
    }
  }
  if (u.host === "api.razorpay.com") {
    if (razorpayDown) return json(500, {});
    if (u.pathname === "/v1/orders" && init?.method === "POST") {
      const b = JSON.parse(init.body); const id = `order_N${++seq}A`;
      return json(200, (orders[id] = { id, amount: b.amount, currency: b.currency, notes: b.notes, status: "created", amount_paid: 0 }));
    }
    const m = u.pathname.match(/^\/v1\/orders\/(\w+)(\/payments)?$/);
    if (m) return orders[m[1]] ? json(200, m[2] ? { items: orderPayments[m[1]] ?? [] } : orders[m[1]]) : json(404, {});
  }
  return json(404, {});
}) as unknown as typeof fetch;

const sign = (o: string, p: string, secret = RZ_SECRET) => createHmac("sha256", secret).update(`${o}|${p}`).digest("hex");
/** An order paid by `user`. */
function paid(user: string | null, opts: Partial<{ notes: any; amount_paid: number; status: string; created: number; pstatus: string }> = {}) {
  const n = ++seq, oid = `order_P${n}Z`, pid = `pay_P${n}Z`;
  orders[oid] = { id: oid, amount: 49900, status: opts.status ?? "paid", amount_paid: opts.amount_paid ?? 49900, notes: "notes" in opts ? opts.notes : { product: "all-access", user_id: user } };
  orderPayments[oid] = [{ id: pid, status: opts.pstatus ?? "captured", created_at: opts.created ?? NOW - 5 }];
  return { oid, pid };
}

let bad = 0;
const t = (name: string, cond: boolean, extra = "") => { if (!cond) bad++; console.log(`${cond ? "PASS" : "FAIL"}  ${name}${extra ? "  " + extra : ""}`); };
const req = (action: string, body: unknown = {}, o: Partial<Input> = {}): Input => ({ method: "POST", action, body, cookie: "", authorization: "Bearer tok-u1", origin: "https://x.com", host: "x.com", ...o });
const get = (o: Partial<Input> = {}) => req("access", {}, { method: "GET", ...o });
const cookieOf = (c?: string) => c?.split(";")[0] ?? "";
const pass = (user: string, days: number, pid = `pay_seed${++seq}`) => purchases.push({ user_id: user, razorpay_payment_id: pid, expires_at: new Date((NOW + days * DAY) * 1000).toISOString() });

(async () => {
  console.log("— configuration —");
  let r = await handle(get(), {}, fakeFetch, NOW);
  t("nothing configured: access says configured:false, never an error", r.status === 200 && r.body.configured === false && r.body.access === false);
  r = await handle(req("create-order"), { ...ENV, SUPABASE_SERVICE_ROLE_KEY: "" }, fakeFetch, NOW);
  t("missing Supabase service key -> 503", r.status === 503);
  r = await handle(req("create-order"), { ...ENV, RAZORPAY_KEY_ID: "" }, fakeFetch, NOW);
  t("missing Razorpay keys -> 503", r.status === 503);
  r = await handle(req("create-order"), { ...ENV, ACCESS_TOKEN_SECRET: "short" }, fakeFetch, NOW);
  t("cookie secret shorter than 32 chars -> 503", r.status === 503);
  r = await handle(get({ authorization: "Bearer tok-u1" }), { ...ENV, VITE_SUPABASE_URL: undefined, SUPABASE_URL: SB }, fakeFetch, NOW);
  t("SUPABASE_URL works as well as VITE_SUPABASE_URL", r.body.configured === true);

  console.log("— who is logged in —");
  r = await handle(get({ authorization: null }), ENV, fakeFetch, NOW);
  t("no login -> loggedIn:false, access:false", r.body.loggedIn === false && r.body.access === false && !r.cookie);
  r = await handle(get({ authorization: "Bearer not-a-real-token" }), ENV, fakeFetch, NOW);
  t("invalid / expired login token -> treated as logged out (no crash)", r.status === 200 && r.body.loggedIn === false);
  r = await handle(get({ authorization: "tok-u1" }), ENV, fakeFetch, NOW);
  t("token without the 'Bearer' word is ignored", r.body.loggedIn === false);
  r = await handle(get(), ENV, fakeFetch, NOW);
  t("logged in, nothing bought -> access:false but loggedIn:true with the email", r.body.access === false && r.body.loggedIn === true && r.body.email === "kid@example.com" && r.body.payments === true && !r.cookie);
  r = await handle(get({ cookie: `${COOKIE}=stale` }), ENV, fakeFetch, NOW);
  t("…and a leftover access cookie is cleared", /Max-Age=0/.test(r.cookie ?? ""));
  supabaseDown = true; r = await handle(get(), ENV, fakeFetch, NOW); supabaseDown = false;
  t("Supabase outage -> 502 with a friendly message, no internals", r.status === 502 && !JSON.stringify(r.body).includes("supabase 500"));

  console.log("— passes —");
  pass(U1, 200);
  r = await handle(get(), ENV, fakeFetch, NOW);
  t("account with an active purchase -> access:true and the pass end date", r.body.access === true && r.body.expires === NOW + 200 * DAY);
  const c = r.cookie ?? "";
  t("cookie: HttpOnly, Secure, SameSite=Lax", /HttpOnly/.test(c) && /Secure/.test(c) && /SameSite=Lax/.test(c));
  const claims = readToken(cookieOf(c).slice(COOKIE.length + 1), ENV, NOW);
  t(`cookie lasts ${SESSION_HOURS} hours (not the whole pass) so a refund takes effect quickly`, claims?.exp === NOW + SESSION_HOURS * HOUR && claims.p === `u:${U1}`);
  r = await handle(get({ authorization: "Bearer tok-u2" }), ENV, fakeFetch, NOW);
  t("a DIFFERENT account does not get that pass", r.body.access === false);
  purchases = []; pass(U1, 0.2);   // ends in under 5 hours
  r = await handle(get(), ENV, fakeFetch, NOW);
  t("cookie never outlives the pass itself", readToken(cookieOf(r.cookie).slice(COOKIE.length + 1), ENV, NOW)?.exp === NOW + 0.2 * DAY);
  purchases = []; pass(U1, -1);
  r = await handle(get(), ENV, fakeFetch, NOW);
  t("expired purchase -> no access", r.body.access === false && !r.cookie);
  purchases = []; pass(U1, 30); pass(U1, 300); pass(U1, 100);
  r = await handle(get(), ENV, fakeFetch, NOW);
  t("several purchases -> the longest one counts", r.body.expires === NOW + 300 * DAY);
  purchases = [];
  r = await handle(get({ authorization: "Bearer tok-owner" }), ENV, fakeFetch, NOW);
  t("owner (ADMIN_EMAILS, any letter case) has access without paying", r.body.access === true && r.body.admin === true && r.body.expires === null);
  r = await handle(get({ authorization: "Bearer tok-fake-owner" }), ENV, fakeFetch, NOW);
  t("someone who signed up with the owner's email but never confirmed it gets NOTHING", r.body.access === false && r.body.loggedIn === true);

  console.log("— create order —");
  r = await handle(req("create-order", {}, { authorization: null }), ENV, fakeFetch, NOW);
  t("must be logged in to pay -> 401", r.status === 401 && r.body.error === "login_required");
  r = await handle(req("create-order", {}, { authorization: "Bearer junk" }), ENV, fakeFetch, NOW);
  t("invalid login -> 401", r.status === 401);
  r = await handle(req("create-order"), ENV, fakeFetch, NOW);
  const o = orders[String(r.body.orderId)];
  t("creates a ₹499 order tagged with product AND this account", r.status === 200 && o.amount === DEFAULT_AMOUNT_PAISE && o.notes.product === "all-access" && o.notes.user_id === U1);
  t("returns the public Razorpay key and never any secret", r.body.keyId === "rzp_test_abc" && !JSON.stringify(r.body).match(/rz_secret|service-key|x{20}/));
  r = await handle(req("create-order", {}, { authorization: "Bearer tok-u2" }), { ...ENV, PRICE_PAISE: "29900" }, fakeFetch, NOW);
  t("PRICE_PAISE overrides the amount", orders[String(r.body.orderId)].amount === 29900);
  pass(U1, 100);
  r = await handle(req("create-order"), ENV, fakeFetch, NOW);
  t("already has an active pass -> 409, no second charge", r.status === 409 && r.body.error === "already_active");
  purchases = [];
  r = await handle(req("create-order", {}, { origin: "https://evil.example" }), ENV, fakeFetch, NOW);
  t("POST from another website is refused", r.status === 403 && r.body.error === "bad_origin");
  r = await handle({ ...req("create-order"), method: "GET" }, ENV, fakeFetch, NOW);
  t("GET on a POST action -> 405", r.status === 405);
  razorpayDown = true; r = await handle(req("create-order"), ENV, fakeFetch, NOW); razorpayDown = false;
  t("Razorpay outage -> 502, nothing leaked", r.status === 502);

  console.log("— verify payment (browser) —");
  let { oid, pid } = paid(U1);
  const good = { razorpay_order_id: oid, razorpay_payment_id: pid, razorpay_signature: sign(oid, pid) };
  r = await handle(req("verify-payment", good), ENV, fakeFetch, NOW);
  t("valid signature + our paid order + same account -> purchase recorded, access granted", r.status === 200 && purchases.length === 1 && purchases[0].user_id === U1 && purchases[0].razorpay_payment_id === pid);
  t("purchase row: ₹499 in paise, INR, expires 365 days out", purchases[0].amount_paise === 49900 && purchases[0].currency === "INR" && Date.parse(purchases[0].expires_at) / 1000 === NOW + DEFAULT_ACCESS_DAYS * DAY);
  t("…and the cookie is issued", readToken(cookieOf(r.cookie).slice(COOKIE.length + 1), ENV, NOW)?.p === `u:${U1}`);
  r = await handle(req("verify-payment", good), ENV, fakeFetch, NOW);
  t("sending the same payment twice is harmless (still one purchase row)", r.status === 200 && purchases.length === 1);
  purchases = [];
  r = await handle(req("verify-payment", good, { authorization: "Bearer tok-u2" }), ENV, fakeFetch, NOW);
  t("ANOTHER account cannot claim somebody else's payment", r.status === 403 && purchases.length === 0 && !r.cookie);
  r = await handle(req("verify-payment", good, { authorization: null }), ENV, fakeFetch, NOW);
  t("verifying without being logged in -> 401, nothing recorded", r.status === 401 && purchases.length === 0);
  r = await handle(req("verify-payment", { ...good, razorpay_signature: sign(oid, pid, "wrong") }), ENV, fakeFetch, NOW);
  t("FORGED signature -> 403, nothing recorded", r.status === 403 && purchases.length === 0 && !r.cookie);
  r = await handle(req("verify-payment", { ...good, razorpay_payment_id: "pay_other" }), ENV, fakeFetch, NOW);
  t("signature for a different payment id -> 403", r.status === 403 && purchases.length === 0);
  r = await handle(req("verify-payment", { razorpay_order_id: oid }), ENV, fakeFetch, NOW);
  t("missing fields -> 400", r.status === 400);
  r = await handle(req("verify-payment", { razorpay_order_id: "x/../y", razorpay_payment_id: pid, razorpay_signature: "zz" }), ENV, fakeFetch, NOW);
  t("malformed ids are rejected before any lookup", r.status === 400);
  for (const [name, p] of [
    ["a genuine payment for a DIFFERENT product", paid(U1, { notes: { product: "other", user_id: U1 } })],
    ["an order with no notes (Razorpay returns [])", paid(U1, { notes: [] })],
    ["an order with no account attached", paid(U1, { notes: { product: "all-access" } })],
    ["an underpaid order", paid(U1, { amount_paid: 100 })],
    ["an unpaid order", paid(U1, { status: "attempted", amount_paid: 0 })],
  ] as const) {
    r = await handle(req("verify-payment", { razorpay_order_id: p.oid, razorpay_payment_id: p.pid, razorpay_signature: sign(p.oid, p.pid) }), ENV, fakeFetch, NOW);
    t(`${name} does not unlock`, r.status === 403 && purchases.length === 0);
  }

  console.log("— webhook (customer closed the tab) —");
  ({ oid, pid } = paid(U1));
  const hook = (id: string) => ({ event: "order.paid", payload: { order: { entity: { id } } } });
  r = await handle(req("webhook", hook(oid), { authorization: null, origin: null }), ENV, fakeFetch, NOW);
  t("paid order reported by Razorpay -> purchase recorded for the account on the order", r.status === 200 && purchases.length === 1 && purchases[0].user_id === U1 && purchases[0].razorpay_payment_id === pid);
  t("…and no cookie is set (the customer is not the caller)", !r.cookie);
  r = await handle(req("webhook", hook(oid), { authorization: null, origin: null }), ENV, fakeFetch, NOW);
  t("webhook delivered twice, or after the browser already verified -> still one row", purchases.length === 1);
  const before = purchases.length;
  for (const [name, p] of [["unpaid order", paid(U1, { status: "attempted", amount_paid: 0 })], ["other product", paid(U1, { notes: { product: "x", user_id: U1 } })], ["no captured payment", paid(U1, { pstatus: "failed" })]] as const) {
    r = await handle(req("webhook", hook(p.oid), { authorization: null, origin: null }), ENV, fakeFetch, NOW);
    t(`webhook for ${name} records nothing`, r.status === 200 && purchases.length === before);
  }
  r = await handle(req("webhook", { payload: { payment: { entity: { order_id: "order_FAKE" } } } }, { authorization: null, origin: null }), ENV, fakeFetch, NOW);
  t("a made-up order id in the webhook cannot create a purchase (we re-check with Razorpay)", r.status === 200 && purchases.length === before);
  r = await handle(req("webhook", { junk: true }, { authorization: null, origin: null }), ENV, fakeFetch, NOW);
  t("junk webhook body is ignored politely", r.status === 200 && r.body.ignored === true);
  r = await handle({ ...req("webhook", hook(oid), { authorization: null, origin: null }), method: "GET" }, ENV, fakeFetch, NOW);
  t("webhook only accepts POST", r.status === 405);
  razorpayDown = true; r = await handle(req("webhook", hook("order_P1Z"), { authorization: null, origin: null }), ENV, fakeFetch, NOW); razorpayDown = false;
  t("Razorpay unreachable during a webhook -> 502 so Razorpay retries it", r.status === 502);
  purchases = [];

  console.log("— sign out & query safety —");
  r = await handle(req("signout", {}, { authorization: null }), ENV, fakeFetch, NOW);
  t("signout clears the cookie", /Max-Age=0/.test(r.cookie ?? ""));
  restCalls = []; logins["tok-evil"] = { id: "11111111-1111-4111-8111-111111111111&or=(user_id.neq.0)", email: "evil@example.com", email_confirmed_at: "x" };
  r = await handle(get({ authorization: "Bearer tok-evil" }), ENV, fakeFetch, NOW);
  t("a user id that is not a UUID is never put into a database query", r.body.loggedIn === false && restCalls.length === 0);

  console.log("— the cookie, and the paywall in the middleware —");
  const good2 = signToken({ s: "all", p: `u:${U1}`, iat: NOW, exp: NOW + 1000 }, ENV.ACCESS_TOKEN_SECRET);
  const [v, , sig] = good2.split(".");
  const forged = `${v}.${Buffer.from(JSON.stringify({ s: "all", p: `u:${U1}`, iat: NOW, exp: NOW + 9e9 })).toString("base64url")}.${sig}`;
  t("editing the expiry inside the cookie breaks it", readToken(forged, ENV, NOW) === null && !hasAccess(`${COOKIE}=${forged}`, ENV, NOW));
  t("cookie signed with another secret is rejected", readToken(signToken({ s: "all", p: "u:x", iat: NOW, exp: NOW + 1000 }, "y".repeat(40)), ENV, NOW) === null);
  t("expired cookie is rejected", readToken(good2, ENV, NOW + 2000) === null && !hasAccess(`${COOKIE}=${good2}`, ENV, NOW + 2000));
  t("garbage cookie is rejected", !hasAccess(`${COOKIE}=not.a.token`, ENV, NOW) && !hasAccess(null, ENV, NOW));
  t("API and middleware agree on what a valid cookie is", hasAccess(`a=b; ${COOKIE}=${good2}; c=d`, ENV, NOW));

  const iframeHeaders = (cookie?: string) => ({ "sec-fetch-dest": "iframe", "sec-fetch-site": "same-origin", ...(cookie ? { cookie } : {}) });
  const mw = async (slug: string, h: Record<string, string>) => (await middleware(new Request(`https://x.com/sim-files/${slug}.html`, { headers: h }))) as Response;
  Object.assign(process.env, ENV);
  const nowS = Math.floor(Date.now() / 1000);
  const passCookie = `${COOKIE}=${signToken({ s: "all", p: `u:${U1}`, iat: nowS, exp: nowS + 1000 }, ENV.ACCESS_TOKEN_SECRET)}`;
  let m = await mw(FREE_SLUGS[0], iframeHeaders());
  t("free demo loads with no login and no cookie", m.headers.get("x-middleware-next") === "1", `status ${m.status}`);
  m = await mw("death-sphere", iframeHeaders());
  t("paid simulation with no cookie -> 402", m.status === 402);
  m = await mw("death-sphere", iframeHeaders(passCookie));
  t("paid simulation with a valid pass loads", m.headers.get("x-middleware-next") === "1");
  m = await mw("death-sphere", iframeHeaders(`${COOKIE}=${forged}`));
  t("paid simulation with a forged cookie -> 402", m.status === 402);
  m = await mw("death-sphere", { "sec-fetch-dest": "document", "sec-fetch-site": "none", cookie: passCookie });
  t("even with a pass, typing the file URL redirects to the page", m.status === 302);
  m = await mw("death-sphere", { "sec-fetch-dest": "iframe", "sec-fetch-site": "cross-site", cookie: passCookie });
  t("even with a pass, another website cannot embed it", m.status === 403);
  m = await mw("death-sphere", { cookie: passCookie });
  t("curl with a copied cookie but no browser headers is refused", m.status === 403);
  m = await mw("nonsense-name", iframeHeaders());
  t("unknown file names are treated as paid", m.status === 402);
  const keep = process.env.ACCESS_TOKEN_SECRET; delete process.env.ACCESS_TOKEN_SECRET;
  m = await mw("death-sphere", iframeHeaders(passCookie));
  t("no ACCESS_TOKEN_SECRET -> paid files stay LOCKED (safe default)", m.status === 402);
  process.env.ACCESS_TOKEN_SECRET = keep;

  console.log(bad ? `\n${bad} FAILED` : "\nall passed");
  process.exit(bad ? 1 : 0);
})();
