/**
 * CENTRAL SIMULATION REGISTRY
 * ---------------------------------------------------------------------------
 * Every card, category page, simulation page, sitemap entry and related-
 * simulation list is generated from this file. To add a simulation:
 *
 *   1. Copy your HTML file into  public/sim-files/<name>.html
 *   2. Add (or edit) an entry below with  status: "live"  and  file: "/sim-files/<name>.html"
 *   3. Run  npm run check:sims  (confirms the file exists) and test it in the browser.
 *
 * Nothing else needs to change. Do not mark an entry "live" until it is tested.
 */

export type CategoryId =
  | "mechanics" | "properties-of-matter" | "thermal-physics" | "oscillations"
  | "waves-and-sound" | "electrostatics" | "current-electricity" | "magnetism"
  | "electromagnetic-induction" | "optics" | "modern-physics" | "electronics";

export type Level =
  | "JEE Main" | "JEE Advanced" | "NEET" | "CBSE 9–12" | "Olympiad" | "Undergraduate";

export const LEVELS: Level[] = ["CBSE 9–12", "JEE Main", "JEE Advanced", "NEET", "Olympiad", "Undergraduate"];

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
  icon: string; // key into src/lib/icons.ts
}

export const CATEGORIES: Category[] = [
  { id: "mechanics", name: "Mechanics", blurb: "Motion, forces, energy, momentum and rotation.", icon: "mechanics" },
  { id: "properties-of-matter", name: "Properties of Matter", blurb: "Elasticity, fluids, surface tension and viscosity.", icon: "matter" },
  { id: "thermal-physics", name: "Thermal Physics", blurb: "Heat, temperature, gas laws and thermodynamics.", icon: "thermal" },
  { id: "oscillations", name: "Oscillations", blurb: "Periodic motion, SHM, pendulums and resonance.", icon: "oscillations" },
  { id: "waves-and-sound", name: "Waves and Sound", blurb: "Wave motion, superposition, standing waves and sound.", icon: "waves" },
  { id: "electrostatics", name: "Electrostatics", blurb: "Charges, fields, potential and capacitance.", icon: "electrostatics" },
  { id: "current-electricity", name: "Current Electricity", blurb: "Circuits, resistance, meters and measurement.", icon: "current" },
  { id: "magnetism", name: "Magnetism", blurb: "Magnetic fields, forces on charges and currents.", icon: "magnetism" },
  { id: "electromagnetic-induction", name: "Electromagnetic Induction", blurb: "Induced emf, Lenz's law, generators and AC.", icon: "induction" },
  { id: "optics", name: "Optics", blurb: "Reflection, refraction, lenses, interference and diffraction.", icon: "optics" },
  { id: "modern-physics", name: "Modern Physics", blurb: "Photoelectric effect, atomic models and nuclei.", icon: "modern" },
  { id: "electronics", name: "Electronics", blurb: "Semiconductors, diodes, transistors and logic gates.", icon: "electronics" },
];

export interface Simulation {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: CategoryId;
  status: "live" | "coming-soon";
  /** Path of the original standalone HTML file (live simulations only). */
  file?: string;
  /** Optional thumbnail under /assets/thumbnails/. A category tile is used if omitted. */
  thumbnail?: string;
  levels: Level[];
  keywords: string[];
  featured?: boolean;
  /** Iframe height on desktop in px (the viewer adapts on small screens). */
  viewerHeight?: number;
  /** Everything below renders only when supplied. Nothing is auto-generated. */
  intro?: string;
  objectives?: string[];
  instructions?: string[];
  equations?: { label: string; lines: string[] }[];
  observations?: string[];
  /** Set true while theory/instructions still need the author's review. */
  contentNeedsReview?: boolean;
}

