import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HeroShowcase } from "./HeroShowcase";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-page text-ink">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true"
        style={{ backgroundImage: "linear-gradient(135deg, #FFF1B5 0%, #FFF1B5 62%, #C1DBE8 100%)" }} />
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true"
        style={{ backgroundImage: "linear-gradient(rgba(67,48,46,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(67,48,46,.08) 1px,transparent 1px)", backgroundSize: "48px 48px", maskImage: "radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)" }} />
      <div className="container-x relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
        <div>
          <p className="text-base font-semibold tracking-tight text-muted sm:text-lg">
            From Conceptual Clarity to Competitive Excellence.
          </p>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            <span>Visualise</span>
            <span className="mx-2 text-[#2f6b8f]">+</span>
            <span>Experiment</span>
            <span className="mx-2 text-[#2f6b8f]">+</span>
            <span>Explore</span>
            <span className="mx-2 text-[#2f6b8f]">+</span>
            <span>Excel</span>
            <span className="mt-3 flex items-center gap-3">
              <span className="text-[#2f6b8f]">=</span>
              <span className="inline-block rounded-2xl bg-ink px-5 py-1.5 text-cyan shadow-sm">
                Conceptual Mastery
              </span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Your companion for CBSE, JEE Main, JEE Advanced, NEET, Olympiads and beyond — built under{" "}
            <span className="font-semibold text-ink">IITian &amp; expert supervision</span>.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/cbse-simulations" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-on-accent shadow-sm transition hover:opacity-90">
              Explore Simulations <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/about" className="inline-flex items-center rounded-full border border-ink/20 bg-white/75 px-6 py-3 font-semibold text-ink transition hover:bg-white">Discover LuvUphysics</Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-lg lg:max-w-none"><HeroShowcase /></div>
      </div>
    </section>
  );
}
