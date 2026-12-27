/**
 * Form submission. No backend ships with v1, so by default forms validate and
 * then show a clearly labelled DEMO result: nothing is sent and no success
 * message is shown. To go live, set VITE_FORM_ENDPOINT to any service that
 * accepts a JSON POST (Formspree, Web3Forms, a Cloudflare Worker, Supabase Edge
 * Function, ...). Success is reported only when that endpoint replies 2xx.
 */
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

export type SubmitResult = "sent" | "demo" | "error";

export async function submitForm(kind: "feedback" | "simulation-request", data: Record<string, string>): Promise<SubmitResult> {
  if (!ENDPOINT) return "demo";
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ kind, ...data }),
    });
    return res.ok ? "sent" : "error";
  } catch {
    return "error";
  }
}
