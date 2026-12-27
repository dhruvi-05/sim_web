/**
 * Accounts, payments and access: one Vercel Function that serves
 *   GET  /api/access          who is this, and may they open paid simulations? (also refreshes the access cookie)
 *   POST /api/create-order    start a Razorpay payment for the logged-in account
 *   POST /api/verify-payment  confirm the payment on the server, record the purchase, grant access
 *   POST /api/webhook         Razorpay tells us a payment finished (backup if the customer closed the tab)
 *   POST /api/signout         clear the access cookie on this browser
 *
 * Who the user is comes from Supabase Auth (the browser sends its login token; we ask Supabase to
 * check it). What they bought lives in the `purchases` table (supabase/schema.sql). The signed
 * `luv_access` cookie is only a short-lived proof, re-issued while the account has an active pass,
 * so middleware.ts can lock the simulation files without a database call on every request.
 *
 * ONE file with no local imports on purpose, so it does not depend on how the host resolves modules.
 * handle() is a pure function (no Vercel types): npm run test:payments
 */
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const DEFAULT_AMOUNT_PAISE = 49900; // ₹499
export const DEFAULT_ACCESS_DAYS = 365;
export const COOKIE = "luv_access";
/** How long the cookie proves access before it must be re-issued. This is also how fast a refund or ban takes effect. */
export const SESSION_HOURS = 12;
const PRODUCT = "all-access";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Env = Record<string, string | undefined>;
type Fetch = typeof fetch;

export interface Input {
  method: string;
  action: string;
  body: unknown;
  cookie: string;
  authorization?: string | null;
  origin?: string | null;
  host?: string | null;
}
export interface Output {
  status: number;
  body: Record<string, unknown>;
  cookie?: string;
}

/* ───────────── signed access cookie ───────────── */

export interface Claims { s: "all"; p: string; iat: number; exp: number }

const b64u = (v: Buffer | string) => Buffer.from(v).toString("base64url");
const hmac = (secret: string, data: string) => createHmac("sha256", secret).update(data).digest();
const safeEq = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

export const signToken = (c: Claims, secret: string) => {
  const body = b64u(JSON.stringify(c));
  return `v1.${body}.${b64u(hmac(secret, `v1.${body}`))}`;
};

export function readToken(token: string | undefined, env: Env, now = Date.now() / 1000): Claims | null {
  const secret = env.ACCESS_TOKEN_SECRET;
  if (!token || !secret) return null;
  const [v, body, sig] = token.split(".");
  if (v !== "v1" || !body || !sig) return null;
  if (!safeEq(Buffer.from(sig, "base64url"), hmac(secret, `v1.${body}`))) return null;
  try {
    const c = JSON.parse(Buffer.from(body, "base64url").toString()) as Claims;
    return c.s === "all" && typeof c.exp === "number" && c.exp >= now ? c : null;
  } catch {
    return null;
  }
}

const cookieValue = (header: string) => {
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === COOKIE) return part.slice(i + 1).trim();
  }
  return undefined;
};

const setCookie = (token: string, maxAge: number) =>
  `${COOKIE}=${token}; Path=/; Max-Age=${Math.max(0, Math.floor(maxAge))}; HttpOnly; Secure; SameSite=Lax`;

/* ───────────── Razorpay and Supabase ───────────── */

class UpstreamError extends Error {
  constructor(public who: "razorpay" | "supabase", public status: number) { super(`${who} ${status}`); }
}

async function call(f: Fetch, who: "razorpay" | "supabase", url: string, init: { method?: string; body?: string; headers: Record<string, string> }) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 10_000);
  try {
    const r = await f(url, { ...init, signal: ctl.signal });
    if (!r.ok) throw new UpstreamError(who, r.status);
    const text = await r.text();
    return text ? (JSON.parse(text) as any) : null;
  } finally {
    clearTimeout(timer);
  }
}

const rz = (env: Env, f: Fetch, path: string, init: { method?: string; body?: string } = {}) =>
  call(f, "razorpay", (env.RAZORPAY_API_BASE ?? "https://api.razorpay.com") + path, {
    ...init,
    headers: { Authorization: `Basic ${Buffer.from(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`).toString("base64")}`, "Content-Type": "application/json" },
  });

const sbUrl = (env: Env) => (env.SUPABASE_URL ?? env.VITE_SUPABASE_URL ?? "").replace(/\/$/, "");
const sbAnon = (env: Env) => env.SUPABASE_ANON_KEY ?? env.VITE_SUPABASE_ANON_KEY ?? "";

/** Database access as the server (service role). Never expose this key to the browser. */
const db = (env: Env, f: Fetch, path: string, init: { method?: string; body?: string; prefer?: string } = {}) =>
  call(f, "supabase", `${sbUrl(env)}/rest/v1${path}`, {
    method: init.method,
    body: init.body,
    headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY!, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`, "Content-Type": "application/json", ...(init.prefer ? { Prefer: init.prefer } : {}) },
  });

interface User { id: string; email: string; confirmed: boolean }

