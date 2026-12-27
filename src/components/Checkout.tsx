import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, CheckCircle2, Info, Loader2, Lock } from "lucide-react";
import { PRICING, accessLabel, priceLabel } from "../data/pricing";
import { confirmPayment, startCheckout, type PayResult, type PaymentProof } from "../lib/checkout";
import { useAccess } from "../lib/access";
import { useAuth } from "../lib/auth";

type Msg = { kind: "ok" | "error" | "info"; text: string } | null;
const fmtDate = (sec: number) => new Date(sec * 1000).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });

/** Shared by the paywall, the Pricing page and the Account page: the Unlock button and its outcome messages. */
export function useCheckout() {
  const { refresh, setNotice } = useAccess();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);
  const [pending, setPending] = useState<PaymentProof | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  async function settle(r: PayResult) {
    setPending(null);
    switch (r.status) {
      case "paid":
        setNotice(`Payment received. Your pass is active${r.expires ? ` until ${fmtDate(r.expires)}` : ""} and all simulations are unlocked on your account.`);
        await refresh();
        break;
      case "already_active": setNotice("Your pass is already active, so you have not been charged again."); await refresh(); break;
      case "dismissed": break;
      case "failed": setMsg({ kind: "error", text: r.message }); break;
      case "login_required": setMsg({ kind: "info", text: "Please log in first. Your payment is attached to your account." }); break;
      case "not_configured": setMsg({ kind: "info", text: "Online payment is not switched on yet. Please check back soon." }); break;
      case "verify_failed":
        setPending(r.proof);
        setMsg({ kind: "error", text: `Your payment went through (payment ID ${r.paymentId}) but we could not switch on your access yet. Please do not pay again. It usually confirms by itself within a few minutes, or press “Check again”. If it still has not worked, contact us with this payment ID.` });
        // The payment is also reported to us by Razorpay in the background, so look again a few times.
        timers.current = [5, 20, 60, 120].map((s) => window.setTimeout(() => void refresh(), s * 1000));
        break;
    }
  }

  async function unlock() {
    setBusy(true); setMsg(null);
    await settle(await startCheckout());
    setBusy(false);
  }
  async function checkAgain() {
    if (!pending) return;
    setBusy(true); setMsg(null);
    // Razorpay also reports the payment to us in the background, so the purchase may already be recorded.
    if (await refresh()) { setPending(null); setNotice("Your payment has been confirmed and your pass is active."); setBusy(false); return; }
    await settle(await confirmPayment(pending));
    setBusy(false);
  }
  return { busy, msg, unlock, checkAgain, pending };
}

export function Notice({ msg }: { msg: Msg }) {
  if (!msg) return <div aria-live="polite" />;
  const Icon = msg.kind === "ok" ? CheckCircle2 : msg.kind === "error" ? AlertTriangle : Info;
  const tone = msg.kind === "error" ? "border-red-500/40 bg-red-500/10" : msg.kind === "ok" ? "border-ok/40 bg-ok/10" : "border-line bg-warn-bg text-warn-ink";
  return (
    <div aria-live="polite">
      <div className={`mt-4 flex gap-3 rounded-2xl border p-4 text-sm ${tone}`} role={msg.kind === "error" ? "alert" : "status"}>
        <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <p>{msg.text}</p>
      </div>
    </div>
  );
}

export function UnlockButton({ checkout, label, className = "" }: { checkout: ReturnType<typeof useCheckout>; label?: string; className?: string }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <button type="button" onClick={checkout.unlock} disabled={checkout.busy}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition hover:opacity-90 disabled:opacity-60 ${className}`}>
        {checkout.busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Lock className="h-4 w-4" aria-hidden="true" />}
        {checkout.busy ? "Please wait…" : label ?? `Unlock everything for ${priceLabel}`}
      </button>
      {checkout.pending && (
        <button type="button" onClick={checkout.checkAgain} disabled={checkout.busy} className="rounded-full border border-line px-5 py-3 font-semibold text-ink hover:bg-soft disabled:opacity-60">Check again</button>
      )}
    </span>
  );
}

/** What a visitor who is not logged in sees instead of the Unlock button. */
export function LoginPrompt({ next }: { next: string }) {
  const { configured } = useAuth();
  if (!configured) return <Notice msg={{ kind: "info", text: "Accounts and payments are not switched on yet. Please check back soon." }} />;
  const q = encodeURIComponent(next);
  return (
    <div>
      <p className="mb-4 text-muted">Create a free account first, then pay once. Your pass stays with your account, so you can log in on any device.</p>
      <div className="flex flex-wrap gap-3">
        <Link to={`/login?mode=signup&next=${q}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition hover:opacity-90">Create account to unlock</Link>
        <Link to={`/login?next=${q}`} className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 font-semibold text-ink transition hover:bg-soft">Log in</Link>
      </div>
    </div>
  );
}

export const PASS_FACTS = [
  `One payment of ${priceLabel}, no subscription and no automatic renewal`,
  `Every simulation on the site, valid for ${accessLabel} from purchase`,
  "Pay by UPI, card or net banking through Razorpay",
  "Tied to your account: log in on any device and it is there, with nothing to copy or remember",
];
export { PRICING };
