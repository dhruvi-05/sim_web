import { useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SIMULATIONS, getCategory } from "../data/simulations";

interface Props {
  /** "nav" navigates to the library; "controlled" edits a value in place (library page). */
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  id?: string;
  onNavigate?: () => void;
  autoFocus?: boolean;
}

export function matchesQuery(q: string, hay: string[]) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const text = hay.join(" ").toLowerCase();
  return terms.every((t) => text.includes(t));
}

export function SearchBar({ value, onChange, placeholder = "Search simulations", id = "sim-search", onNavigate, autoFocus }: Props) {
  const nav = useNavigate();
  const controlled = onChange !== undefined;
  const [local, setLocal] = useState("");
  const [open, setOpen] = useState(false);
  const q = controlled ? (value ?? "") : local;
  const box = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    if (controlled || !q.trim()) return [];
    return SIMULATIONS.filter((s) =>
      matchesQuery(q, [s.title, s.description, getCategory(s.category).name, ...s.keywords]),
    ).slice(0, 5);
  }, [q, controlled]);

  const go = (path: string) => {
    setOpen(false);
    setLocal("");
    onNavigate?.();
    nav(path);
  };

  return (
    <div
      ref={box}
      className="relative w-full"
      onBlur={(e) => { if (!box.current?.contains(e.relatedTarget as Node)) setOpen(false); }}
    >
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (!controlled) go(q.trim() ? `/simulations?q=${encodeURIComponent(q.trim())}` : "/simulations");
        }}
      >
        <label htmlFor={id} className="sr-only">Search simulations by name, topic or keyword</label>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          id={id}
          type="search"
          value={q}
          placeholder={placeholder}
          autoComplete="off"
          autoFocus={autoFocus}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            controlled ? onChange!(e.target.value) : setLocal(e.target.value);
            setOpen(true);
          }}
          className="w-full rounded-full border border-line bg-card py-2 pl-9 pr-4 text-sm text-ink placeholder:text-muted focus:border-accent"
        />
      </form>
      {open && suggestions.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-line bg-card shadow-xl" role="listbox" aria-label="Matching simulations">
          {suggestions.map((s) => (
            <li key={s.id} role="option" aria-selected="false">
              <button
                type="button"
                onClick={() => go(`/simulations/${s.slug}`)}
                className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm hover:bg-soft"
              >
                <span className="font-medium text-ink">{s.title}</span>
                <span className="shrink-0 text-xs text-muted">{s.status === "live" ? "Live" : "Coming soon"}</span>
              </button>
            </li>
          ))}
          <li>
            <button type="button" onClick={() => go(`/simulations?q=${encodeURIComponent(q.trim())}`)} className="w-full border-t border-line px-4 py-2.5 text-left text-sm font-medium text-accent hover:bg-soft">
              See all results for “{q.trim()}”
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
