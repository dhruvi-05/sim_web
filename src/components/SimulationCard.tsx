import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Lock } from "lucide-react";
import { useAccess } from "../lib/access";
import { getCategory, type Simulation } from "../data/simulations";
import { categoryIcon } from "../lib/icons";
import { StatusBadge, Tag } from "./ui";

export function Thumb({ sim, className = "" }: { sim: Simulation; className?: string }) {
  const cat = getCategory(sim.category);
  const Icon = categoryIcon(cat);
  const [broken, setBroken] = useState(false);
  if (sim.thumbnail && !broken) {
    return <img src={sim.thumbnail} alt="" loading="lazy" decoding="async" onError={() => setBroken(true)} className={`h-full w-full object-cover ${className}`} />;
  }
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-navy ${className}`} aria-hidden="true">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(#2f6bff22 1px,transparent 1px),linear-gradient(90deg,#2f6bff22 1px,transparent 1px)", backgroundSize: "24px 24px" }} />
      <Icon className="relative h-12 w-12 text-cyan/80" strokeWidth={1.5} />
    </div>
  );
}

/** Free demo / locked / unlocked marker for a live simulation. */
export function AccessBadge({ sim }: { sim: Simulation }) {
  const { access, loading } = useAccess();
  if (sim.status !== "live") return null;
  if (sim.free) return <span className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">Free demo</span>;
  // While we are still asking the server about the account, reserve the space instead of flashing "Paid".
  if (loading) return <span className="invisible inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold" aria-hidden="true">Unlocked</span>;
  return access
    ? <span className="inline-flex items-center gap-1 rounded-full bg-ok/15 px-2.5 py-0.5 text-xs font-semibold text-ok"><Check className="h-3 w-3" aria-hidden="true" /> Unlocked</span>
    : <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-muted"><Lock className="h-3 w-3" aria-hidden="true" /> Paid</span>;
}

export function SimulationCard({ sim }: { sim: Simulation }) {
  const cat = getCategory(sim.category);
  const live = sim.status === "live";
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition hover:border-accent">
      <Link to={`/simulations/${sim.slug}`} className="relative block aspect-[16/9] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Thumb sim={sim} className={live ? "" : "opacity-90"} />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-accent">{cat.name}</span>
          <span className="flex flex-wrap items-center justify-end gap-1.5"><AccessBadge sim={sim} /><StatusBadge status={sim.status} /></span>
        </div>
        <h3 className="mt-2 text-xl font-semibold">
          <Link to={`/simulations/${sim.slug}`} className="after:absolute after:inset-0 hover:text-accent">{sim.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted">{sim.description}</p>
        {sim.levels.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{sim.levels.map((l) => <Tag key={l}>{l}</Tag>)}</div>}
        <span className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${live ? "text-accent" : "text-muted"}`}>
          {live ? "Explore Simulation" : "View details"} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
