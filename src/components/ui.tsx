import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {it.to ? <Link to={it.to} className="hover:text-accent hover:underline">{it.label}</Link> : <span aria-current="page" className="text-ink">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ title, intro, crumbs, children }: { title: string; intro?: string; crumbs?: { label: string; to?: string }[]; children?: ReactNode }) {
  return (
    <section className="border-b border-line bg-soft">
      <div className="container-x py-10 md:py-14">
        {crumbs && <div className="mb-4"><Breadcrumbs items={crumbs} /></div>}
        <h1 className="max-w-3xl text-4xl font-bold md:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function StatusBadge({ status }: { status: "live" | "coming-soon" }) {
  return status === "live" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-ok/15 px-2.5 py-0.5 text-xs font-semibold text-ok">
      <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" /> Live
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-warn-bg px-2.5 py-0.5 text-xs font-semibold text-warn-ink">Coming soon</span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{children}</span>;
}

export const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition hover:opacity-90";
export const btnGhost = "inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-ink transition hover:bg-soft";
