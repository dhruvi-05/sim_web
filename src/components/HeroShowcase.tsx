import { useEffect, useRef, useState } from "react";

type Variant = "refraction" | "pendulum" | "projectile" | "wave";
const VARIANTS: Variant[] = ["refraction", "pendulum", "projectile", "wave"];

function pickVariant(): Variant {
  try {
    const prev = sessionStorage.getItem("luv-hero-sim") as Variant | null;
    const pool = prev ? VARIANTS.filter((v) => v !== prev) : VARIANTS;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    sessionStorage.setItem("luv-hero-sim", chosen);
    return chosen;
  } catch {
    return VARIANTS[Math.floor(Math.random() * VARIANTS.length)];
  }
}

function RefractionIllustration() {
  const N = 1.5;
  const X0 = 280;
  const TOP = 210;
  const BOT = 345;
  const inc = useRef<SVGPolylineElement>(null);
  const out = useRef<SVGPolylineElement>(null);
  const label = useRef<SVGTextElement>(null);
  const labelR = useRef<SVGTextElement>(null);

  useEffect(() => {
    const draw = (iDeg: number) => {
      const i = (iDeg * Math.PI) / 180;
      const r = Math.asin(Math.sin(i) / N);
      const L = 195;
      const start = [X0 - L * Math.sin(i), TOP - L * Math.cos(i)];
      const hit2 = [X0 + (BOT - TOP) * Math.tan(r), BOT];
      const end = [hit2[0] + L * Math.sin(i), BOT + L * Math.cos(i) * 0.55];
      inc.current?.setAttribute("points", `${start[0]},${start[1]} ${X0},${TOP} ${hit2[0]},${hit2[1]} ${end[0]},${end[1]}`);
      out.current?.setAttribute("points", `${X0},${TOP} ${hit2[0]},${hit2[1]}`);
      if (label.current) label.current.textContent = `i = ${iDeg.toFixed(0)}°`;
      if (labelR.current) labelR.current.textContent = `r = ${((r * 180) / Math.PI).toFixed(0)}°`;
    };
    draw(42);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      draw(40 + 14 * Math.sin((t - t0) / 2600));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <svg viewBox="0 0 560 430" className="h-auto w-full" role="img" aria-label="Illustration of a light ray refracting through a glass slab.">
        <defs>
          <linearGradient id="dark-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="1" stopColor="#c1dbe8" stopOpacity="0.14" />
          </linearGradient>
        </defs>
        <rect x="30" y={TOP} width="500" height={BOT - TOP} rx="8" fill="url(#dark-glass)" stroke="#38bdf8" strokeOpacity="0.65" />
        <text x="46" y={TOP + 26} fill="#c1dbe8" fontSize="14" fontWeight="600" fontFamily="IBM Plex Sans, sans-serif">glass (n = 1.5)</text>
        <text x="46" y={TOP - 12} fill="#fff1b5" fillOpacity="0.7" fontSize="14" fontFamily="IBM Plex Sans, sans-serif">air</text>
        <line x1={X0} y1="24" x2={X0} y2="405" stroke="#c1dbe8" strokeOpacity="0.4" strokeDasharray="5 6" />
        <text x={X0 + 8} y="40" fill="#c1dbe8" fillOpacity="0.75" fontSize="13" fontFamily="IBM Plex Sans, sans-serif">normal</text>
        <polyline ref={inc} fill="none" stroke="#fff1b5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline ref={out} fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx={X0} cy={TOP} r="5.5" fill="#38bdf8" stroke="#2b1e1d" strokeWidth="2" />
        <text ref={label} x={X0 + 18} y={TOP - 42} fill="#fff1b5" fontSize="18" fontWeight="700" fontFamily="IBM Plex Sans, sans-serif" />
        <text ref={labelR} x={X0 - 92} y={TOP + 58} fill="#38bdf8" fontSize="18" fontWeight="700" fontFamily="IBM Plex Sans, sans-serif" />
      </svg>
      <figcaption className="mt-2 text-center text-xs text-[#c1dbe8]/80">Illustration: Refraction at a glass slab (n = 1.5)</figcaption>
    </>
  );
}

function PendulumIllustration() {
  const stringRef = useRef<SVGLineElement>(null);
  const bobRef = useRef<SVGCircleElement>(null);
  const angleRef = useRef<SVGTextElement>(null);
  const PX = 280;
  const PY = 55;
  const LEN = 265;

  useEffect(() => {
    const draw = (deg: number) => {
      const rad = (deg * Math.PI) / 180;
      const bx = PX + LEN * Math.sin(rad);
      const by = PY + LEN * Math.cos(rad);
      stringRef.current?.setAttribute("x2", bx.toFixed(1));
      stringRef.current?.setAttribute("y2", by.toFixed(1));
      bobRef.current?.setAttribute("cx", bx.toFixed(1));
      bobRef.current?.setAttribute("cy", by.toFixed(1));
      if (angleRef.current) angleRef.current.textContent = `θ = ${deg.toFixed(0)}°`;
    };
    draw(24);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      draw(28 * Math.sin((t - t0) / 700));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <svg viewBox="0 0 560 430" className="h-auto w-full" role="img" aria-label="Illustration of an oscillating simple pendulum.">
        <line x1="160" y1={PY} x2="400" y2={PY} stroke="#c1dbe8" strokeWidth="4" strokeLinecap="round" />
        <line x1={PX} y1={PY} x2={PX} y2="365" stroke="#c1dbe8" strokeOpacity="0.35" strokeDasharray="5 6" />
        <path d="M 145 290 A 265 265 0 0 0 415 290" fill="none" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 5" />
        <line ref={stringRef} x1={PX} y1={PY} x2={PX} y2={PY + LEN} stroke="#fff1b5" strokeWidth="3" strokeLinecap="round" />
        <circle cx={PX} cy={PY} r="6" fill="#38bdf8" />
        <circle ref={bobRef} cx={PX} cy={PY + LEN} r="20" fill="#fff1b5" stroke="#38bdf8" strokeWidth="3" />
        <text ref={angleRef} x={PX + 24} y={PY + 95} fill="#38bdf8" fontSize="18" fontWeight="700" fontFamily="IBM Plex Sans, sans-serif" />
        <text x={PX - 65} y="395" fill="#c1dbe8" fillOpacity="0.8" fontSize="14" fontFamily="IBM Plex Sans, sans-serif">T = 2π √(L / g)</text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-[#c1dbe8]/80">Illustration: Simple Harmonic Oscillation</figcaption>
    </>
  );
}

function ProjectileIllustration() {
  const ballRef = useRef<SVGCircleElement>(null);
  const X0 = 65;
  const Y0 = 355;
  const RANGE = 430;
  const HEIGHT = 230;

  useEffect(() => {
    const draw = (u: number) => {
      const x = X0 + RANGE * u;
      const y = Y0 - 4 * HEIGHT * u * (1 - u);
      ballRef.current?.setAttribute("cx", x.toFixed(1));
      ballRef.current?.setAttribute("cy", y.toFixed(1));
    };
    draw(0.35);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      draw(((t - t0) % 2800) / 2800);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pts = Array.from({ length: 41 }, (_, i) => {
    const u = i / 40;
    return `${(X0 + RANGE * u).toFixed(1)},${(Y0 - 4 * HEIGHT * u * (1 - u)).toFixed(1)}`;
  }).join(" ");

  return (
    <>
      <svg viewBox="0 0 560 430" className="h-auto w-full" role="img" aria-label="Illustration of parabolic projectile motion.">
        <line x1="40" y1={Y0} x2="520" y2={Y0} stroke="#c1dbe8" strokeOpacity="0.55" strokeWidth="2.5" />
        <line x1={X0 + RANGE / 2} y1={Y0 - HEIGHT} x2={X0 + RANGE / 2} y2={Y0} stroke="#38bdf8" strokeOpacity="0.45" strokeDasharray="5 6" />
        <polyline points={pts} fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 6" />
        <circle ref={ballRef} cx={X0 + RANGE * 0.35} cy={Y0 - HEIGHT * 0.9} r="12" fill="#fff1b5" stroke="#38bdf8" strokeWidth="3" />
        <text x={X0 + RANGE / 2 + 10} y={Y0 - HEIGHT / 2} fill="#38bdf8" fontSize="15" fontWeight="600" fontFamily="IBM Plex Sans, sans-serif">H max</text>
        <text x={X0 + 18} y="92" fill="#fff1b5" fontSize="16" fontWeight="700" fontFamily="IBM Plex Sans, sans-serif">y = x tan θ − gx² / (2u² cos² θ)</text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-[#c1dbe8]/80">Illustration: Parabolic Projectile Trajectory</figcaption>
    </>
  );
}

function WaveIllustration() {
  const wave1 = useRef<SVGPolylineElement>(null);
  const wave2 = useRef<SVGPolylineElement>(null);
  const MID = 215;

  useEffect(() => {
    const draw = (phase: number) => {
      const p1: string[] = [];
      const p2: string[] = [];
      for (let x = 40; x <= 520; x += 6) {
        const k = (2 * Math.PI) / 160;
        const y1 = MID - 85 * Math.sin(k * (x - 40)) * Math.cos(phase);
        const y2 = MID - 55 * Math.sin(k * (x - 40) - phase);
        p1.push(`${x},${y1.toFixed(1)}`);
        p2.push(`${x},${y2.toFixed(1)}`);
      }
      wave1.current?.setAttribute("points", p1.join(" "));
      wave2.current?.setAttribute("points", p2.join(" "));
    };
    draw(0.4);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      draw((t - t0) / 450);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <svg viewBox="0 0 560 430" className="h-auto w-full" role="img" aria-label="Illustration of standing and travelling waves.">
        <line x1="40" y1={MID} x2="520" y2={MID} stroke="#c1dbe8" strokeOpacity="0.4" strokeDasharray="4 6" />
        <polyline ref={wave2} fill="none" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="2.5" />
        <polyline ref={wave1} fill="none" stroke="#fff1b5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        {[40, 120, 200, 280, 360, 440, 520].map((nx) => (
          <circle key={nx} cx={nx} cy={MID} r="4.5" fill="#38bdf8" />
        ))}
        <text x="46" y="74" fill="#fff1b5" fontSize="17" fontWeight="700" fontFamily="IBM Plex Sans, sans-serif">y(x, t) = 2A sin(kx) cos(ωt)</text>
        <text x="46" y="378" fill="#c1dbe8" fontSize="14" fontFamily="IBM Plex Sans, sans-serif">Nodes &amp; Antinodes • Standing Wave</text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-[#c1dbe8]/80">Illustration: Wave Superposition &amp; Standing Waves</figcaption>
    </>
  );
}

export function HeroShowcase() {
  const [variant] = useState<Variant>(pickVariant);

  return (
    <figure className="relative rounded-3xl border border-[#43302e] bg-[#2b1e1d] p-4 shadow-xl sm:p-5">
      {variant === "refraction" && <RefractionIllustration />}
      {variant === "pendulum" && <PendulumIllustration />}
      {variant === "projectile" && <ProjectileIllustration />}
      {variant === "wave" && <WaveIllustration />}
    </figure>
  );
}
