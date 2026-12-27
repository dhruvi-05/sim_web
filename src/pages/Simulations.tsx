import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { LEVELS, SIMULATIONS, getCategory, type CategoryId, type Level } from "../data/simulations";
import { PageHeader } from "../components/ui";
import { SimulationGrid } from "../components/SimulationGrid";
import { CategoryFilter } from "../components/CategoryFilter";
import { SearchBar, matchesQuery } from "../components/SearchBar";
import { usePageMeta } from "../lib/meta";

const select = "rounded-xl border border-line bg-card px-3 py-2 text-sm text-ink";

export default function Simulations() {
  usePageMeta({ title: "Physics Simulations Library", description: "Browse interactive Physics simulations by topic, level and availability. Search by name, filter by category and open live simulations in your browser.", path: "/simulations" });
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") ?? "";
  const cat = (sp.get("category") ?? "") as CategoryId | "";
  const level = (sp.get("level") ?? "") as Level | "";
  const status = sp.get("status") ?? "";
  const sort = sp.get("sort") ?? "live";

  const update = (k: string, v: string) => {
    const n = new URLSearchParams(sp);
    v ? n.set(k, v) : n.delete(k);
    setSp(n, { replace: true });
  };

  const items = useMemo(() => {
    const list = SIMULATIONS.filter((s) =>
      (!cat || s.category === cat) &&
      (!level || s.levels.includes(level)) &&
      (!status || s.status === status) &&
      (!q.trim() || matchesQuery(q, [s.title, s.description, getCategory(s.category).name, ...s.keywords])),
    );
    const byTitle = (a: string, b: string) => a.localeCompare(b);
    return list.sort((a, b) =>
      sort === "za" ? byTitle(b.title, a.title)
      : sort === "az" ? byTitle(a.title, b.title)
      : (a.status === b.status ? byTitle(a.title, b.title) : a.status === "live" ? -1 : 1),
    );
  }, [q, cat, level, status, sort]);

  const filtered = !!(q || cat || level || status);

  return (
    <>
      <PageHeader title="Simulations" intro="Open a live simulation, or see what is planned. Each simulation runs in your browser with nothing to install." crumbs={[{ label: "Home", to: "/" }, { label: "Simulations" }]} />
      <section className="container-x py-10">
        <div className="space-y-5">
          <div className="max-w-xl"><SearchBar id="lib-search" value={q} onChange={(v) => update("q", v)} placeholder="Search by name, topic or keyword" /></div>
          <CategoryFilter value={cat} onChange={(v) => update("category", v)} />
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-muted">Level
              <select className={select} value={level} onChange={(e) => update("level", e.target.value)}>
                <option value="">All levels</option>
                {LEVELS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm text-muted">Availability
              <select className={select} value={status} onChange={(e) => update("status", e.target.value)}>
                <option value="">All</option>
                <option value="live">Live</option>
                <option value="coming-soon">Coming soon</option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm text-muted">Sort
              <select className={select} value={sort} onChange={(e) => update("sort", e.target.value === "live" ? "" : e.target.value)}>
                <option value="live">Live first</option>
                <option value="az">A to Z</option>
                <option value="za">Z to A</option>
              </select>
            </label>
            {filtered && <button className="text-sm font-medium text-accent hover:underline" onClick={() => setSp({}, { replace: true })}>Clear filters</button>}
          </div>
        </div>
        <p className="mb-5 mt-8 text-sm text-muted" aria-live="polite">{items.length} {items.length === 1 ? "simulation" : "simulations"}{filtered ? " match your filters" : ""}</p>
        <SimulationGrid items={items} empty="No simulations match these filters. Try clearing a filter, or request the simulation you need." />
      </section>
    </>
  );
}

