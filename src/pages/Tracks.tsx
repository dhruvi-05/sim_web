import { PageHeader } from "../components/ui";
import { SimulationCard } from "../components/SimulationCard";
import { conceptSimulations, labSimulations } from "../data/simulations";
import { usePageMeta } from "../lib/meta";
import { CategoryTiles } from "./Categories";

export function ComplexConceptsPage() {
  usePageMeta({
    title: "Complex Concepts",
    description: "Explore major Physics categories through interactive simulations and visualisations.",
    path: "/complex-concepts",
  });
  const sims = conceptSimulations();
  return (
    <>
      <PageHeader
        title="Complex Concepts"
        intro="Explore major Physics categories through interactive visualisations and simulations."
        crumbs={[{ label: "Home", to: "/" }, { label: "Complex Concepts" }]}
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
            <p className="text-lg font-semibold text-ink">New concept simulations coming soon.</p>
          </div>
        )}
      </section>
      <section className="container-x pb-14">
        <h2 className="text-2xl font-bold text-ink">Browse by category</h2>
        <div className="mt-5">
          <CategoryTiles />
        </div>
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
  const live = labSimulations();
  return (
    <>
      <PageHeader
        title="3D Labs"
        intro="Virtual laboratory experiments you can run in your browser: set up the apparatus, record your readings and work out the result."
        crumbs={[{ label: "Home", to: "/" }, { label: "3D Labs" }]}
      />
      <section className="container-x py-12">
        {live.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {live.map((s) => (
              <SimulationCard key={s.id} sim={s} />
            ))}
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
