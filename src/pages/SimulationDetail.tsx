import { Link, useParams } from "react-router-dom";
import { Clock, MessageSquareWarning, Lightbulb } from "lucide-react";
import { getCategory, getSimulation, relatedTo } from "../data/simulations";
import { Breadcrumbs, StatusBadge, Tag, btnGhost, btnPrimary } from "../components/ui";
import { SimulationViewer } from "../components/SimulationViewer";
import { AccessNotice, Paywall } from "../components/Paywall";
import { useAccess } from "../lib/access";
import { SimulationGrid } from "../components/SimulationGrid";
import { usePageMeta } from "../lib/meta";
import { SITE } from "../lib/site";
import NotFound from "./NotFound";

export default function SimulationDetail() {
  const { slug = "" } = useParams();
  const sim = getSimulation(slug);
  if (!sim) return <NotFound />;
  return <Detail key={sim.id} slug={slug} />;
}

function Detail({ slug }: { slug: string }) {
  const sim = getSimulation(slug)!;
  const cat = getCategory(sim.category);
  const live = sim.status === "live" && !!sim.file;
  const access = useAccess();
  const locked = live && !sim.free && !access.access;
  const checking = live && !sim.free && access.loading;
  const path = `/simulations/${sim.slug}`;

  usePageMeta({
    title: sim.title,
    description: sim.description,
    path,
    noindex: !live,
    jsonLd: live ? {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: sim.title,
      description: sim.description,
      url: SITE.url + path,
      learningResourceType: "Interactive simulation",
      ...(sim.levels.length > 0 && { educationalLevel: sim.levels.join(", ") }),
      about: cat.name,
      isAccessibleForFree: !!sim.free,
      inLanguage: "en",
    } : undefined,
  });

  const related = relatedTo(sim, 3);

  return (
    <>
      <section className="border-b border-line bg-soft">
        <div className="container-x py-8 md:py-10">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Simulations", to: "/simulations" }, { label: cat.name, to: `/categories/${cat.id}` }, { label: sim.title }]} />
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Link to={`/categories/${cat.id}`} className="text-sm font-semibold text-accent hover:underline">{cat.name}</Link>
            <StatusBadge status={sim.status} />
            {sim.levels.map((l) => <Tag key={l}>{l}</Tag>)}
          </div>
          <h1 className="mt-3 max-w-4xl text-3xl font-bold md:text-5xl">{sim.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted">{sim.intro ?? sim.description}</p>
        </div>
      </section>

      {access.notice && <AccessNotice message={access.notice} onClose={() => access.setNotice(null)} />}

      {live && checking ? (
        <section className="container-x py-8" aria-label="Checking access"><div className="flex h-72 items-center justify-center rounded-3xl border border-line bg-card text-muted" role="status">Checking your access…</div></section>
      ) : live && locked ? (
        <Paywall sim={sim} />
      ) : live ? (
        <section className="container-x py-8" aria-label="Interactive simulation">
          <SimulationViewer title={sim.title} src={sim.file!} height={sim.viewerHeight} />
          <p className="mt-3 text-sm text-muted">Works best on a larger screen. On a phone, use <strong>Full screen</strong> for the most room.</p>
        </section>
      ) : (
        <section className="container-x py-12">
          <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-dashed border-line p-10 text-center">
            <Clock className="h-10 w-10 text-accent" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold">This simulation is coming soon</h2>
            <p className="mt-2 text-muted">It is planned for the library but has not been added or tested yet, so there is nothing to run here. Check back later, or tell us it would be useful to you.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/request-simulation" className={btnPrimary}>Request this simulation</Link>
              <Link to="/simulations?status=live" className={btnGhost}>See live simulations</Link>
            </div>
          </div>
        </section>
      )}

      {(sim.objectives || sim.instructions) && (
        <section className="container-x grid gap-10 pb-12 md:grid-cols-2">
          {sim.objectives && (
            <div>
              <h2 className="text-2xl font-semibold">Learning objectives</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">{sim.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
            </div>
          )}
          {sim.instructions && (
            <div>
              <h2 className="text-2xl font-semibold">How to use this simulation</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 marker:font-semibold marker:text-accent">{sim.instructions.map((o) => <li key={o}>{o}</li>)}</ol>
            </div>
          )}
        </section>
      )}

      {sim.equations && (
        <section className="border-y border-line bg-soft">
          <div className="container-x py-12">
            <h2 className="text-2xl font-semibold">Theory and equations</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {sim.equations.map((e) => (
                <div key={e.label} className="rounded-2xl border border-line bg-card p-5">
                  <h3 className="text-base font-semibold">{e.label}</h3>
                  <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl bg-navy p-4 font-mono text-[0.95rem] leading-relaxed text-cyan">{e.lines.join("\n")}</pre>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted">The simulation’s own “Theory &amp; checks” tab has the full derivation, the physics it includes, and what it does not model.</p>
          </div>
        </section>
      )}

      {sim.observations && (
        <section className="container-x py-12">
          <h2 className="flex items-center gap-2 text-2xl font-semibold"><Lightbulb className="h-6 w-6 text-accent" aria-hidden="true" /> Important observations</h2>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 marker:text-accent">{sim.observations.map((o) => <li key={o}>{o}</li>)}</ul>
        </section>
      )}

      <section className="container-x pb-12">
        <h2 className="text-2xl font-semibold">Related simulations</h2>
        <div className="mt-6"><SimulationGrid items={related} /></div>
      </section>

      <section className="border-t border-line bg-soft">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-8 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <MessageSquareWarning className="mt-1 h-6 w-6 text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-semibold">Found an error or have a suggestion?</h2>
              <p className="text-muted">Tell us which simulation and what you saw. It helps us fix it.</p>
            </div>
          </div>
          <Link to={`/feedback?simulation=${encodeURIComponent(sim.title)}`} className={btnPrimary}>Send feedback</Link>
        </div>
      </section>
    </>
  );
}
