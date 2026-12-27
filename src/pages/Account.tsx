import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, LogOut } from "lucide-react";
import { PageHeader } from "../components/ui";
import { Notice, UnlockButton, useCheckout } from "../components/Checkout";
import { googleEnabled, getClient, safeNext } from "../lib/supabase";
import { useAuth } from "../lib/auth";
import { useAccess } from "../lib/access";
import { usePageMeta } from "../lib/meta";
import { priceLabel } from "../data/pricing";

type Msg = { kind: "ok" | "error" | "info"; text: string } | null;
const field = "mt-1.5 w-full rounded-xl border border-line bg-card px-4 py-2.5 text-ink placeholder:text-muted focus:border-accent";
const primary = "inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition hover:opacity-90 disabled:opacity-60";
const fmt = (d: string | number) => new Date(typeof d === "number" ? d * 1000 : d).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });

function PasswordField({ value, onChange, label = "Password", autoComplete }: { value: string; onChange: (v: string) => void; label?: string; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <label className="block text-sm font-medium">{label}
      <span className="relative block">
        <input className={`${field} pr-12`} type={show ? "text" : "password"} value={value} onChange={(e) => onChange(e.target.value)} autoComplete={autoComplete} minLength={8} required />
        <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink" aria-label={show ? "Hide password" : "Show password"}>
          {show ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
        </button>
      </span>
    </label>
  );
}

export function Login() {
  usePageMeta({ title: "Log in", description: "Log in or create your LuvUphysics account.", path: "/login", noindex: true });
  const auth = useAuth();
  const nav = useNavigate();
  const [sp] = useSearchParams();
  const next = safeNext(sp.get("next"));
  const [mode, setMode] = useState<"login" | "signup" | "forgot">(sp.get("mode") === "signup" ? "signup" : sp.get("mode") === "forgot" ? "forgot" : "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => { if (auth.user && !auth.recovery) nav(next, { replace: true }); }, [auth.user, auth.recovery, next, nav]);

  const switchTo = (m: typeof mode) => { setMode(m); setMsg(null); setCanResend(false); };

  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null); setCanResend(false);
    const mail = email.trim();
    if (mode === "login") {
      const r = await auth.signIn(mail, password);
      if (!r.ok) { setMsg({ kind: "error", text: r.message }); setCanResend(r.code === "email_not_confirmed"); }
    } else if (mode === "signup") {
      const r = await auth.signUp(mail, password);
      if (!r.ok) { setMsg({ kind: "error", text: r.message }); setCanResend(false); }
      else if (r.needsConfirmation) { setMsg({ kind: "ok", text: `We sent a confirmation link to ${mail}. Open it to finish creating your account, then come back and log in. Check your spam folder if it does not arrive.` }); setCanResend(true); }
    } else {
      const r = await auth.requestPasswordReset(mail);
      setMsg(r.ok ? { kind: "ok", text: "If an account exists for that email, a link to reset your password is on its way. Check your spam folder too." } : { kind: "error", text: r.message });
    }
    setBusy(false);
  }

  async function resend() {
    setBusy(true);
    const r = await auth.resendConfirmation(email.trim());
    setMsg(r.ok ? { kind: "ok", text: "Sent again. Please check your inbox and spam folder." } : { kind: "error", text: r.message });
    setBusy(false);
  }

  const title = mode === "signup" ? "Create your account" : mode === "forgot" ? "Reset your password" : "Log in";
  return (
    <>
      <PageHeader title={title} intro={mode === "signup" ? "One free account for all your simulations. You will need it to buy the pass." : mode === "forgot" ? "Enter your email and we will send you a link." : "Welcome back. Log in to open the simulations you have paid for."} crumbs={[{ label: "Home", to: "/" }, { label: title }]} />
      <section className="container-x py-12">
        <div className="max-w-md">
          {!auth.configured ? (
            <Notice msg={{ kind: "info", text: "Accounts are not switched on yet. Please check back soon." }} />
          ) : (
            <>
              {googleEnabled && mode !== "forgot" && (
                <>
                  <button type="button" onClick={async () => { const r = await auth.signInWithGoogle(next); if (!r.ok) setMsg({ kind: "error", text: r.message }); }}
                    className="flex w-full items-center justify-center gap-3 rounded-full border border-line px-6 py-3 font-semibold text-ink hover:bg-soft">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.6z" /><path fill="#34A853" d="M12 24c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.4 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A12 12 0 0 0 12 24z" /><path fill="#FBBC05" d="M5.6 14.7a7.2 7.2 0 0 1 0-4.6v-3H1.8a12 12 0 0 0 0 10.7l3.8-3.1z" /><path fill="#EA4335" d="M12 4.8c1.7 0 3.2.6 4.4 1.7l3.3-3.3A12 12 0 0 0 1.8 7.1l3.8 3C6.5 6.8 9 4.8 12 4.8z" /></svg>
                    Continue with Google
                  </button>
                  <p className="my-5 text-center text-sm text-muted">or use your email</p>
                </>
              )}
              <form onSubmit={submit} className="space-y-4">
                <label className="block text-sm font-medium">Email
                  <input className={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
                </label>
                {mode !== "forgot" && <PasswordField value={password} onChange={setPassword} autoComplete={mode === "signup" ? "new-password" : "current-password"} />}
                {mode === "signup" && <p className="text-sm text-muted">At least 8 characters.</p>}
                <button disabled={busy} className={`${primary} w-full`}>{busy ? "Please wait…" : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : "Log in"}</button>
              </form>
              <Notice msg={msg} />
              {canResend && <button onClick={resend} disabled={busy} className="mt-3 text-sm font-medium text-accent underline">Send the confirmation email again</button>}
              <div className="mt-6 space-y-2 text-sm text-muted">
                {mode === "login" && <p><button onClick={() => switchTo("forgot")} className="font-medium text-accent underline">Forgot your password?</button></p>}
                {mode === "login" ? <p>New here? <button onClick={() => switchTo("signup")} className="font-medium text-accent underline">Create an account</button></p> : <p>Already have an account? <button onClick={() => switchTo("login")} className="font-medium text-accent underline">Log in</button></p>}
                <p>By creating an account you agree to the <Link to="/terms" className="text-accent underline">terms</Link> and <Link to="/privacy" className="text-accent underline">privacy policy</Link>.</p>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

interface Purchase { razorpay_payment_id: string; amount_paise: number; starts_at: string; expires_at: string; source: string }

export function Account() {
  usePageMeta({ title: "Your account", description: "Your LuvUphysics account and pass.", path: "/account", noindex: true });
  const auth = useAuth();
  const access = useAccess();
  const checkout = useCheckout();
  const [purchases, setPurchases] = useState<Purchase[] | null>(null);
  const [pw, setPw] = useState("");
  const [pwMsg, setPwMsg] = useState<Msg>(null);
  const [busy, setBusy] = useState(false);
  const userId = auth.user?.id;

  useEffect(() => {
    if (!userId) return;
    let alive = true;
    (async () => {
      try {
        const { data } = await (await getClient()).from("purchases").select("razorpay_payment_id,amount_paise,starts_at,expires_at,source").order("starts_at", { ascending: false }).limit(10);
        if (alive) setPurchases((data as Purchase[]) ?? []);
      } catch { if (alive) setPurchases([]); }
    })();
    return () => { alive = false; };
  }, [userId, access.access]);

  if (!auth.loading && !auth.user) return <Navigate to="/login?next=/account" replace />;
  if (!auth.user) return <section className="container-x py-24 text-center text-muted" role="status">Loading…</section>;

  async function changePassword(e: FormEvent) {
    e.preventDefault(); setBusy(true); setPwMsg(null);
    const r = await auth.updatePassword(pw);
    setPwMsg(r.ok ? { kind: "ok", text: "Password updated." } : { kind: "error", text: r.message });
    if (r.ok) setPw("");
    setBusy(false);
  }

  return (
    <>
      <PageHeader title="Your account" crumbs={[{ label: "Home", to: "/" }, { label: "Account" }]} />
      <section className="container-x grid gap-8 py-12 md:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-3xl border border-line bg-card p-6">
            <p className="text-sm font-semibold text-muted">Logged in as</p>
            <p className="mt-1 break-all font-display text-xl font-semibold">{auth.user.email}</p>
            <button onClick={() => auth.signOut()} className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2 text-sm font-semibold hover:bg-soft"><LogOut className="h-4 w-4" aria-hidden="true" /> Log out</button>
          </div>
          <div className={`rounded-3xl border p-6 ${access.access ? "border-ok/40 bg-ok/10" : "border-line bg-card"}`}>
            <p className="text-sm font-semibold text-muted">Your pass</p>
            {access.loading ? <p className="mt-2 text-muted">Checking…</p> : access.access ? (
              <>
                <p className="mt-1 font-display text-xl font-semibold">Active{access.admin ? " (owner account)" : access.expires ? ` until ${fmt(access.expires)}` : ""}</p>
                <p className="mt-1 text-muted">All simulations are unlocked on this account. <Link to="/3d-labs" className="text-accent underline">Open the 3D Labs</Link></p>
              </>
            ) : (
              <>
                <p className="mt-1 font-display text-xl font-semibold">No active pass</p>
                <p className="mt-1 text-muted">One payment of {priceLabel} unlocks every paid simulation.</p>
                <div className="mt-4"><UnlockButton checkout={checkout} /></div>
                <Notice msg={checkout.msg} />
              </>
            )}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-3xl border border-line bg-card p-6">
            <h2 className="text-lg font-semibold">Your payments</h2>
            {purchases === null ? <p className="mt-2 text-muted">Loading…</p> : purchases.length === 0 ? <p className="mt-2 text-muted">No payments yet.</p> : (
              <ul className="mt-3 divide-y divide-line text-sm">
                {purchases.map((p) => (
                  <li key={p.razorpay_payment_id} className="py-3">
                    <p className="font-medium">{p.source === "manual" ? "Access granted by LuvUphysics" : `₹${(p.amount_paise / 100).toFixed(0)} paid on ${fmt(p.starts_at)}`}</p>
                    <p className="text-muted">Valid until {fmt(p.expires_at)}{p.source === "razorpay" && <> · Payment ID <span className="break-all font-mono">{p.razorpay_payment_id}</span></>}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <form onSubmit={changePassword} className="space-y-3 rounded-3xl border border-line bg-card p-6">
            <h2 className="text-lg font-semibold">Change password</h2>
            <PasswordField label="New password" value={pw} onChange={setPw} autoComplete="new-password" />
            <button disabled={busy} className={primary}>{busy ? "Saving…" : "Update password"}</button>
            <Notice msg={pwMsg} />
          </form>
        </div>
      </section>
    </>
  );
}

export function ResetPassword() {
  usePageMeta({ title: "Choose a new password", description: "Choose a new password for your LuvUphysics account.", path: "/reset-password", noindex: true });
  const auth = useAuth();
  const nav = useNavigate();
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);

  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const r = await auth.updatePassword(pw);
    if (r.ok) { setMsg({ kind: "ok", text: "Password updated. Taking you to your account…" }); window.setTimeout(() => nav("/account", { replace: true }), 1400); }
    else setMsg({ kind: "error", text: r.message });
    setBusy(false);
  }
  return (
    <>
      <PageHeader title="Choose a new password" crumbs={[{ label: "Home", to: "/" }, { label: "New password" }]} />
      <section className="container-x py-12">
        <div className="max-w-md">
          {auth.loading ? <p className="text-muted" role="status">Loading…</p> : auth.user ? (
            <form onSubmit={submit} className="space-y-4">
              <PasswordField label="New password" value={pw} onChange={setPw} autoComplete="new-password" />
              <p className="text-sm text-muted">At least 8 characters.</p>
              <button disabled={busy} className={`${primary} w-full`}>{busy ? "Saving…" : "Save new password"}</button>
              <Notice msg={msg} />
            </form>
          ) : (
            <Notice msg={{ kind: "info", text: "This reset link has expired or was already used. Please ask for a new one." }} />
          )}
          {!auth.loading && !auth.user && <p className="mt-4"><Link to="/login?mode=forgot" className="font-medium text-accent underline">Send me a new reset link</Link></p>}
        </div>
      </section>
    </>
  );
}
