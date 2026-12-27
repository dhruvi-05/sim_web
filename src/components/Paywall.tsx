import { Link } from "react-router-dom";
import { Check, Lock } from "lucide-react";
import type { Simulation } from "../data/simulations";
import { freeSimulations, paidSimulations } from "../data/simulations";
import { priceLabel } from "../data/pricing";
import { useAuth } from "../lib/auth";
import { Thumb } from "./SimulationCard";
import { LoginPrompt, Notice, PASS_FACTS, UnlockButton, useCheckout } from "./Checkout";
import { btnGhost } from "./ui";

/** Shown instead of the simulation when the visitor has no active pass. */
export function Paywall({ sim }: { sim: Simulation }) {
  const checkout = useCheckout();
  const auth = useAuth();
  const demo = freeSimulations()[0];
  const total = paidSimulations().length + freeSimulations().length;
  return (
    <section className="container-x py-8" aria-label="Unlock this simulation">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-card md:grid-cols-[1.05fr_1fr]">
        <div className="relative min-h-56">
          <div className="absolute inset-0 [&_img]:blur-[2px] [&_img]:brightness-75"><Thumb sim={sim} /></div>
          <div className="absolute inset-0 flex items-center justify-center bg-navy/30">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-navy shadow-lg"><Lock className="h-7 w-7" aria-hidden="true" /></span>
          </div>
        </div>
        <div className="p-6 md:p-9">
          <p className="text-sm font-semibold text-accent">Paid simulation</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Unlock {sim.title} and all {total - 1} other paid simulations</h2>
          <ul className="mt-5 space-y-2.5">
            {PASS_FACTS.map((f) => (
              <li key={f} className="flex gap-2.5 text-ink"><Check className="mt-1 h-4 w-4 shrink-0 text-ok" aria-hidden="true" /><span>{f}</span></li>
            ))}
          </ul>
          <div className="mt-7">
            {auth.loading ? null : auth.user ? (
              <>
                <p className="mb-3 text-sm text-muted">Logged in as <strong className="text-ink">{auth.user.email}</strong></p>
                <UnlockButton checkout={checkout} />
              </>
            ) : (
              <LoginPrompt next={`/simulations/${sim.slug}`} />
            )}
            {demo && <div className="mt-3"><Link to={`/simulations/${demo.slug}`} className={btnGhost}>Try the free demo first</Link></div>}
          </div>
          <p className="mt-3 text-sm text-muted">Price {priceLabel}. See <Link to="/pricing" className="text-accent underline">pricing</Link> and the <Link to="/refund-policy" className="text-accent underline">refund policy</Link>.</p>
          <Notice msg={checkout.msg} />
        </div>
      </div>
    </section>
  );
}

/** One-time banner after a successful unlock. */
export function AccessNotice({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="border-b border-ok/30 bg-ok/10">
      <div className="container-x flex items-start justify-between gap-4 py-3 text-sm">
        <p className="flex gap-2 text-ink"><Check className="mt-0.5 h-4 w-4 shrink-0 text-ok" aria-hidden="true" />{message}</p>
        <button onClick={onClose} className="shrink-0 font-semibold text-accent hover:underline">Dismiss</button>
      </div>
    </div>
  );
}