export const SIMULATIONS: Simulation[] = [
  // ───────────────────────────── LIVE ─────────────────────────────
  {
    id: "sim001",
    title: "Refractive Index Using Travelling Microscope",
    slug: "refractive-index-travelling-microscope",
    category: "optics",
    status: "live",
    file: "/sim-files/refractive-index-travelling-microscope.html",
    thumbnail: "/assets/thumbnails/refractive-index-travelling-microscope.jpg",
    description:
      "Measure the refractive index of a glass slab by the apparent-depth method: focus a travelling microscope on a cross, through the slab, and on powder on the top face.",
    intro:
      "Work through the full laboratory procedure in 3D. Set up the microscope, read the vernier scale, record R₁, R₂ and R₃, and calculate the refractive index from your own observations.",
    levels: ["CBSE 9–12", "Undergraduate"],
    keywords: ["refractive index", "travelling microscope", "apparent depth", "glass slab", "vernier", "real depth", "practical", "lab"],
    featured: true,
    viewerHeight: 900,
    contentNeedsReview: true,
    objectives: [
      "Explain why a point below a glass slab appears raised when viewed from above.",
      "Read a vernier scale: main scale reading, vernier coincidence and least count.",
      "Find real depth and apparent depth from three microscope readings (R₁, R₂, R₃).",
      "Calculate the refractive index μ from your observations.",
      "Compare how a constant direction of approach and mixed directions affect the result (backlash).",
    ],
    instructions: [
      "Start with step 1: focus on the cross with no slab, then press Record R₁.",
      "Press Place glass slab, refocus on the cross seen through the slab, and press Record R₂.",
      "Press Sprinkle lycopodium to put powder on the top face, focus on it, and press Record R₃.",
      "Judge focus by sharpness and by parallax: move the mouse across the eyepiece and look for the target sliding against the cross-hair.",
      "Mouse wheel gives fine focus. Arrow keys move 0.01 mm, Shift+arrow 0.1 mm, PgUp/PgDn 1 mm.",
      "Use the Overview, Slab, Side and Vernier buttons to change the view, and Show ray paths to see the refraction.",
      "Repeat for more trials with New trial, then use Download CSV to keep your observation table.",
      "Tick “Reveal the simulation’s true values” only after you have your own answer.",
    ],
    equations: [
      { label: "Snell’s law (air → glass)", lines: ["sin i / sin r = μ"] },
      { label: "Apparent depth (paraxial rays)", lines: ["d = t / μ   so   μ = t / d"] },
      {
        label: "From the three microscope readings",
        lines: ["t = R₃ − R₁        d = R₃ − R₂", "μ = (R₃ − R₁) / (R₃ − R₂)"],
      },
    ],
    observations: [
      "The vernier zero error cancels in μ because only differences of readings are used.",
      "Approaching each focus from the same direction cancels backlash; mixed directions do not.",
      "The simulation includes dispersion, depth of field, working distance of the objective and spherical aberration. It does not model slab wedge or tilt, surface reflections, temperature, absorption or inhomogeneity.",
    ],
  },

  // ─────────────────── COMING SOON (placeholders) ───────────────────
  // Titles below are standard-curriculum placeholders so the library has shape.
  // Replace or delete them to match your real list of ~100 files.
  ...[
    ["sim002", "Projectile Motion", "projectile-motion", "mechanics", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim003", "Atwood Machine", "atwood-machine", "mechanics", ["CBSE 9–12", "JEE Main"]],
    ["sim004", "Young’s Modulus by Searle’s Method", "youngs-modulus-searle", "properties-of-matter", ["CBSE 9–12", "Undergraduate"]],
    ["sim005", "Terminal Velocity in a Viscous Liquid", "terminal-velocity-viscous-liquid", "properties-of-matter", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim006", "Specific Heat by Method of Mixtures", "specific-heat-method-of-mixtures", "thermal-physics", ["CBSE 9–12", "NEET"]],
    ["sim007", "Ideal Gas Laws", "ideal-gas-laws", "thermal-physics", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim008", "Simple Pendulum", "simple-pendulum", "oscillations", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim009", "Spring–Mass System", "spring-mass-system", "oscillations", ["CBSE 9–12", "JEE Main", "JEE Advanced"]],
    ["sim010", "Superposition and Standing Waves", "standing-waves", "waves-and-sound", ["CBSE 9–12", "JEE Advanced"]],
    ["sim011", "Resonance Tube", "resonance-tube", "waves-and-sound", ["CBSE 9–12", "NEET"]],
    ["sim012", "Electric Field of Point Charges", "electric-field-point-charges", "electrostatics", ["CBSE 9–12", "JEE Main", "JEE Advanced"]],
    ["sim013", "Capacitors in Series and Parallel", "capacitors-series-parallel", "electrostatics", ["CBSE 9–12", "JEE Main"]],
    ["sim014", "Ohm’s Law and Resistivity", "ohms-law-resistivity", "current-electricity", ["CBSE 9–12", "NEET"]],
    ["sim015", "Metre Bridge", "metre-bridge", "current-electricity", ["CBSE 9–12"]],
    ["sim016", "Charged Particle in a Magnetic Field", "charged-particle-magnetic-field", "magnetism", ["JEE Main", "JEE Advanced", "NEET"]],
    ["sim017", "Biot–Savart Law", "biot-savart-law", "magnetism", ["JEE Advanced", "Undergraduate"]],
    ["sim018", "Faraday’s Law and Lenz’s Law", "faraday-lenz-law", "electromagnetic-induction", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim019", "AC Generator", "ac-generator", "electromagnetic-induction", ["CBSE 9–12", "JEE Main"]],
    ["sim020", "Convex Lens: Focal Length by Displacement", "convex-lens-focal-length", "optics", ["CBSE 9–12", "NEET"]],
    ["sim021", "Young’s Double Slit Experiment", "youngs-double-slit", "optics", ["JEE Main", "JEE Advanced", "Undergraduate"]],
    ["sim022", "Photoelectric Effect", "photoelectric-effect", "modern-physics", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim023", "Bohr Model of the Hydrogen Atom", "bohr-hydrogen-atom", "modern-physics", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim024", "p–n Junction Diode Characteristics", "pn-junction-diode", "electronics", ["CBSE 9–12", "NEET"]],
    ["sim025", "Logic Gates", "logic-gates", "electronics", ["CBSE 9–12", "NEET"]],
  ].map(
    ([id, title, slug, category, levels]) =>
      ({
        id,
        title,
        slug,
        category,
        levels,
        status: "coming-soon",
        description: `A planned interactive simulation on ${(title as string).toLowerCase()}.`,
        keywords: [(title as string).toLowerCase()],
      }) as Simulation,
  ),
];

/* ───────────────────────── helpers ───────────────────────── */

export const getCategory = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;
export const getSimulation = (slug: string) => SIMULATIONS.find((s) => s.slug === slug);
export const liveSimulations = () => SIMULATIONS.filter((s) => s.status === "live");
export const simulationsIn = (cat: CategoryId) => SIMULATIONS.filter((s) => s.category === cat);

/** Same category first, live before coming-soon; never the simulation itself. */
export function relatedTo(sim: Simulation, limit = 3): Simulation[] {
  const score = (s: Simulation) => (s.category === sim.category ? 2 : 0) + (s.status === "live" ? 1 : 0);
  return SIMULATIONS.filter((s) => s.id !== sim.id)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}
