import type { Simulation } from "../data/simulations";
import { SimulationCard } from "./SimulationCard";

export function SimulationGrid({ items, empty }: { items: Simulation[]; empty?: string }) {
  if (items.length === 0) {
    return <p className="rounded-2xl border border-dashed border-line p-10 text-center text-muted">{empty ?? "No simulations match."}</p>;
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s) => <li key={s.id} className="flex"><div className="flex w-full"><SimulationCard sim={s} /></div></li>)}
    </ul>
  );
}
