import { PRICING, accessLabel } from "../data/pricing";
import { getToken } from "./supabase";

/** The parts of Razorpay's Checkout.js that we use. */
interface RazorpayInstance { open(): void; on(event: string, cb: (r: any) => void): void }
declare global { interface Window { Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance } }

export interface PaymentProof { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }

export type PayResult =
  | { status: "paid"; expires: number | null }
  | { status: "dismissed" }
  | { status: "failed"; message: string }
  | { status: "login_required" }
  | { status: "already_active" }
  /** Money was taken but the server has not confirmed it yet. Keep the proof so it can be retried. */
  | { status: "verify_failed"; paymentId: string; proof: PaymentProof; message: string }
  | { status: "not_configured" };

export async function post(action: string, body: unknown = {}) {
  const token = await getToken();
  const r = await fetch(`/api/${action}`, {
    method: "POST", credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });
  let json: Record<string, any> = {};
  try { json = await r.json(); } catch { /* not JSON */ }
  return { status: r.status, json };
}

function loadCheckoutScript() {
  return new Promise<void>((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("script"));
    document.head.appendChild(s);
  });
}

/** Asks the server to confirm a payment. Safe to repeat: the same payment is only ever recorded once. */
export async function confirmPayment(proof: PaymentProof): Promise<PayResult> {
  try {
    const v = await post("verify-payment", proof);
    if (v.status === 200) return { status: "paid", expires: v.json.expires ?? null };
    if (v.status === 401) return { status: "login_required" };
    return { status: "verify_failed", paymentId: proof.razorpay_payment_id, proof, message: v.json.message ?? "Verification failed." };
  } catch {
    return { status: "verify_failed", paymentId: proof.razorpay_payment_id, proof, message: "Could not reach the server to confirm the payment." };
  }
}

/** Creates an order for the logged-in account, opens Razorpay's payment window, then has the server verify the result. */
export async function startCheckout(): Promise<PayResult> {
  let order;
  try { order = await post("create-order"); } catch { return { status: "failed", message: "Could not reach the server. Check your connection and try again." }; }
  if (order.status === 503) return { status: "not_configured" };
  if (order.status === 401) return { status: "login_required" };
  if (order.status === 409) return { status: "already_active" };
  if (order.status !== 200) return { status: "failed", message: order.json.message ?? "Could not start the payment. Please try again." };

  try { await loadCheckoutScript(); } catch { return { status: "failed", message: "The payment window could not load. Check your connection or turn off any ad blocker for this site, then try again." }; }

  return new Promise<PayResult>((resolve) => {
    let settled = false, lastError = "";
    const finish = (r: PayResult) => { if (!settled) { settled = true; resolve(r); } };
    const rzp = new window.Razorpay!({
      key: order.json.keyId,
      order_id: order.json.orderId,
      amount: order.json.amount,
      currency: order.json.currency,
      name: "LuvUphysics",
      description: `${PRICING.name} (${accessLabel})`,
      prefill: { email: order.json.email },
      theme: { color: "#1f55e0" },
      // The payment is made. The server now checks Razorpay's signature before granting access.
      handler: async (resp: PaymentProof) => finish(await confirmPayment(resp)),
      modal: { ondismiss: () => finish(lastError ? { status: "failed", message: lastError } : { status: "dismissed" }) },
    });
    // A failed attempt can be retried inside the same window, so only remember it.
    rzp.on("payment.failed", (r: any) => { lastError = r?.error?.description ?? "The payment did not go through."; });
    rzp.open();
  });
}
