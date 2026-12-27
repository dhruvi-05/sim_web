import { CATEGORIES, type CategoryId } from "../data/simulations";

export function CategoryFilter({ value, onChange }: { value: CategoryId | ""; onChange: (v: CategoryId | "") => void }) {
  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${active ? "border-accent bg-accent text-on-accent" : "border-line text-ink hover:bg-soft"}`;
  return (
    <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
      <button type="button" className={chip(value === "")} aria-pressed={value === ""} onClick={() => onChange("")}>All</button>
      {CATEGORIES.map((c) => (
        <button key={c.id} type="button" className={chip(value === c.id)} aria-pressed={value === c.id} onClick={() => onChange(c.id)}>{c.name}</button>
      ))}
    </div>
  );
}
