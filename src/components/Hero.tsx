import { HeroShowcase } from "./HeroShowcase";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-8.5rem)] items-center overflow-hidden bg-page text-ink">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true"
        style={{ backgroundImage: "linear-gradient(135deg, #FFF1B5 0%, #FFF1B5 62%, #C1DBE8 100%)" }} />
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true"
        style={{ backgroundImage: "linear-gradient(rgba(67,48,46,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(67,48,46,.08) 1px,transparent 1px)", backgroundSize: "48px 48px", maskImage: "radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)" }} />
      <div className="container-x relative grid items-center gap-10 py-10 md:py-12 lg:grid-cols-[1.2fr_0.85fr] lg:gap-12">
        <div>
          <p className="text-lg font-semibold tracking-tight text-muted sm:text-xl">
            From Conceptual Clarity to Competitive Excellence.
          </p>
          <h1 className="mt-8 font-display text-4xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
            <span className="block">
              <span>Visualise</span>
              <span className="mx-2 text-[#2f6b8f]">+</span>
              <span>Experiment</span>
            </span>
            <span className="mt-1 block">
              <span className="mr-2 text-[#2f6b8f]">+</span>
              <span>Explore</span>
              <span className="mx-2 text-[#2f6b8f]">+</span>
              <span>Practice</span>
            </span>
            <span className="mt-3 flex items-center gap-3">
              <span className="text-[#2f6b8f]">=</span>
              <span className="inline-block rounded-2xl bg-ink px-5 py-1.5 text-cyan shadow-sm">
                Excellence
              </span>
            </span>
          </h1>
          <p className="mt-10 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Your companion for CBSE, JEE Main, JEE Advanced, NEET, Olympiads and beyond — built under{" "}
            <span className="font-semibold text-ink">IITian &amp; expert supervision</span>.
          </p>
        </div>
        <div className="mx-auto w-full max-w-md"><HeroShowcase /></div>
      </div>
    </section>
  );
}
