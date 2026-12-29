import { useState, type ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { submitForm, type FormKind, type SubmitResult } from "../lib/forms";

export interface FieldDef {
  name: string;
  label: string;
  type?: "text" | "email" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  list?: string[];       // datalist suggestions for text inputs
  min?: number;          // minimum length when filled
  hint?: string;
}

const input = "mt-1.5 w-full rounded-xl border border-line bg-card px-4 py-2.5 text-ink placeholder:text-muted focus:border-accent aria-[invalid=true]:border-red-500";

export function validate(fields: FieldDef[], v: Record<string, string>) {
  const e: Record<string, string> = {};
  for (const f of fields) {
    const val = (v[f.name] ?? "").trim();
    if (f.required && !val) e[f.name] = `${f.label} is required.`;
    else if (val && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) e[f.name] = "Enter a valid email address, like name@example.com.";
    else if (val && f.min && val.length < f.min) e[f.name] = `Please write at least ${f.min} characters so we can understand.`;
  }
  return e;
}

export function Form({ kind, fields, submitLabel, initial = {} }: { kind: FormKind; fields: FieldDef[]; submitLabel: string; initial?: Record<string, string> }) {
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);

  const set = (n: string, v: string) => setValues((s) => ({ ...s, [n]: v }));

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (busy) return;
    const e = validate(fields, values);
    setErrors(e);
    setResult(null);
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    try {
      const r = await submitForm(kind, values);
      setResult(r);
      if (r.ok) {
        setValues({});
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <input type="hidden" name="form_type" value={kind} />
      <input type="hidden" name="_subject" value={kind === "feedback" ? "LuvUphysics — Feedback" : "LuvUphysics — Simulation Request"} />

      {fields.map((f) => {
        const id = `f-${f.name}`;
        const err = errors[f.name];
        const common = {
          id,
          name: f.name,
          value: values[f.name] ?? "",
          disabled: busy,
          "aria-invalid": !!err,
          "aria-describedby": err ? `${id}-err` : f.hint ? `${id}-hint` : undefined,
          className: input,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(f.name, e.target.value),
        };
        let control: ReactNode;
        if (f.type === "select") {
          control = (
            <select {...common}>
              <option value="">Select…</option>
              {f.options!.map((o) => <option key={o}>{o}</option>)}
            </select>
          );
        } else if (f.type === "textarea") {
          control = <textarea {...common} rows={6} placeholder={f.placeholder} />;
        } else {
          control = <input {...common} type={f.type ?? "text"} placeholder={f.placeholder} list={f.list ? `${id}-list` : undefined} autoComplete={f.type === "email" ? "email" : "off"} />;
        }
        return (
          <div key={f.name}>
            <label htmlFor={id} className="block font-medium text-ink">
              {f.label} {f.required ? <span className="text-red-600 dark:text-red-400" aria-hidden="true">*</span> : <span className="text-sm font-normal text-muted">(optional)</span>}
            </label>
            {control}
            {f.list && <datalist id={`${id}-list`}>{f.list.map((o) => <option key={o} value={o} />)}</datalist>}
            {f.hint && !err && <p id={`${id}-hint`} className="mt-1 text-sm text-muted">{f.hint}</p>}
            {err && <p id={`${id}-err`} className="mt-1 text-sm font-medium text-red-600 dark:text-red-400" role="alert">{err}</p>}
          </div>
        );
      })}

      <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-semibold text-on-accent hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
        {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {busy ? "Sending…" : submitLabel}
      </button>

      <div aria-live="polite">
        {result?.ok && (
          <div className="flex gap-3 rounded-2xl border border-ok/40 bg-ok/10 p-4 text-ink">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ok" aria-hidden="true" />
            <p><strong>Thank you.</strong> {kind === "feedback" ? "Your feedback has been sent." : "Your simulation request has been submitted."}</p>
          </div>
        )}
        {result && !result.ok && (
          <div className="flex gap-3 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-ink" role="alert">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
            <p><strong>Your message was not sent.</strong> {result.message || "The form service did not accept it. Check your connection and try again."}</p>
          </div>
        )}
      </div>
    </form>
  );
}
