import { useEffect, useRef } from "react";

/**
 * Decorative hero illustration: a ray bending at a glass slab, computed with
 * Snell's law (n = 1.5). It is an illustration only, not a simulation, and is
 * labelled as such. The incident angle drifts slowly; with reduced-motion
 * enabled it stays still.
 */
const N = 1.5;
const X0 = 280;          // where the ray meets the top face
const TOP = 230, BOT = 370;
const rad = (d: number) => (d * Math.PI) / 180;

function geometry(iDeg: number) {
  const i = rad(iDeg);
  const r = Math.asin(Math.sin(i) / N);
  const L = 210;
  const start = [X0 - L * Math.sin(i), TOP - L * Math.cos(i)];
  const hit2 = [X0 + (BOT - TOP) * Math.tan(r), BOT];
  const end = [hit2[0] + L * Math.sin(i), BOT + L * Math.cos(i) * 0.55];
  return { start, hit2, end, r: (r * 180) / Math.PI };
}

export function RefractionArt() {
  const inc = useRef<SVGPolylineElement>(null);
  const out = useRef<SVGPolylineElement>(null);
  const label = useRef<SVGTextElement>(null);
  const labelR = useRef<SVGTextElement>(null);

  useEffect(() => {
    const draw = (iDeg: number) => {
      const g = geometry(iDeg);
      inc.current?.setAttribute("points", `${g.start[0]},${g.start[1]} ${X0},${TOP} ${g.hit2[0]},${g.hit2[1]} ${g.end[0]},${g.end[1]}`);
      out.current?.setAttribute("points", `${X0},${TOP} ${g.hit2[0]},${g.hit2[1]}`);
      if (label.current) label.current.textContent = `i = ${iDeg.toFixed(0)}°`;
      if (labelR.current) labelR.current.textContent = `r = ${g.r.toFixed(0)}°`;
    };
    draw(40);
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
    <figure className="relative rounded-3xl border border-ink/10 bg-white/45 p-4 shadow-sm backdrop-blur-sm sm:p-5">
      <svg viewBox="0 0 560 450" className="h-auto w-full" role="img" aria-label="Illustration of a light ray bending towards the normal as it enters a glass slab, then emerging parallel to its original direction.">
        <defs>
          <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c1dbe8" stopOpacity="0.85" />
            <stop offset="1" stopColor="#8bbbd4" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <rect x="30" y={TOP} width="500" height={BOT - TOP} rx="8" fill="url(#glass)" stroke="#3b7a9e" strokeWidth="1.5" strokeOpacity="0.75" />
        <text x="46" y={TOP + 26} fill="#2c5c78" fontSize="14" fontWeight="600" fontFamily="IBM Plex Sans, sans-serif">glass (n = 1.5)</text>
        <text x="46" y={TOP - 12} fill="#43302e" fillOpacity="0.75" fontSize="14" fontWeight="500" fontFamily="IBM Plex Sans, sans-serif">air</text>
        <line x1={X0} y1="30" x2={X0} y2="430" stroke="#43302e" strokeOpacity="0.35" strokeDasharray="5 6" />
        <text x={X0 + 8} y="44" fill="#43302e" fillOpacity="0.7" fontSize="13" fontWeight="500" fontFamily="IBM Plex Sans, sans-serif">normal</text>
        <polyline ref={inc} fill="none" stroke="#43302e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline ref={out} fill="none" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx={X0} cy={TOP} r="5.5" fill="#0369a1" stroke="#fff1b5" strokeWidth="2" />
        <text ref={label} x={X0 + 18} y={TOP - 44} fill="#43302e" fontSize="18" fontWeight="700" fontFamily="IBM Plex Sans, sans-serif" />
        <text ref={labelR} x={X0 - 92} y={TOP + 60} fill="#0369a1" fontSize="18" fontWeight="700" fontFamily="IBM Plex Sans, sans-serif" />
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted">Illustration: refraction at a glass surface (n = 1.5). Not an interactive simulation.</figcaption>
    </figure>
  );
}
