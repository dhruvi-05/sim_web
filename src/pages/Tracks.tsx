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

/** Complex Concepts landing page: the categories. Click one to see its simulations. */
export function ComplexConceptsPage() {
  usePageMeta({
    title: "Complex Concepts",
    description: "Explore major Physics categories through interactive simulations and visualisations.",
    path: "/complex-concepts",
  });
  return (
    <>
      <PageHeader
        title="Complex Concepts"
        intro="Explore major Physics categories through interactive visualisations and simulations."
        crumbs={[{ label: "Home", to: "/" }, { label: "Complex Concepts" }]}
      />
      <section className="container-x py-12">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((c) => {
            const Icon = categoryIcon(c);
            return (
              <li key={c.id}>
                <Link to={`/complex-concepts/${c.id}`} className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  <h2 className="mt-4 text-lg font-semibold group-hover:text-accent">{c.name}</h2>
                  <p className="mt-1 flex-1 text-sm text-muted">{c.blurb}</p>
                  <p className="mt-4 text-sm font-medium text-muted">Coming soon</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

/** One category of Complex Concepts: its simulations. */
export function ComplexConceptsCategoryPage() {
  const { id = "" } = useParams();
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat) return <NotFound />;
  return <CategoryView cat={cat} />;
}

function CategoryView({ cat }: { cat: Category }) {
  const previewSim = conceptsIn(cat.id).find((s) => s.thumbnail);
  const Icon = categoryIcon(cat);
  usePageMeta({
    title: `${cat.name}: Complex Concepts`,
    description: `${cat.blurb} Interactive ${cat.name.toLowerCase()} simulations and visualisations.`,
    path: `/complex-concepts/${cat.id}`,
    noindex: true,
  });
  return (
    <>
      <PageHeader
        title={cat.name}
        intro={cat.blurb}
        crumbs={[{ label: "Home", to: "/" }, { label: "Complex Concepts", to: "/complex-concepts" }, { label: cat.name }]}
      />
      <section className="container-x py-12">
        <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-line bg-card">
          <div className="relative aspect-[16/9] overflow-hidden bg-navy">
            {previewSim?.thumbnail ? (
              <img
                src={previewSim.thumbnail}
                alt={`${cat.name} simulation preview`}
                className="h-full w-full scale-105 object-cover blur-sm opacity-75"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: "linear-gradient(#2f6bff22 1px,transparent 1px),linear-gradient(90deg,#2f6bff22 1px,transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <Icon className="relative h-14 w-14 text-cyan/60 blur-[1px]" strokeWidth={1.5} />
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-navy/40">
              <span className="rounded-full border border-white/20 bg-navy/80 px-4 py-1.5 text-sm font-semibold tracking-wide text-white backdrop-blur-sm">
                Coming soon
              </span>
            </div>
          </div>
          <div className="p-8 text-center">
            <p className="text-lg font-semibold text-ink">Simulations for {cat.name} are coming soon.</p>
            <p className="mt-1 text-sm text-muted">
              Is there one you would like to see? <Link to="/request-simulation" className="font-medium text-accent underline">Request a simulation</Link>.
            </p>
          </div>
        </div>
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
