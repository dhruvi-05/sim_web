import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { PageHeader, btnGhost } from "../components/ui";
import { SimulationGrid } from "../components/SimulationGrid";
import { LoginPrompt, Notice, PASS_FACTS, UnlockButton, useCheckout } from "../components/Checkout";
import { freeSimulations, paidSimulations, labSimulations, conceptSimulations } from "../data/simulations";
import { PRICING, accessLabel, priceLabel } from "../data/pricing";
import { useAccess } from "../lib/access";
import { useAuth } from "../lib/auth";
import { usePageMeta } from "../lib/meta";

const Prose = ({ children }: { children: React.ReactNode }) => (
  <div className="container-x py-12"><div className="prose-copy max-w-3xl space-y-5 text-lg [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:marker:text-accent">{children}</div></div>
);

export function Pricing() {
  usePageMeta({ title: "Pricing", description: `Try one simulation free. Unlock every simulation with a single ${priceLabel} pass, valid for ${accessLabel}.`, path: "/pricing" });
  const checkout = useCheckout();
  const { access, expires, loading, admin } = useAccess();
  const auth = useAuth();
  const demos = freeSimulations();
  const paid = paidSimulations().length;
  return (
    <>
      <PageHeader title="Pricing" intro="Try 3 simulations for free. If they help, one payment unlocks everything." crumbs={[{ label: "Home", to: "/" }, { label: "Pricing" }]} />
      <section className="container-x grid gap-6 py-12 md:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col rounded-3xl border border-line bg-card p-7">
          <p className="text-sm font-semibold text-muted">Free demo</p>
          <p className="mt-2 font-display text-4xl font-bold">{PRICING.symbol}0</p>
          <p className="mt-3 text-muted">
            Open {demos.length} simulations in full, with no payment and no sign-up:
          </p>
          <ul className="mt-3 space-y-1 text-sm text-muted list-disc pl-5 marker:text-accent">
            {demos.map((d) => (
              <li key={d.id}>{d.title}</li>
            ))}
          </ul>
          {demos.length > 0 && (
            <div className="mt-auto pt-6">
              <Link to="/free-demo" className={btnGhost}>
                Open the free demo
              </Link>
            </div>
          )}
        </div>
        <div className="rounded-3xl border-2 border-accent bg-card p-7">
          <p className="text-sm font-semibold text-accent">{PRICING.name}</p>
          <p className="mt-2 font-display text-5xl font-bold">{priceLabel}<span className="ml-2 text-base font-medium text-muted">one-time, valid for {accessLabel}</span></p>
          <ul className="mt-5 space-y-2.5">
            {[`All ${paid} paid simulations: ${labSimulations().length - 1} 3D labs and ${conceptSimulations().length} concept visualisations`, ...PASS_FACTS.slice(1)].map((f) => (
              <li key={f} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-ok" aria-hidden="true" /><span>{f}</span></li>
            ))}
          </ul>
          <div className="mt-7">
            {loading || auth.loading ? null : access ? (
              <p className="rounded-xl bg-ok/10 px-4 py-3 font-medium text-ink">Your pass is active{admin ? " (owner account)" : expires ? ` until ${new Date(expires * 1000).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}` : ""}. <Link to="/3d-labs" className="text-accent underline">Open the 3D Labs</Link></p>
            ) : auth.user ? (
              <UnlockButton checkout={checkout} />
            ) : (
              <LoginPrompt next="/pricing" />
            )}
          </div>
          <Notice msg={checkout.msg} />
        </div>
      </section>
      <Prose>
        <h2>How it works</h2>
        <ul>
          <li><strong>Create a free account</strong> (or log in). Your pass is attached to it.</li>
          <li>Press <strong>Unlock</strong> and pay securely in Razorpay’s payment window. We never see or store your card or UPI details.</li>
          <li>The moment the payment is confirmed, every simulation opens. On any other device, just log in to the same account.</li>
        </ul>
        <h2>Good to know</h2>
        <ul>
          <li>Your pass is for you. Please do not share your login with others.</li>
          <li>The simulations supplement your textbook and teacher. They do not replace them (see the <Link to="/disclaimer" className="text-accent underline">disclaimer</Link>).</li>
          <li>Read the <Link to="/refund-policy" className="text-accent underline">refund policy</Link>, <Link to="/terms" className="text-accent underline">terms</Link> and <Link to="/privacy" className="text-accent underline">privacy policy</Link>.</li>
          <li>Payment problems? Use the <Link to="/contact" className="text-accent underline">contact page</Link> and include your account email and, if you have it, your payment ID.</li>
        </ul>
      </Prose>
    </>
  );
}

export function RefundPolicy() {
  usePageMeta({ title: "Refund and Cancellation Policy", description: "When LuvUphysics refunds a payment, and how to ask.", path: "/refund-policy" });
  return (
    <>
      <PageHeader title="Refund and cancellation policy" crumbs={[{ label: "Home", to: "/" }, { label: "Refund Policy" }]} />
      <Prose>
        <p className="rounded-xl bg-warn-bg px-4 py-3 text-base text-warn-ink"><strong>Template.</strong> Decide what you are willing to offer and have this reviewed before launch.</p>
        <h2>What you are buying</h2>
        <p>The {PRICING.name} is a one-time payment of {priceLabel} for access to the simulations on this site for {accessLabel}. It is digital and switches on straight away. It does not renew automatically, so there is nothing to cancel.</p>
        <h2>When we refund</h2>
        <ul>
          <li>You were charged but access did not switch on, and we cannot fix it.</li>
          <li>You were charged twice for the same pass. We refund the extra payment.</li>
          <li>A technical problem on our side stops the simulations working for you within 7 days of buying, and we cannot fix it.</li>
        </ul>
        <p>Because access is immediate and digital, we do not offer a refund for a change of mind once you have used the simulations.</p>
        <h2>How to ask</h2>
        <p>Use the <Link to="/contact" className="text-accent underline">contact page</Link>, with your account email and, if you have it, your payment ID (shown on your Account page). Approved refunds go back to the original payment method. How long it then takes to reach you depends on your bank.</p>
      </Prose>
    </>
  );
}

export function FreeDemo() {
  usePageMeta({ title: "Free Demo Simulations", description: "Try 3 LuvUphysics simulations for free, with no payment and no sign-up.", path: "/free-demo" });
  return (
    <>
      <PageHeader title="Free demo simulations" intro="Try any of these 3 simulations in full, with no payment and no sign-up." crumbs={[{ label: "Home", to: "/" }, { label: "Pricing", to: "/pricing" }, { label: "Free Demo" }]} />
      <section className="container-x py-12">
        <SimulationGrid items={freeSimulations()} />
      </section>
    </>
  );
}
