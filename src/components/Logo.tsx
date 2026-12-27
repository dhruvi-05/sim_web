import { Link } from "react-router-dom";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#0a1f44" />
      <path d="M8 40 L30 40" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M30 40 L44 30 L58 14" stroke="#22d3ee" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="30" cy="40" r="4.5" fill="#2f6bff" />
    </svg>
  );
}

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="LuvUphysics Simulations, home">
      <LogoMark />
      <span className="leading-none">
        <span className={`block font-display text-[1.2rem] font-bold tracking-tight ${onDark ? "text-white" : "text-ink"}`}>LuvUphysics</span>
        <span className={`block text-[0.7rem] font-medium tracking-wide ${onDark ? "text-cyan" : "text-muted"}`}>Simulations</span>
      </span>
    </Link>
  );
}
