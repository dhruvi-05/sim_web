import { Link } from "react-router-dom";

const a = "text-white/75 hover:text-white";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/70 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} LuvUphysics. All rights reserved.</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          <li><Link className={a} to="/disclaimer">Disclaimer</Link></li>
          <li><Link className={a} to="/privacy">Privacy Policy</Link></li>
          <li><Link className={a} to="/terms">Terms and Conditions</Link></li>
        </ul>
      </div>
    </footer>
  );
}
