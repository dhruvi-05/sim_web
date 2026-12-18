import { PageHeader } from "../components/ui";
import { SimulationCard } from "../components/SimulationCard";
import { Link } from "react-router-dom";
import { CATEGORIES, conceptSimulations, labSimulations } from "../data/simulations";
import { categoryIcon } from "../lib/icons";
import { usePageMeta } from "../lib/meta";

export function ComplexConceptsPage() {
  usePageMeta({
    title: "Complex Concepts",
    description: "Explore major Physics categories through interactive simulations and visualisations.",
    path: "/complex-concepts",
  });
  const sims = conceptSimulations();
  // Only categories that currently have a live concept simulation get a section.
  const groups = CATEGORIES.map((c) => ({ cat: c, items: sims.filter((s) => s.category === c.id) })).filter((g) => g.items.length > 0);
  return (
    <>
      <PageHeader
        title="Complex Concepts"
        intro="Explore major Physics categories through interactive visualisations and simulations."
        crumbs={[{ label: "Home", to: "/" }, { label: "Complex Concepts" }]}
      >
        {groups.length > 1 && (
          <nav aria-label="Jump to category" className="mt-6 flex flex-wrap gap-2">
            {groups.map(({ cat }) => (
              <a key={cat.id} href={`#${cat.id}`} className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-medium text-ink transition hover:border-accent hover:text-accent">
                {cat.name}
              </a>
            ))}
          </nav>
        )}
      </PageHeader>
      <div className="container-x space-y-14 py-12">
        {groups.length > 0 ? (
          groups.map(({ cat, items }) => {
            const Icon = categoryIcon(cat);
            return (
              <section key={cat.id} id={cat.id} aria-labelledby={`h-${cat.id}`} className="scroll-mt-24">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 id={`h-${cat.id}`} className="text-2xl font-bold text-ink">
                      <Link to={`/categories/${cat.id}`} className="hover:text-accent">{cat.name}</Link>
                    </h2>
                    <p className="text-sm text-muted">{cat.blurb}</p>
                  </div>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((s) => (
                    <SimulationCard key={s.id} sim={s} />
                  ))}
                </div>
              </section>
            );
          })
        ) : (
          <div className="rounded-2xl border border-line bg-card p-8 text-center">
            <p className="text-lg font-semibold text-ink">New concept simulations coming soon.</p>
          </div>
        )}
      </div>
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
