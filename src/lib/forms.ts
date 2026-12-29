/**
 * Form submission via Formspree AJAX JSON endpoint.
 * Success is reported only when Formspree responds 2xx without validation errors.
 * Can be overridden by setting VITE_FORM_ENDPOINT in the environment.
 */
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjyrllee";
const ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim() || FORMSPREE_ENDPOINT;

export type FormKind = "feedback" | "simulation-request";

export interface SubmitResult {
  ok: boolean;
  message?: string;
}

const FORM_META: Record<FormKind, { label: string; subject: string }> = {
  feedback: { label: "Feedback", subject: "LuvUphysics — Feedback" },
  "simulation-request": { label: "Simulation Request", subject: "LuvUphysics — Simulation Request" },
};

export async function submitForm(kind: FormKind, data: Record<string, string>): Promise<SubmitResult> {
  const cleaned: Record<string, string> = {};
  for (const [k, v] of Object.entries(data)) {
    const trimmed = v.trim();
    if (trimmed) cleaned[k] = trimmed;
  }

  const meta = FORM_META[kind];
  const payload = {
    form_type: kind,
    form_label: meta.label,
    _subject: meta.subject,
    source_page: typeof window !== "undefined" ? window.location.pathname : "",
    ...cleaned,
  };

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      return { ok: true };
    }

    try {
      const body = (await res.json()) as { error?: string; errors?: Array<{ message?: string }> };
      const detail = body.errors?.map((e) => e.message).filter(Boolean).join(" ") || body.error;
      return { ok: false, message: detail };
    } catch {
      return { ok: false };
    }
  } catch {
    return { ok: false, message: "Network error. Please check your connection and try again." };
  }
}
