import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, UserRound, X } from "lucide-react";
import { useAuth } from "../lib/auth";
import { Logo } from "./Logo";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/why-luvuphysics", label: "Why LuvUphysics?" },
  { to: "/3d-labs", label: "3D Labs" },
  { to: "/complex-concepts", label: "Explore Simulations" },
  { to: "/pricing", label: "Pricing" },
  { to: "/request-simulation", label: "Request Simulation" },
  { to: "/feedback", label: "Feedback" },
  { to: "/faq", label: "FAQs" },
];

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors ${isActive ? "bg-accent-soft text-accent" : "text-ink hover:bg-soft"}`;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const auth = useAuth();
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">Skip to content</a>
      <div className="mx-auto flex h-16 w-full max-w-[84rem] items-center gap-3 px-5 md:px-8">
        <Logo />
        <nav className="ml-3 hidden items-center gap-0.5 min-[1180px]:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkCls}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="ml-auto" />
        {auth.configured && !auth.loading && (
          auth.user ? (
            <Link to="/account" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-soft"><UserRound className="h-4 w-4" aria-hidden="true" /> Account</Link>
          ) : (
            <Link to="/login" className="inline-flex items-center rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent hover:opacity-90">Log in</Link>
          )
        )}
        <button className="rounded-full p-2 text-ink hover:bg-soft min-[1180px]:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-page min-[1180px]:hidden">
          <div className="container-x space-y-4 py-4">
            <nav className="grid gap-1" aria-label="Mobile">
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `rounded-xl px-3 py-2.5 text-base font-medium ${isActive ? "bg-accent-soft text-accent" : "text-ink hover:bg-soft"}`}>{l.label}</NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
