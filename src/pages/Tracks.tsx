import { Link } from "react-router-dom";
import { PageHeader } from "../components/ui";
import { usePageMeta } from "../lib/meta";

const TOPICS = [
  "Mathematical Tools",
  "Units and Measurements",
  "Motion in a Straight Line",
  "Motion in a Plane",
  "Laws of Motion",
  "Work, Energy and Power",
  "System of Particles and Rotational Motion",
  "Gravitation",
  "Mechanical Properties of Solids",
  "Mechanical Properties of Fluids",
  "Thermal Properties of Matter",
  "Thermodynamics",
  "Kinetic Theory",
  "Oscillations",
  "Waves",
  "Electric Charges and Fields",
  "Electrostatic Potential and Capacitance",
  "Current Electricity",
  "Moving Charges and Magnetism",
  "Magnetism and Matter",
  "Electromagnetic Induction",
  "Alternating Current",
  "Electromagnetic Waves",
  "Ray Optics and Optical Instruments",
  "Wave Optics",
  "Dual Nature of Radiation and Matter",
  "Atoms",
  "Nuclei",
  "Semiconductor Electronics: Materials, Devices and Simple Circuits",
];

export function TrackTopicsPage({ title, intro, path }: { title: string; intro: string; path: string }) {
  usePageMeta({ title, description: intro, path });
  return (
    <>
      <PageHeader title={title} intro={intro} crumbs={[{ label: "Home", to: "/" }, { label: title }]} />
      <section className="container-x py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => (
            <Link
              key={topic}
              to={`/simulations?q=${encodeURIComponent(topic)}`}
              className="group rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent"
            >
              <h2 className="text-base font-semibold text-ink group-hover:text-accent">{topic}</h2>
              <p className="mt-1.5 text-sm text-muted">Explore interactive simulations →</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export function Labs3DPage() {
  usePageMeta({
    title: "3D Labs",
    description: "Interactive 3D Physics laboratory experiments for Class 11 and Class 12.",
    path: "/3d-labs",
  });
  return (
    <>
      <PageHeader
        title="3D Labs"
        intro="Interactive 3D laboratory experiments organised by class."
        crumbs={[{ label: "Home", to: "/" }, { label: "3D Labs" }]}
      />
      <section className="container-x space-y-12 py-12">
        <div>
          <h2 className="text-2xl font-bold text-ink">Class 11</h2>
          <p className="mt-1 text-muted">Mechanics, properties of matter, thermal physics, and waves 3D lab experiments.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link to="/simulations" className="rounded-2xl border border-line bg-card p-6 transition hover:-translate-y-0.5 hover:border-accent">
              <h3 className="text-lg font-semibold text-ink">Class 11 3D Experiments</h3>
              <p className="mt-2 text-sm text-muted">Browse available Class 11 interactive simulations and virtual lab setups.</p>
            </Link>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-ink">Class 12</h2>
          <p className="mt-1 text-muted">Optics, electricity, magnetism, and modern physics 3D lab experiments.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link to="/simulations/refractive-index-travelling-microscope" className="rounded-2xl border border-line bg-card p-6 transition hover:-translate-y-0.5 hover:border-accent">
              <h3 className="text-lg font-semibold text-ink">Refractive Index Using Travelling Microscope</h3>
              <p className="mt-2 text-sm text-muted">Measure the refractive index of a glass slab using the apparent-depth method in 3D.</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
