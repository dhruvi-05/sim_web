import { Link, useParams } from "react-router-dom";
import { CATEGORIES, getCategory, simulationsIn, type CategoryId } from "../data/simulations";
import { categoryIcon } from "../lib/icons";
import { PageHeader } from "../components/ui";
import { SimulationGrid } from "../components/SimulationGrid";
import { usePageMeta } from "../lib/meta";
import NotFound from "./NotFound";

export function CategoryTiles() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {CATEGORIES.map((c) => {
        const Icon = categoryIcon(c);
        const sims = simulationsIn(c.id).filter((s) => s.status === "live" && s.recordsReadings);
        const live = sims.length;
        return (
          <li key={c.id}>
            <Link to={`/categories/${c.id}`} className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition hover:border-accent">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent"><Icon className="h-6 w-6" aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold group-hover:text-accent">{c.name}</h3>
              <p className="mt-1 flex-1 text-sm text-muted">{c.blurb}</p>
              <p className="mt-4 text-sm font-medium text-ink">{live > 0 ? `${live} ${live === 1 ? "simulation" : "simulations"}` : "Coming soon"}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function CategoriesIndex() {
  usePageMeta({ title: "Physics Categories", description: "Browse simulations by Physics topic: mechanics, optics, electrostatics, magnetism, modern physics and more.", path: "/categories" });
  return (
    <>
      <PageHeader title="Browse by Physics category" intro="Twelve topic areas. Live simulations are marked; the rest are planned." crumbs={[{ label: "Home", to: "/" }, { label: "Categories" }]} />
      <section className="container-x py-10"><CategoryTiles /></section>
    </>
  );
}

export function CategoryPage() {
  const { id = "" } = useParams();
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat) return <NotFound />;
  return <CategoryView id={cat.id} />;
}

function CategoryView({ id }: { id: CategoryId }) {
  const cat = getCategory(id);
  const sims = simulationsIn(id)
    .filter((s) => s.status === "live" && s.recordsReadings)
    .sort((a, b) => a.title.localeCompare(b.title));
  usePageMeta({ title: `${cat.name} Simulations`, description: `${cat.blurb} Interactive ${cat.name.toLowerCase()} simulations from LuvUphysics.`, path: `/categories/${id}` });
  return (
    <>
      <PageHeader title={cat.name} intro={cat.blurb} crumbs={[{ label: "Home", to: "/" }, { label: "Categories", to: "/categories" }, { label: cat.name }]} />
      <section className="container-x py-10"><SimulationGrid items={sims} empty="Simulations for this topic are planned." /></section>
    </>
  );
}