/** Ask Supabase who the bearer token belongs to. Null if there is no valid login. */
async function verifyUser(env: Env, f: Fetch, authorization?: string | null): Promise<User | null> {
  const token = /^Bearer\s+(\S+)$/i.exec(authorization ?? "")?.[1];
  if (!token) return null;
  try {
    const u = await call(f, "supabase", `${sbUrl(env)}/auth/v1/user`, { headers: { apikey: sbAnon(env), Authorization: `Bearer ${token}` } });
    if (!u || typeof u.id !== "string" || !UUID.test(u.id)) return null;
    return { id: u.id.toLowerCase(), email: String(u.email ?? "").toLowerCase(), confirmed: !!u.email_confirmed_at };
  } catch (e) {
    if (e instanceof UpstreamError && (e.status === 401 || e.status === 403)) return null; // expired / invalid login
    throw e;
  }
}

const adminEmails = (env: Env) => new Set((env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean));
/** Owners get access without a purchase. Only a CONFIRMED email counts, or anyone could sign up with yours. */
const isAdmin = (env: Env, u: User) => u.confirmed && !!u.email && adminEmails(env).has(u.email);

const amountPaise = (env: Env) => Number(env.PRICE_PAISE) || DEFAULT_AMOUNT_PAISE;
const accessDays = (env: Env) => Number(env.ACCESS_DAYS) || DEFAULT_ACCESS_DAYS;
const iso = (sec: number) => new Date(sec * 1000).toISOString();

/** The purchase that gives the longest remaining access, if any. */
async function activePass(env: Env, f: Fetch, userId: string, now: number): Promise<{ expires: number } | null> {
  const rows = await db(env, f, `/purchases?select=expires_at&user_id=eq.${userId}&expires_at=gt.${encodeURIComponent(iso(now))}&order=expires_at.desc&limit=1`);
  const t = rows?.[0]?.expires_at ? Date.parse(rows[0].expires_at) / 1000 : NaN;
  return Number.isFinite(t) ? { expires: t } : null;
}

/** An order counts only if it is ours: this product, for this account, fully paid, at our price. */
async function ourPaidOrder(env: Env, f: Fetch, orderId: string, userId?: string) {
  const o = await rz(env, f, `/v1/orders/${orderId}`);
  const mine = o.notes?.product === PRODUCT && UUID.test(String(o.notes?.user_id ?? "")) && (!userId || String(o.notes.user_id).toLowerCase() === userId);
  return mine && o.status === "paid" && Number(o.amount_paid) >= amountPaise(env) ? o : null;
}

async function recordPurchase(env: Env, f: Fetch, userId: string, order: Record<string, any>, paymentId: string, startSec: number) {
  await db(env, f, "/purchases?on_conflict=razorpay_payment_id", {
    method: "POST",
    prefer: "resolution=ignore-duplicates,return=minimal", // the same payment arriving twice (browser AND webhook) is fine
    body: JSON.stringify({
      user_id: userId, razorpay_payment_id: paymentId, razorpay_order_id: order.id, amount_paise: Number(order.amount_paid),
      currency: "INR", starts_at: iso(startSec), expires_at: iso(startSec + accessDays(env) * 86400), source: "razorpay",
    }),
  });
}

/* ───────────── the handler ───────────── */

const ok = (body: Record<string, unknown>, cookie?: string): Output => ({ status: 200, body, cookie });
const fail = (status: number, error: string, message: string): Output => ({ status, body: { error, message } });

