import { Link } from "react-router-dom";
import { btnPrimary } from "../components/ui";
import { usePageMeta } from "../lib/meta";

export default function NotFound() {
  usePageMeta({ title: "Page not found", description: "This page does not exist.", path: "/404", noindex: true });
  return (
    <section className="container-x py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold">We can’t find that page</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">The link may be out of date, or the simulation may not have been added yet.</p>
      <div className="mt-8 flex justify-center gap-3"><Link to="/simulations" className={btnPrimary}>Browse simulations</Link></div>
    </section>
  );
}
