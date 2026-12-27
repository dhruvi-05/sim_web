import { PageHeader } from "../components/ui";
import { SimulationCard } from "../components/SimulationCard";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { CATEGORIES, conceptSimulations, getCategory, labSimulations, type Category, type CategoryId } from "../data/simulations";
import { SearchBar, matchesQuery } from "../components/SearchBar";
import { categoryIcon } from "../lib/icons";
import { usePageMeta } from "../lib/meta";
import NotFound from "./NotFound";

const conceptsIn = (id: CategoryId) => conceptSimulations().filter((s) => s.category === id);

/** Explore Simulations landing page: the categories. Click one to see its simulations. */
export function ComplexConceptsPage() {
  usePageMeta({
    title: "Explore Simulations",
    description: "Explore major Physics categories through interactive simulations and visualisations.",
    path: "/complex-concepts",
  });
  return (
    <>
      <PageHeader
        title="Explore Simulations"
        intro="Explore major Physics categories through interactive visualisations and simulations."
        crumbs={[{ label: "Home", to: "/" }, { label: "Explore Simulations" }]}
      />
      <section className="container-x py-12">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((c) => {
            const Icon = categoryIcon(c);
            const n = conceptsIn(c.id).length;
            return (
              <li key={c.id}>
                <Link to={`/complex-concepts/${c.id}`} className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  <h2 className="mt-4 text-lg font-semibold group-hover:text-accent">{c.name}</h2>
                  <p className="mt-1 flex-1 text-sm text-muted">{c.blurb}</p>
                  <p className="mt-4 text-sm font-medium text-ink">{n > 0 ? `${n} ${n === 1 ? "simulation" : "simulations"}` : "Coming soon"}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

/** One category of Explore Simulations: its simulations. */
export function ComplexConceptsCategoryPage() {
  const { id = "" } = useParams();
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat) return <NotFound />;
  return <CategoryView cat={cat} />;
}

function CategoryView({ cat }: { cat: Category }) {
  const sims = conceptsIn(cat.id);
  usePageMeta({
    title: `${cat.name}: Explore Simulations`,
    description: `${cat.blurb} Interactive ${cat.name.toLowerCase()} simulations and visualisations.`,
    path: `/complex-concepts/${cat.id}`,
    noindex: sims.length === 0,
  });
  return (
    <>
      <PageHeader
        title={cat.name}
        intro={cat.blurb}
        crumbs={[{ label: "Home", to: "/" }, { label: "Explore Simulations", to: "/complex-concepts" }, { label: cat.name }]}
      />
      <section className="container-x py-12">
        {sims.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sims.map((s) => (
              <SimulationCard key={s.id} sim={s} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-card p-8 text-center">
            <p className="text-lg font-semibold text-ink">Simulations for {cat.name} are coming soon.</p>
            <p className="mt-1 text-sm text-muted">Is there one you would like to see? <Link to="/request-simulation" className="font-medium text-accent underline">Request a simulation</Link>.</p>
          </div>
        )}
        <Link to="/complex-concepts" className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All categories
        </Link>
      </section>
    </>
  );
}

export function Labs3DPage() {
  usePageMeta({
    title: "3D Labs",
    description: "Interactive 3D Physics laboratory experiments you can explore directly in your browser.",
    path: "/3d-labs",
  });
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") ?? "";
  const all = labSimulations();
  const live = all.filter((s) => !q.trim() || matchesQuery(q, [s.title, s.description, getCategory(s.category).name, ...s.keywords]));
  const setQ = (v: string) => {
    const n = new URLSearchParams(sp);
    v ? n.set("q", v) : n.delete("q");
    setSp(n, { replace: true });
  };
  return (
    <>
      <PageHeader
        title="3D Labs"
        intro="Virtual laboratory experiments you can run in your browser: set up the apparatus, record your readings and work out the result."
        crumbs={[{ label: "Home", to: "/" }, { label: "3D Labs" }]}
      />
      <section className="container-x py-12">
        {all.length > 0 && (
          <div className="mb-8 max-w-xl">
            <SearchBar id="labs-search" value={q} onChange={setQ} placeholder="Search 3D Labs by name, topic or keyword" />
            <p className="mt-3 text-sm text-muted" aria-live="polite">
              {q.trim() ? `${live.length} of ${all.length} labs match` : `${all.length} labs`}
            </p>
          </div>
        )}
        {live.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {live.map((s) => (
              <SimulationCard key={s.id} sim={s} />
            ))}
          </div>
        ) : all.length > 0 ? (
          <div className="rounded-2xl border border-line bg-card p-8 text-center">
            <p className="text-lg font-semibold text-ink">No labs match “{q.trim()}”.</p>
            <p className="mt-1 text-sm text-muted">
              Try a different word, or{" "}
              <button type="button" onClick={() => setQ("")} className="font-medium text-accent underline">clear the search</button>.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-card p-8 text-center">
            <p className="text-lg font-semibold text-ink">New 3D Labs coming soon.</p>
            <p className="mt-1 text-sm text-muted">Virtual laboratory experiments are currently being prepared.</p>
          </div>
        )}
      </section>
    </>
  );
}
