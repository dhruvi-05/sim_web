import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { CATEGORIES } from "../data/simulations";
import { SITE } from "../lib/site";

const col = "space-y-2 text-sm";
const a = "text-white/75 hover:text-white";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 font-display text-lg text-cyan">{SITE.tagline}</p>
          <p className="mt-2 max-w-xs text-sm text-white/70">Interactive Physics simulations that help you see how the equations connect to the physical world.</p>
        </div>
        <div>
          <h2 className="mb-3 font-display text-base font-semibold">Quick links</h2>
          <ul className={col}>
            <li><Link className={a} to="/cbse-simulations">CBSE Simulations</Link></li>
            <li><Link className={a} to="/jee-mains-neet">JEE Mains/NEET</Link></li>
            <li><Link className={a} to="/jee-advanced-olympiad">JEE Advanced + Olympiad</Link></li>
            <li><Link className={a} to="/3d-labs">3D Labs</Link></li>
            <li><Link className={a} to="/about">About Us</Link></li>
            <li><Link className={a} to="/faq">FAQs</Link></li>
            <li><Link className={a} to="/feedback">Feedback</Link></li>
            <li><Link className={a} to="/request-simulation">Request a Simulation</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-display text-base font-semibold">Categories</h2>
          <ul className={`${col} grid grid-cols-2 gap-x-4`}>
            {CATEGORIES.map((c) => (
              <li key={c.id}><Link className={a} to={`/categories/${c.id}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-display text-base font-semibold">Contact</h2>
          <ul className={col}>
            <li className="text-white/70">Email: to be added</li>
            <li className="text-white/70">Phone: to be added</li>
            <li><Link className={a} to="/contact">Contact page</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/70 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} LuvUphysics. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><Link className={a} to="/disclaimer">Disclaimer</Link></li>
            <li><Link className={a} to="/privacy">Privacy Policy</Link></li>
            <li><Link className={a} to="/terms">Terms and Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
