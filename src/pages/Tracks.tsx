import { PageHeader } from "../components/ui";
import { SimulationCard } from "../components/SimulationCard";
import { SIMULATIONS } from "../data/simulations";
import { usePageMeta } from "../lib/meta";
import { CategoryTiles } from "./Categories";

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
        <CategoryTiles />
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
  const live = SIMULATIONS.filter((s) => s.status === "live" && s.is3D);
  return (
    <>
      <PageHeader
        title="3D Labs"
        intro="Interactive 3D laboratory experiments you can run directly in your browser."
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
            <p className="mt-1 text-sm text-muted">Interactive 3D laboratory experiments are currently being prepared.</p>
          </div>
        )}
      </section>
    </>
  );
}
