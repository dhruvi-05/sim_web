import { Link } from "react-router-dom";
import { ArrowRight, Box, Eye, FlaskConical, GraduationCap, LineChart, Smartphone, SlidersHorizontal, Target } from "lucide-react";
import { Hero } from "../components/Hero";
import { CategoryTiles } from "./Categories";
import { SimulationCard, Thumb } from "../components/SimulationCard";
import { btnPrimary } from "../components/ui";
import { SIMULATIONS, getCategory, liveSimulations } from "../data/simulations";
import { usePageMeta } from "../lib/meta";
import { SITE } from "../lib/site";

const WHY = [
  { icon: SlidersHorizontal, t: "Interactive learning", d: "Change the variables yourself and watch what responds." },
  { icon: Eye, t: "Visual understanding", d: "See abstract ideas as things you can look at from different angles." },
  { icon: Box, t: "2D and 3D visualisation", d: "Where a simulation supports it, explore the setup in three dimensions." },
  { icon: LineChart, t: "Instant feedback", d: "Where available, readings and graphs update as you experiment." },
  { icon: Target, t: "Conceptual clarity", d: "Connect each equation to the physical situation it describes." },
  { icon: Smartphone, t: "Accessible learning", d: "Runs in a web browser. Nothing to install and no account to create." },
  { icon: GraduationCap, t: "Useful for competitive exams", d: "Build intuition to support numerical problem-solving practice." },
];

const LEARNERS = [
  ["JEE Main", "Build intuition for a concept before you apply it in numericals."],
  ["JEE Advanced", "Explore how changing one quantity affects the others."],
  ["NEET", "See the Physics behind the formulas you are revising."],
  ["CBSE Classes 11 & 12", "Revisit classroom topics and practical experiments at your own pace."],
  ["Physics Olympiads", "Test your reasoning on a system before you derive it."],
  ["Undergraduate Physics", "Look at familiar models from a more visual angle."],
];

export default function Home() {
  usePageMeta({
    title: "LuvUphysics Simulations: Visualise. Interact. Understand. Excel.",
    description: "Interactive Physics simulations for JEE, NEET, CBSE and undergraduate learners. Visualise concepts, change variables and connect equations to physical phenomena.",
    path: "/",
    jsonLd: { "@context": "https://schema.org", "@type": "WebSite", name: SITE.title, url: SITE.url, description: SITE.tagline },
  });
  const featured = liveSimulations().find((s) => s.featured) ?? liveSimulations()[0];
  const upcoming = SIMULATIONS.filter((s) => s.status === "coming-soon").slice(0, 3);

  return (
    <>
      <Hero />

      {/* Featured */}
      <section className="border-y border-line bg-soft">
        <div className="container-x py-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">Featured simulations</h2>
            <Link to="/simulations" className="hidden items-center gap-1 font-semibold text-accent hover:underline sm:inline-flex">View all <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          {featured && (
            <article className="relative mt-8 grid overflow-hidden rounded-3xl border border-line bg-card md:grid-cols-[1.1fr_1fr]">
              <div className="aspect-[16/10] md:aspect-auto"><Thumb sim={featured} /></div>
              <div className="flex flex-col justify-center p-7 md:p-10">
                <p className="flex items-center gap-2 text-sm font-semibold text-accent"><FlaskConical className="h-4 w-4" aria-hidden="true" /> {getCategory(featured.category).name} · Live</p>
                <h3 className="mt-3 text-2xl font-bold md:text-3xl">{featured.title}</h3>
                <p className="mt-3 text-muted">{featured.description}</p>
                <div className="mt-6"><Link to={`/simulations/${featured.slug}`} className={`${btnPrimary} before:absolute before:inset-0`}>Explore Simulation <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>
              </div>
            </article>
          )}
          <p className="mb-4 mt-12 text-sm font-semibold text-muted">Planned next</p>
          <ul className="grid gap-6 md:grid-cols-3">
            {upcoming.map((s) => <li key={s.id} className="flex"><div className="flex w-full"><SimulationCard sim={s} /></div></li>)}
          </ul>
        </div>
      </section>

      {/* Categories */}
      <section className="container-x py-20">
        <h2 className="text-3xl font-bold md:text-4xl">Browse by Physics category</h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">From mechanics to electronics. New simulations are added to these topics as they are tested.</p>
        <div className="mt-8"><CategoryTiles /></div>
      </section>

      {/* Why */}
      <section className="border-y border-line bg-soft">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Why choose LuvUphysics?</h2>
            <p className="mt-4 text-muted">Features differ from one simulation to the next. Each page describes what that simulation actually offers.</p>
          </div>
          <dl className="divide-y divide-line">
            {WHY.map(({ icon: I, t, d }) => (
              <div key={t} className="flex gap-4 py-4 first:pt-0">
                <I className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div><dt className="font-semibold">{t}</dt><dd className="text-muted">{d}</dd></div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Learners */}
      <section className="container-x py-20">
        <h2 className="text-3xl font-bold md:text-4xl">Designed for Physics learners</h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">Simulations supplement your textbook, your classroom teaching and your numerical practice. They do not replace them.</p>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {LEARNERS.map(([t, d]) => (
            <li key={t} className="border-t border-line py-5">
              <Link to={t === "CBSE Classes 11 & 12" ? "/simulations" : `/simulations?level=${encodeURIComponent(t === "Physics Olympiads" ? "Olympiad" : t)}`} className="font-display text-xl font-semibold hover:text-accent">{t}</Link>
              <p className="mt-1 text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white">
        <div className="container-x flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl text-3xl font-bold md:text-5xl">Don’t Just Study Physics. Experience It.</h2>
          <Link to="/simulations" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-navy hover:bg-cyan">Start Exploring <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