export async function handle(req: Input, env: Env, f: Fetch, now = Date.now() / 1000): Promise<Output> {
  const body = (typeof req.body === "string" ? safeJson(req.body) : req.body) as Record<string, any> | null;
  const str = (k: string) => (typeof body?.[k] === "string" ? (body[k] as string).trim() : "");
  const secret = env.ACCESS_TOKEN_SECRET;
  const authReady = !!(sbUrl(env) && sbAnon(env) && env.SUPABASE_SERVICE_ROLE_KEY && secret && secret.length >= 32);
  const payReady = authReady && !!(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);

  /** Sets the cookie. It lasts SESSION_HOURS (or until the pass ends, if sooner), and is renewed while the pass is active. */
  const grant = (userId: string, passExpires: number | null) => {
    const exp = Math.floor(Math.min(passExpires ?? Infinity, now + SESSION_HOURS * 3600));
    return setCookie(signToken({ s: "all", p: `u:${userId}`, iat: Math.floor(now), exp }, secret!), exp - now);
  };
  const clearIfPresent = () => (cookieValue(req.cookie) ? setCookie("", 0) : undefined);
  const notConfigured = fail(503, "not_configured", "Accounts and payments are not set up yet.");

  try {
    if (req.action === "access") {
      if (req.method !== "GET") return fail(405, "method", "Use GET.");
      if (!authReady) return ok({ access: false, loggedIn: false, configured: false });
      const user = await verifyUser(env, f, req.authorization);
      if (!user) return ok({ access: false, loggedIn: false, configured: true }, clearIfPresent());
      const admin = isAdmin(env, user);
      const pass = admin ? { expires: null } : await activePass(env, f, user.id, now);
      if (!pass) return ok({ access: false, loggedIn: true, email: user.email, configured: true, payments: payReady }, clearIfPresent());
      return ok({ access: true, loggedIn: true, email: user.email, expires: pass.expires, admin, configured: true, payments: payReady }, grant(user.id, pass.expires));
    }

    if (req.action !== "webhook") {
      if (req.method !== "POST") return fail(405, "method", "Use POST.");
      if (req.origin && req.host) {
        let same = false;
        try { same = new URL(req.origin).host === req.host; } catch { /* malformed origin */ }
        if (!same) return fail(403, "bad_origin", "Request must come from this site.");
      }
    } else if (req.method !== "POST") return fail(405, "method", "Use POST.");

    if (req.action === "signout") return ok({ ok: true }, setCookie("", 0));

    if (req.action === "webhook") {
      // Razorpay calls this when an order is paid. We never trust the request body: we only take the order id
      // from it and then read the real order and payment from Razorpay with our own keys.
      if (!payReady) return notConfigured;
      const orderId = String(body?.payload?.order?.entity?.id ?? body?.payload?.payment?.entity?.order_id ?? "");
      if (!/^order_\w+$/.test(orderId)) return ok({ ignored: true });
      let order = null;
      try {
        order = await ourPaidOrder(env, f, orderId);
      } catch (e) {
        // Answer 2xx for anything that is not ours: Razorpay retries failures and can switch off a webhook that keeps failing.
        if (e instanceof UpstreamError && e.who === "razorpay" && e.status === 404) return ok({ ignored: true });
        throw e;
      }
      if (!order) return ok({ ignored: true });
      const list = await rz(env, f, `/v1/orders/${orderId}/payments`);
      const pay = (list?.items ?? []).find((p: any) => p.status === "captured" && /^pay_\w+$/.test(String(p.id)));
      if (!pay) return ok({ ignored: true });
      await recordPurchase(env, f, String(order.notes.user_id).toLowerCase(), order, pay.id, Number(pay.created_at) || now);
      return ok({ ok: true });
    }

    // Everything below needs a logged-in account.
    if (!payReady) return notConfigured;
    const user = await verifyUser(env, f, req.authorization);
    if (!user) return fail(401, "login_required", "Please log in first.");

    if (req.action === "create-order") {
      const pass = isAdmin(env, user) ? { expires: null } : await activePass(env, f, user.id, now);
      if (pass) return { status: 409, body: { error: "already_active", message: "Your pass is already active.", expires: pass.expires } };
      const order = await rz(env, f, "/v1/orders", {
        method: "POST",
        body: JSON.stringify({
          amount: amountPaise(env), currency: "INR",
          receipt: `luv_${Date.now().toString(36)}${randomBytes(3).toString("hex")}`,
          notes: { product: PRODUCT, user_id: user.id },
        }),
      });
      return ok({ orderId: order.id, amount: order.amount, currency: order.currency, keyId: env.RAZORPAY_KEY_ID, email: user.email });
    }

    if (req.action === "verify-payment") {
      const orderId = str("razorpay_order_id"), paymentId = str("razorpay_payment_id"), signature = str("razorpay_signature");
      if (!/^order_\w+$/.test(orderId) || !/^pay_\w+$/.test(paymentId) || !/^[a-f0-9]{64}$/.test(signature)) return fail(400, "bad_request", "Missing or malformed payment details.");
      if (!safeEq(Buffer.from(signature, "hex"), hmac(env.RAZORPAY_KEY_SECRET!, `${orderId}|${paymentId}`))) return fail(403, "bad_signature", "The payment could not be verified.");
      const order = await ourPaidOrder(env, f, orderId, user.id);
      if (!order) return fail(403, "not_paid", "That order is not a completed payment for this account.");
      await recordPurchase(env, f, user.id, order, paymentId, now);
      const pass = await activePass(env, f, user.id, now);
      return ok({ ok: true, expires: pass?.expires ?? null }, grant(user.id, pass?.expires ?? null));
    }
  } catch (e) {
    if (e instanceof UpstreamError && e.who === "razorpay" && e.status === 404) return fail(403, "not_found", "That payment could not be found.");
    return fail(502, "service_error", "A service we depend on did not respond. Please try again in a moment.");
  }

  return fail(404, "unknown_action", "Unknown action.");
}

function safeJson(s: string) { try { return JSON.parse(s); } catch { return null; } }

/* ───────────── Vercel adapter ───────────── */

export default async function handler(req: any, res: any) {
  const header = (k: string) => (Array.isArray(req.headers[k]) ? req.headers[k][0] : req.headers[k]) ?? null;
  const out = await handle(
    { method: req.method ?? "GET", action: String(req.query?.action ?? ""), body: req.body, cookie: header("cookie") ?? "", authorization: header("authorization"), origin: header("origin"), host: header("x-forwarded-host") ?? header("host") },
    process.env,
    fetch,
  );
  res.setHeader("Cache-Control", "no-store");
  if (out.cookie !== undefined) res.setHeader("Set-Cookie", out.cookie);
  res.status(out.status).json(out.body);
}
