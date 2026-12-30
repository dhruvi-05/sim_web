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
 * Set  recordsReadings: true  if the learner can record readings (shown on 3D Labs; the rest go to Complex Concepts).
 * Nothing else needs to change. Do not mark an entry "live" until it is tested.
 */

export type CategoryId =
  | "mechanics" | "properties-of-matter" | "thermal-physics" | "oscillations"
  | "waves-and-sound" | "electrostatics" | "current-electricity" | "magnetism"
  | "electromagnetic-induction" | "optics" | "modern-physics" | "electronics";

export type Level =
  | "JEE Main" | "JEE Advanced" | "NEET" | "Olympiad" | "Undergraduate";

export const LEVELS: Level[] = ["JEE Main", "JEE Advanced", "NEET", "Olympiad", "Undergraduate"];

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
  /** Free demo: anyone can open it. Every other live simulation needs the paid pass.
   *  Keep in sync with FREE_SLUGS in middleware.ts (checked at build time). */
  free?: boolean;
  /** True when the simulation lets the learner record readings (observation table, Record button).
   *  Those appear on the 3D Labs page; all other live simulations appear on Complex Concepts. */
  recordsReadings?: boolean;
  /** Iframe height on desktop in px (the viewer adapts on small screens). */
  viewerHeight?: number;
  /** Everything below renders only when supplied. Nothing is auto-generated. */
  intro?: string;
  objectives?: string[];
  instructions?: string[];
  equations?: { label: string; lines: string[] }[];
  observations?: string[];
}

export const SIMULATIONS: Simulation[] = [
  // ───────────────────────────── LIVE ─────────────────────────────
  // Equations, objectives and observations below are taken from each simulation's own
  // theory / procedure panel.
  {
    id: "sim026", title: "Banked Road Simulator", slug: "banked-road", category: "mechanics", status: "live",
    file: "/sim-files/banked-road.html", thumbnail: "/assets/thumbnails/banked-road.jpg",
    description: "Drive a car, treated as a point mass, round a banked circular track. Change the bank angle, friction and radius and see the forces and the safe speed window.",
    levels: [],
    keywords: ["banked road", "circular motion", "centripetal force", "friction", "bank angle", "safe speed", "maximum speed"],
    objectives: [
      "Resolve the weight, normal force and friction on a car moving on a banked road.",
      "Find the ideal speed, at which no friction is needed.",
      "See how bank angle, friction coefficient and radius change the minimum and maximum safe speeds.",
      "Check that the mass of the car cancels out of every speed limit.",
    ],
    equations: [
      { label: "Ideal speed (f = 0)", lines: ["N sinθ = mv²/R,  N cosθ = mg", "v = √(R g tanθ)"] },
      { label: "Maximum speed", lines: ["v² = Rg (tanθ + μ) / (1 − μ tanθ)"] },
      { label: "Minimum speed", lines: ["v² = Rg (tanθ − μ) / (1 + μ tanθ)"] },
    ],
    observations: [
      "Mass cancels out of all the speed limits.",
      "If μ tanθ ≥ 1 there is no upper speed limit.",
      "If μ ≥ tanθ the car can stop on the bank, so the minimum speed is 0.",
    ],
  },
  {
    id: "sim027", title: "Galvanometer: Figure of Merit by Half-Deflection", slug: "galvanometer-half-deflection", category: "current-electricity", status: "live",
    file: "/sim-files/galvanometer-half-deflection.html", thumbnail: "/assets/thumbnails/galvanometer-half-deflection.jpg", recordsReadings: true,
    description: "Find the resistance and figure of merit of a galvanometer by the half-deflection method, using a 3D bench with keys, a resistance box and a shunt.",
    levels: [],
    keywords: ["galvanometer", "half deflection", "figure of merit", "shunt", "resistance box", "current sensitivity", "practical", "lab"],
    objectives: [
      "Set up the half-deflection circuit with keys K₁ and K₂, a series resistance R and a shunt S.",
      "Find the galvanometer resistance G from R and S.",
      "Calculate the figure of merit k and the current sensitivity.",
      "Record an observation table of at least five readings and check your errors.",
    ],
    equations: [
      { label: "Full deflection (K₁ closed, K₂ open)", lines: ["I = E / (R + G) = kθ"] },
      { label: "Half deflection (K₂ closed, deflection θ/2)", lines: ["G = R·S / (R − S)"] },
      { label: "Figure of merit", lines: ["k = E / ((R + G)·θ)  in A/div", "Current sensitivity = 1/k  in div/A"] },
    ],
    observations: [
      "Never close K₁ with a low R: a real galvanometer can be damaged.",
      "R should be much larger than S, and R must stay unchanged while S is adjusted.",
      "The cell's internal resistance is taken as zero.",
    ],
  },
  {
    id: "sim028", title: "Meter Bridge: Resistivity of a Wire", slug: "meter-bridge", category: "current-electricity", status: "live",
    file: "/sim-files/meter-bridge.html", thumbnail: "/assets/thumbnails/meter-bridge.jpg", recordsReadings: true,
    description: "Use a 3D meter bridge to find the null point, the unknown resistance of a test wire and its resistivity, including the screw-gauge diameter measurement.",
    levels: [],
    keywords: ["meter bridge", "metre bridge", "wheatstone bridge", "resistivity", "null point", "jockey", "unknown resistance", "practical", "lab"],
    objectives: [
      "Find the balance point of a meter bridge using the jockey and galvanometer.",
      "Calculate an unknown resistance X from the balance length l.",
      "Measure the wire diameter with a screw gauge, including zero error.",
      "Interchange R and X to reduce end errors, then calculate the resistivity ρ.",
    ],
    equations: [
      { label: "Balance condition", lines: ["R / X = l / (100 − l)"] },
      { label: "Unknown resistance", lines: ["X = R (100 − l) / l"] },
      { label: "Resistivity", lines: ["ρ = X π d² / (4 L)"] },
    ],
    observations: [
      "Close the key only while taking readings, so the wire does not heat.",
      "Keep the null point near the middle (30 to 70 cm), where the percentage error is least.",
      "Interchanging R and X reduces the effect of end errors but need not remove it completely.",
    ],
  },
  {
    id: "sim029", title: "p–n Junction Diode: Forward and Reverse Bias", slug: "pn-junction-diode", category: "electronics", status: "live",
    file: "/sim-files/pn-junction-diode.html", thumbnail: "/assets/thumbnails/pn-junction-diode.jpg", recordsReadings: true,
    description: "Run forward and reverse bias experiments on a p–n junction diode, read the V–I characteristic, and look inside the junction in 3D.",
    levels: [],
    keywords: ["pn junction", "diode", "forward bias", "reverse bias", "V-I characteristic", "knee voltage", "depletion region", "semiconductor", "silicon", "germanium"],
    objectives: [
      "Plot the V–I characteristic of a diode in forward and reverse bias.",
      "Identify the knee voltage and the small reverse saturation current.",
      "Compare silicon, germanium and gallium arsenide, and see the effect of temperature, doping and series resistance.",
      "Connect the graph with the depletion region and the carriers shown in the 3D junction view.",
    ],
    equations: [
      { label: "Diode equation", lines: ["I = I_S (e^(V/ηV_T) − 1),  V_T = kT/q"] },
      { label: "Built-in potential", lines: ["V_bi = V_T ln(N_A N_D / n_i²)"] },
      { label: "Depletion width", lines: ["W = √[2ε (V_bi − V)(1/N_A + 1/N_D) / q]"] },
    ],
    observations: [
      "Forward bias narrows the depletion region; beyond the knee voltage the current rises exponentially.",
      "Reverse bias widens the depletion region and only a small saturation current of minority carriers flows, until breakdown.",
      "This is an educational model with typical values, not a datasheet simulation of a particular diode. Meters are treated as ideal.",
    ],
  },
  {
    id: "sim030", title: "Prism: Angle of Minimum Deviation", slug: "prism-minimum-deviation", category: "optics", status: "live",
    file: "/sim-files/prism-minimum-deviation.html", thumbnail: "/assets/thumbnails/prism-minimum-deviation.jpg", recordsReadings: true,
    description: "Vary the angle of incidence on a prism, record the deviation with the pin method, plot δ against i, and find the refractive index of the prism material.",
    levels: [],
    keywords: ["prism", "minimum deviation", "refractive index", "angle of incidence", "dispersion", "pins", "practical", "lab"],
    objectives: [
      "Trace the path of a ray through a prism using the pin method.",
      "Record the deviation δ for at least six angles of incidence on both sides of the minimum.",
      "Plot δ against i and read the angle of minimum deviation δm.",
      "Calculate the refractive index n and see how it changes with the colour of light.",
    ],
    equations: [
      { label: "Refraction and deviation", lines: ["sin i = n sin r₁   ·   r₁ + r₂ = A", "n sin r₂ = sin e   ·   δ = i + e − A"] },
      { label: "At minimum deviation", lines: ["i = e,   r₁ = r₂ = A/2"] },
      { label: "Refractive index", lines: ["n = sin((A + δm)/2) / sin(A/2)"] },
    ],
    observations: [
      "At minimum deviation the ray inside the prism is parallel to the base (for an equilateral or isosceles prism).",
    ],
  },
  {
    id: "sim031", title: "Resonance Tube: Speed of Sound", slug: "resonance-tube", category: "waves-and-sound", status: "live",
    file: "/sim-files/resonance-tube.html", thumbnail: "/assets/thumbnails/resonance-tube.jpg", recordsReadings: true,
    description: "Find the speed of sound in air from two resonance lengths, striking tuning forks of different frequencies over a closed air column in a 3D lab.",
    levels: [],
    keywords: ["resonance tube", "speed of sound", "tuning fork", "air column", "end correction", "resonance", "practical", "lab"],
    objectives: [
      "Strike a tuning fork and lower the water level to find the first and second resonance lengths.",
      "Calculate the wavelength and the speed of sound from L₁ and L₂.",
      "Understand why using two resonance lengths removes the end correction.",
      "Compare the mean speed with the expected value at the room temperature.",
    ],
    equations: [
      { label: "Resonance conditions (closed column)", lines: ["L₁ + e = λ/4", "L₂ + e = 3λ/4"] },
      { label: "Speed of sound", lines: ["v = 2f (L₂ − L₁)", "λ = 2 (L₂ − L₁),  v = fλ"] },
      { label: "End correction", lines: ["e = (L₂ − 3L₁) / 2  (about 0.3 × diameter)"] },
    ],
    observations: [
      "Subtracting the two resonance conditions removes the end correction e from the speed.",
      "The loudness graph peaks at resonance.",
    ],
  },
  {
    id: "sim033", title: "Young’s Modulus by Searle’s Apparatus", slug: "youngs-modulus-searle", category: "properties-of-matter", status: "live",
    file: "/sim-files/youngs-modulus-searle.html", thumbnail: "/assets/thumbnails/youngs-modulus-searle.jpg", recordsReadings: true,
    description: "Load a wire in a 3D Searle’s apparatus, level the spirit level with the micrometer screw, record loading and unloading readings, and calculate Young’s modulus.",
    levels: [],
    keywords: ["searle", "young's modulus", "stress", "strain", "wire", "extension", "micrometer", "spirit level", "elasticity", "practical", "lab"],
    objectives: [
      "Measure the length and diameter of the experimental wire, including screw-gauge zero error.",
      "Load and unload the wire step by step and record the micrometer readings.",
      "Plot extension l against load M and find the slope.",
      "Calculate Young’s modulus Y and see why a reference wire is used.",
    ],
    equations: [
      { label: "Young’s modulus", lines: ["Y = stress / strain = 4MgL / (π d² l)"] },
      { label: "From the l–M graph (slope s)", lines: ["Y = 4gL / (π d² s)"] },
    ],
    observations: [
      "The reference wire hangs from the same support, so thermal expansion and sagging of the support affect both wires equally and cancel.",
      "Do not exceed the elastic limit, and approach the level position from one direction to avoid backlash.",
      "Wire thickness and frame movement are enlarged so they can be seen; the readings use true values.",
    ],
  },
  {
    id: "sim034", title: "SHM of Two Particles", slug: "shm-two-particles", category: "oscillations", status: "live",
    file: "/sim-files/shm-two-particles.html", thumbnail: "/assets/thumbnails/shm-two-particles.jpg",
    description: "Watch two particles in simple harmonic motion with different time periods, and find when they are in the same phase, meet, or are in opposite phase.",
    levels: [],
    keywords: ["shm", "simple harmonic motion", "phase", "phase difference", "two particles", "reference circle", "time period", "numericals"],
    objectives: [
      "Relate position and direction of motion to the phase φ on the reference circle.",
      "Tell apart “same phase”, “meeting” and “opposite phase”.",
      "Find the times of these events for two particles with periods T₁ and T₂.",
    ],
    equations: [
      { label: "Phase", lines: ["x = A sin φ,   φ = ωt + δ,   ω = 2π/T"] },
      { label: "Same phase / opposite phase", lines: ["φ₁ − φ₂ = 2πn   (same phase)", "φ₁ − φ₂ = (2n+1)π   (opposite phase)"] },
      { label: "Meeting (x₁ = x₂)", lines: ["φ₁ − φ₂ = 2πn   or   φ₁ + φ₂ = (2m+1)π"] },
    ],
    observations: [
      "The phase difference changes by 2π in a time T₁T₂ / (T₂ − T₁).",
      "The model assumes equal amplitude, the same line and mean position, and no collision between the particles.",
    ],
  },
  {
    id: "sim035", title: "Spring Constant Lab", slug: "spring-constant", category: "oscillations", status: "live",
    file: "/sim-files/spring-constant.html", thumbnail: "/assets/thumbnails/spring-constant.jpg", recordsReadings: true,
    description: "Find the spring constant three ways: from load and extension, from the time period of oscillation, and by showing how k depends on spring length.",
    levels: [],
    keywords: ["spring constant", "hooke's law", "force constant", "oscillation", "time period", "extension", "load", "series", "parallel", "practical", "lab"],
    objectives: [
      "Use the static method to find k from the slope of the load–extension graph.",
      "Use the oscillation method to find k from the slope of the T²–m graph.",
      "Show that the spring constant is inversely proportional to the length of the spring.",
      "Compare springs and the gravity of the Earth, Mars and the Moon.",
    ],
    equations: [
      { label: "Hooke’s law and static method", lines: ["F = −kx", "k = mg / x  (slope of F against x)"] },
      { label: "Oscillation method", lines: ["T = 2π √(M/k),   M = m + mₛ/3", "T² = (4π²/k) m + (4π²/k)(mₛ/3)"] },
      { label: "Springs in combination", lines: ["Series: 1/k = 1/k₁ + 1/k₂", "Parallel: k = k₁ + k₂"] },
    ],
    observations: [
      "Stay within the elastic limit, read with the block at rest, and keep your eye level with the pointer.",
      "In the oscillation method the moving spring adds one third of its mass to the oscillating mass.",
    ],
  },
  {
    id: "sim036", title: "Two-Rope Wave Lab", slug: "two-rope-wave", category: "waves-and-sound", status: "live",
    file: "/sim-files/two-rope-wave.html", thumbnail: "/assets/thumbnails/two-rope-wave.jpg",
    description: "Send pulses and waves along two ropes of different thickness joined at a junction, and see reflection, transmission, speed and wavelength change.",
    levels: [],
    keywords: ["waves", "rope", "reflection", "transmission", "pulse", "impedance", "wave speed", "tension", "linear density", "junction"],
    objectives: [
      "Send a pulse or a continuous wave from a lighter rope into a heavier one, and the reverse.",
      "See how wave speed and wavelength change at the junction while the frequency stays the same.",
      "Predict the amplitude and phase of the reflected and transmitted waves.",
      "Compare the reflected and transmitted power.",
    ],
    equations: [
      { label: "Speed and impedance", lines: ["μ = ρπd²/4,   v = √(T/μ)", "Z = √(Tμ),   λ = v/f"] },
      { label: "Amplitudes", lines: ["r = (v₂ − v₁) / (v₂ + v₁)", "t = 2v₂ / (v₂ + v₁)"] },
      { label: "Power", lines: ["R = r²,   T = 1 − r²"] },
    ],
    observations: [
      "A wave passing into a slower (heavier) rope reflects inverted; into a faster rope it reflects upright.",
      "On a one-dimensional rope the direction cannot bend, so “refraction” here means only the change of speed and wavelength.",
      "The model is for ideal flexible ropes with small slopes. Large amplitudes are drawn for visibility.",
    ],
  },
  {
    id: "sim037", title: "Vernier Callipers: Sphere and Cylinder", slug: "vernier-callipers", category: "mechanics", status: "live",
    file: "/sim-files/vernier-callipers.html", thumbnail: "/assets/thumbnails/vernier-callipers.jpg", recordsReadings: true,
    description: "Measure the outer diameter of a sphere and the inner diameter and depth of a cylinder with 3D vernier callipers and a magnified scale.",
    levels: [],
    keywords: ["vernier calliper", "vernier caliper", "least count", "zero error", "sphere", "cylinder", "inner diameter", "depth", "measurement", "practical", "lab"],
    objectives: [
      "Find the least count of the vernier callipers.",
      "Find the zero error, with its sign, with the jaws closed.",
      "Read the main scale and vernier scale to measure a sphere’s diameter and a cylinder’s inner diameter and depth.",
      "See the effect of parallax, and estimate the uncertainty and volume.",
    ],
    equations: [
      { label: "Least count", lines: ["LC = 1 MSD − 1 VSD = MSD / n"] },
      { label: "Reading", lines: ["Reading = MSR + VC × LC", "Corrected = observed − zero error"] },
      { label: "Volume", lines: ["Sphere: V = πd³/6,  ΔV/V = 3Δd/d", "Cylinder: V = πd²h/4,  ΔV/V = 2Δd/d + Δh/h"] },
    ],
    observations: [
      "To read an inner diameter, rock the calliper: the largest reading is the diameter, since an off-centre position reads a shorter chord.",
      "The 3D engraving is for viewing; take readings from the magnified scale.",
      "The model assumes perfectly flat, parallel jaws that do not deform when gripped.",
    ],
  },
  {
    id: "sim038", title: "Standing Waves: String Fixed at Both Ends", slug: "standing-wave-fixed-fixed", category: "waves-and-sound", status: "live",
    file: "/sim-files/standing-wave-fixed-fixed.html", thumbnail: "/assets/thumbnails/standing-wave-fixed-fixed.jpg",
    description: "See how the two travelling waves on a string fixed at both ends combine into a standing wave, with its nodes, antinodes and allowed frequencies.",
    levels: [],
    keywords: ["standing wave", "stationary wave", "string", "fixed ends", "harmonics", "nodes", "antinodes", "superposition", "wave speed", "tension"],
    objectives: [
      "See a standing wave as the sum of a wave moving right and a wave moving left.",
      "Locate the nodes and antinodes for each mode n.",
      "Find how frequency depends on tension, mass per unit length and length.",
      "Follow the motion of one particle of the string against time.",
    ],
    equations: [
      { label: "Boundary conditions", lines: ["y(0,t) = 0,   y(L,t) = 0", "L = nλ/2,   n = 1, 2, 3 …"] },
      { label: "Wave speed", lines: ["v = √(T/μ)"] },
      { label: "Allowed frequencies", lines: ["f = nv / 2L"] },
    ],
    observations: [
      "Every harmonic (n = 1, 2, 3 …) is allowed.",
      "To keep the animation visible it is capped at 6 cycles per second; increase “Slow motion” to compare speeds correctly.",
    ],
  },
  {
    id: "sim039", title: "Standing Waves: String Fixed at One End, Free at the Other", slug: "standing-wave-fixed-free", category: "waves-and-sound", status: "live",
    file: "/sim-files/standing-wave-fixed-free.html", thumbnail: "/assets/thumbnails/standing-wave-fixed-free.jpg",
    description: "Explore standing waves on a string fixed at one end and free at the other, where only odd harmonics are allowed and the free end is an antinode.",
    levels: [],
    keywords: ["standing wave", "stationary wave", "string", "free end", "odd harmonics", "nodes", "antinodes", "open end", "wave speed"],
    objectives: [
      "See why the free end of the string is an antinode.",
      "Locate the nodes and antinodes for each mode.",
      "Understand why only odd harmonics (1, 3, 5 …) are allowed.",
      "Compare the allowed frequencies with those of a string fixed at both ends.",
    ],
    equations: [
      { label: "Boundary conditions", lines: ["y(0,t) = 0,   ∂y/∂x = 0 at x = L", "L = (2m−1)λ/4"] },
      { label: "Wave speed", lines: ["v = √(T/μ)"] },
      { label: "Allowed frequencies", lines: ["f = (2m−1) v / 4L"] },
    ],
    observations: [
      "Only odd harmonics are allowed (1, 3, 5 …).",
      "To keep the animation visible it is capped at 6 cycles per second; increase “Slow motion” to compare speeds correctly.",
    ],
  },
  {
    id: "sim040", title: "Transverse Standing Waves in a Thin Rod", slug: "standing-wave-thin-rod", category: "waves-and-sound", status: "live",
    file: "/sim-files/standing-wave-thin-rod.html", thumbnail: "/assets/thumbnails/standing-wave-thin-rod.jpg",
    description: "Explore bending vibrations of a thin rod clamped at its midpoint, with both ends free: mode shapes, nodes, frequencies and bending stress.",
    levels: [],
    keywords: ["thin rod", "bending vibration", "flexural", "euler-bernoulli", "cantilever", "clamped", "modes", "nodes", "young's modulus", "bending stress"],
    objectives: [
      "See the mode shapes of a rod clamped at its midpoint, with both halves moving together or on opposite sides.",
      "Find how the frequency depends on Young’s modulus, density, cross-section and length.",
      "Compare the overtones with the fundamental and see that they are not whole-number multiples.",
      "Read the bending stress along the rod for each mode.",
    ],
    equations: [
      { label: "Frequency (Euler–Bernoulli theory)", lines: ["f = (βl)² κ √(Y/ρ) / (2π l²),   l = L/2"] },
      { label: "Allowed values of βl", lines: ["cos(βl) cosh(βl) = −1", "βl = 1.875, 4.694, 7.855 …"] },
      { label: "Radius of gyration", lines: ["κ = d/4  (round),   κ = d/√12  (rectangular)"] },
    ],
    observations: [
      "A rigid clamp holds both displacement and slope at zero, so each half behaves as a cantilever of length l = L/2.",
      "The overtones are not whole-number multiples of the fundamental.",
    ],
  },

  {
    id: "sim032", title: "Screw Gauge: Diameter of a Pin", slug: "screw-gauge", category: "mechanics", status: "live",
    file: "/sim-files/screw-gauge.html", thumbnail: "/assets/thumbnails/screw-gauge.jpg", recordsReadings: true, featured: true,
    description: "Practise reading a screw gauge in 3D: choose a gauge type, find the least count and zero error, then measure a pin’s diameter with a magnified scale, auto-run and an exam mode.",
    levels: [],
    keywords: ["screw gauge", "micrometer", "least count", "zero error", "pitch", "thimble", "ratchet", "measurement", "mystery pin", "practical", "lab"],
    objectives: [
      "Find the least count from the pitch and the number of circular divisions, for any of the gauge presets.",
      "Find the zero error, with its sign, with the jaws closed by the ratchet.",
      "Read the main scale and circular scale at several positions and rotations of the pin.",
      "See how backlash, ratchet force, temperature, taper and an out-of-round pin affect a reading.",
    ],
    equations: [
      { label: "Least count", lines: ["LC = p / N"] },
      { label: "Reading", lines: ["Observed = MSR + CSD × LC"] },
      { label: "Diameter", lines: ["Diameter = Observed − zero error"] },
    ],
    observations: [
      "Take at least 5 readings at different places and directions.",
      "If the circular reading is just below N (say 48 of 50), a main-scale line peeping out at the thimble edge is not yet passed. Do not count it.",
      "In exam mode a mystery pin hides its diameter until you choose to reveal the actual value.",
    ],
  },
  {
    id: "sim041", title: "AC Mains Frequency: Sonometer", slug: "ac-mains-frequency-sonometer", category: "waves-and-sound", status: "live",
    file: "/sim-files/ac-mains-frequency-sonometer.html", thumbnail: "/assets/thumbnails/ac-mains-frequency-sonometer.jpg", recordsReadings: true,
    description: "Find the frequency of the AC mains with a sonometer: a wire in a horseshoe magnet’s field vibrates at the supply frequency, and you tune a knife edge until the paper rider flies off.",
    levels: [],
    keywords: ["sonometer", "ac mains", "frequency", "vibrating wire", "resonance", "tension", "horseshoe magnet", "loops", "practical", "lab"],
    objectives: [
      "Choose a load, wire and knife-edge positions, keeping the magnet midway between the edges.",
      "Move one knife edge slowly until the wire vibrates most and the paper rider flies off.",
      "Record the load, tension, number of loops and vibrating length for 5 or 6 different loads.",
      "Calculate the frequency each time and take the mean.",
    ],
    equations: [
      { label: "Frequency of a vibrating wire", lines: ["f = (p / 2l) √(T / μ)"] },
      { label: "Quantities", lines: ["l = distance AB,  T = Mg  (g = 9.81)", "μ = mass per metre,  p = number of loops"] },
    ],
    observations: [
      "A permanent magnet makes the wire vibrate at the supply frequency, not at twice it.",
      "The vibration is drawn larger than it really is.",
      "You can hide the supply frequency and test yourself, then compare with the value you calculate.",
    ],
  },
  {
    id: "sim042", title: "Multimeter Lab", slug: "multimeter-lab", category: "current-electricity", status: "live",
    file: "/sim-files/multimeter-lab.html", thumbnail: "/assets/thumbnails/multimeter-lab.jpg", recordsReadings: true,
    description: "Learn to use a digital multimeter in 3D: probe 19 components, from resistors to diodes, LEDs and batteries, in the right mode, and note your readings.",
    levels: [],
    keywords: ["multimeter", "voltmeter", "ohmmeter", "continuity", "diode test", "capacitance", "resistor", "probe", "identify component", "practical", "lab"],
    objectives: [
      "Choose the right meter mode for each component: DC volts, resistance, continuity, diode or capacitance.",
      "Place the red and black probes on a component’s terminals and read the display.",
      "Note readings in a log, including with the probes swapped.",
      "Use the Identify test to work out a mystery component from its readings.",
    ],
    observations: [
      "A good diode reads about 0.5 to 0.7 V with the red probe on the anode and the black on the cathode (the band).",
      "Readings are typical teaching values. On real equipment, switch off power, discharge capacitors and take parts out of circuit before testing resistance, diodes or capacitance.",
      "Do not probe mains voltage without training.",
    ],
  },
  {
    id: "sim043", title: "Buoyancy and Temperature", slug: "buoyancy-temperature", category: "thermal-physics", status: "live",
    file: "/sim-files/buoyancy-temperature.html", thumbnail: "/assets/thumbnails/buoyancy-temperature.jpg",
    description: "Raise or lower the temperature and watch a floating block and its liquid expand, change density and shift the immersed depth, then record readings or sweep the temperature.",
    levels: [],
    keywords: ["buoyancy", "thermal expansion", "temperature", "floating", "density", "immersed depth", "archimedes", "expansion coefficient", "practical", "lab"],
    objectives: [
      "See how a block and a liquid expand at different rates as the temperature changes.",
      "Follow the block’s density, the liquid’s density and the immersed fraction as the temperature rises.",
      "Record readings at chosen temperatures, or sweep a range and record automatically.",
      "Read the graph to find values at any temperature.",
    ],
    equations: [
      { label: "Block dimensions and density", lines: ["L = L₀(1 + αΔT)", "ρ = ρ₀ / (1 + αΔT)³"] },
      { label: "Liquid", lines: ["γ = 3αₗ  (volumetric coefficient)"] },
      { label: "Buoyant force", lines: ["F_b = ρₗ·g·A·d"] },
    ],
    observations: [
      "The block’s mass stays fixed, so its density falls as it expands.",
      "The container is assumed rigid, and liquid that rises above 30 cm is flagged as overflow.",
    ],
  },
  {
    id: "sim044", title: "Millikan Oil-Drop Experiment", slug: "millikan-oil-drop", category: "modern-physics", status: "live",
    file: "/sim-files/millikan-oil-drop.html", thumbnail: "/assets/thumbnails/millikan-oil-drop.jpg", recordsReadings: true, free: true,
    description: "Charge oil drops, time their motion with the field off and on between two plates, and calculate the charge on each to see that charge comes in whole multiples of e.",
    levels: [],
    keywords: ["millikan", "oil drop", "elementary charge", "charge quantisation", "stokes law", "terminal velocity", "electric field", "practical", "lab"],
    objectives: [
      "Record the free-fall speed of a drop with the field off, then its speed with the field on.",
      "Calculate the radius and charge of each drop and add it to the data table.",
      "Collect many drops and see that every charge is an integer multiple of e.",
      "Change a drop’s charge with X-rays, and see the effect of the slip correction and Brownian motion.",
    ],
    equations: [
      { label: "Free fall (E = 0)", lines: ["v_f = 2r²(ρ − σ)g / 9η", "r = √(9ηv_f / 2(ρ − σ)g)"] },
      { label: "Field up (rising) or down (falling)", lines: ["qE = 6πηr(v_f + v_r)", "qE = 6πηr(v_d − v_f)"] },
      { label: "Field and quantisation", lines: ["E = V/d", "q = n·e"] },
    ],
    observations: [
      "Every measured charge is an integer multiple of e = 1.602×10⁻¹⁹ C.",
      "Brownian motion makes measurements scatter, so longer timing windows help.",
      "Untick the slip-correction box in the analysis to see the systematic error it causes.",
      "The drop is drawn about 200× larger than real so you can see it.",
    ],
  },
  {
    id: "sim045", title: "Bob on a String: Conical Pendulum", slug: "conical-pendulum", category: "mechanics", status: "live",
    file: "/sim-files/conical-pendulum.html", thumbnail: "/assets/thumbnails/conical-pendulum.jpg",
    description: "A bob moves in a horizontal circle on a string, hanging from above or on a table. Change the angle, radius, speed, gravity, friction and breaking tension, and cut the string to see the path.",
    levels: [],
    keywords: ["conical pendulum", "circular motion", "centripetal force", "tension", "bob on a string", "string cut", "spherical pendulum", "friction"],
    objectives: [
      "Resolve the tension and weight into the centripetal force for a conical pendulum.",
      "Find the exact speed for a horizontal circle and see what other speeds do.",
      "See the effect of gravity (Earth, Mars, Moon, Jupiter), friction and air drag.",
      "Cut the string and compare the real path with the predicted one.",
    ],
    equations: [
      { label: "Ideal theory, no friction", lines: ["L = r / sinθ,   v = √(g r tanθ)", "ω = v / r,   T = mg / cosθ"] },
      { label: "Period and acceleration", lines: ["Period = 2π √(L cosθ / g)", "a = g tanθ"] },
    ],
    observations: [
      "A launch speed of 1.00× gives the exact horizontal circle; other values give a wobbling spherical-pendulum path.",
      "With friction the bob loses energy and spirals down and inward.",
      "This simulation loads Three.js from the internet (cdnjs), so it needs a connection.",
    ],
  },
  {
    id: "sim046", title: "Death Sphere Simulator", slug: "death-sphere", category: "mechanics", status: "live",
    file: "/sim-files/death-sphere.html", thumbnail: "/assets/thumbnails/death-sphere.jpg",
    description: "Drive a car round the inside of a sphere, in a vertical loop or a horizontal ring, and see the forces, the speed limits and what the driver feels.",
    levels: [],
    keywords: ["death sphere", "wall of death", "vertical loop", "circular motion", "normal reaction", "friction", "minimum speed", "centripetal"],
    objectives: [
      "Find the normal force and the friction needed at any position on the loop.",
      "See the minimum speed at the top and the minimum bottom speed when coasting.",
      "Compare the vertical loop with a horizontal ring at a chosen height.",
      "Read what the driver feels in multiples of mg.",
    ],
    equations: [
      { label: "Vertical loop (radial)", lines: ["N = mv²/R + mg cosφ"] },
      { label: "Critical conditions", lines: ["Min speed at top = √(gR)", "Min bottom speed if coasting = √(5gR)"] },
    ],
    observations: [
      "With the engine holding speed, traction supplies f = mg sinφ so that the speed stays constant.",
      "This simulation loads Three.js from the internet (jsDelivr). Its own loading message says it needs a connection the first time.",
    ],
  },
  {
    id: "sim047", title: "How Airplanes Fly: Lift and Bernoulli", slug: "airplane-lift-bernoulli", category: "properties-of-matter", status: "live",
    file: "/sim-files/airplane-lift-bernoulli.html", thumbnail: "/assets/thumbnails/airplane-lift-bernoulli.jpg", free: true,
    description: "Change wing size, wing shape, body shape, angle and speed, and watch the air speed up over the top, the pressure drop and the lift appear, in cross-section, in 3D and from the front.",
    levels: [],
    keywords: ["airplane", "lift", "bernoulli", "wing", "angle of attack", "pressure", "streamlines", "kutta-joukowski", "aerofoil", "fluid dynamics"],
    objectives: [
      "See why air moves faster over the top of a wing and why the pressure there is lower.",
      "Read the pressure distribution and the lift force on the wing.",
      "Find the angle of attack for level flight, where lift equals weight.",
      "Compare wing planforms and body shapes, starting from real aircraft presets.",
    ],
    equations: [
      { label: "Bernoulli, along a streamline", lines: ["p + ½ρv² + ρgh = constant"] },
      { label: "Pressure coefficient", lines: ["Cp = (p − p∞) / (½ρV²) = 1 − (v/V)²"] },
      { label: "Circulation lift", lines: ["L′ = ρVΓ  (Kutta–Joukowski)"] },
    ],
    observations: [
      "The total p + ½ρv² is the same at the free stream, the upper surface and the lower surface, while v and p individually differ.",
      "The lift from the pressure integral and from the circulation are computed separately, and they agree.",
    ],
  },
  {
    id: "sim048", title: "Conservation of Angular Momentum", slug: "angular-momentum-conservation", category: "mechanics", status: "live",
    file: "/sim-files/angular-momentum-conservation.html", thumbnail: "/assets/thumbnails/angular-momentum-conservation.jpg",
    description: "See angular momentum conserved when a gymnast tucks in mid-somersault and when a person on a turntable pulls dumbbells in.",
    levels: [],
    keywords: ["angular momentum", "conservation", "moment of inertia", "turntable", "gymnast", "rotational kinetic energy", "torque", "dumbbells"],
    objectives: [
      "See that with no external torque, L = Iω stays constant.",
      "Watch ω rise when the moment of inertia falls on tucking or pulling the dumbbells in.",
      "Follow the rotational kinetic energy and see where the extra energy comes from.",
      "Change the dumbbell mass and see how much I changes.",
    ],
    equations: [
      { label: "Conservation", lines: ["L = Iω  (constant),   ω = L / I"] },
      { label: "Kinetic energy", lines: ["½Iω² = L² / 2I"] },
      { label: "Turntable model", lines: ["I = I_body + I_table + 2mr²"] },
    ],
    observations: [
      "The extra rotational energy comes from the work done by the muscles pulling the mass inward.",
      "Raising the turntable changes only the view: gravity acts along the axis, so it exerts no torque and ω is unchanged.",
      "The gymnast model is a simplified rigid body with a time-varying I.",
    ],
  },
  {
    id: "sim049", title: "Atomiser and Bernoulli Lab", slug: "atomiser-bernoulli", category: "properties-of-matter", status: "live",
    file: "/sim-files/atomiser-bernoulli.html", thumbnail: "/assets/thumbnails/atomiser-bernoulli.jpg",
    description: "Squeeze air through a narrow throat: the air speeds up, its pressure drops, and atmospheric pressure pushes liquid up the dip tube until it sprays.",
    levels: [],
    keywords: ["atomiser", "bernoulli", "perfume spray", "venturi", "pressure drop", "suction head", "dip tube", "liquid density", "nozzle"],
    objectives: [
      "Raise the air speed slowly and find the threshold at which spraying starts.",
      "See how the throat diameter changes the pressure drop.",
      "Compare liquids of different density, and different values of gravity and air density.",
      "Watch the spray fade as the bottle empties.",
    ],
    equations: [
      { label: "Suction head", lines: ["h = ΔP / (ρ_l g)"] },
      { label: "Throat", lines: ["v₂ ∝ 1/D₂²,  so ΔP grows roughly as 1/D₂⁴"] },
    ],
    observations: [
      "Spraying starts when the liquid column climbs past the nozzle height.",
      "ΔP is proportional to the air density, so thinner air gives a weaker spray.",
      "Nozzle and tube widths are drawn about 2× larger than the bottle for visibility.",
    ],
  },
  {
    id: "sim050", title: "Bernoulli’s Theorem: Variable-Diameter Tube", slug: "bernoulli-theorem", category: "properties-of-matter", status: "live",
    file: "/sim-files/bernoulli-theorem.html", thumbnail: "/assets/thumbnails/bernoulli-theorem.jpg",
    description: "Follow an ideal fluid through a variable-diameter tube and see continuity and Bernoulli’s theorem at work, with live pressure, speed and energy readouts.",
    levels: [],
    keywords: ["bernoulli", "continuity equation", "venturi", "pressure", "kinetic energy", "tube", "hydraulic grade line", "fluid flow", "incompressible"],
    objectives: [
      "See that a narrower section means faster flow (continuity).",
      "Follow the pressure, kinetic and potential energy per unit volume along the tube.",
      "See the Venturi effect: pressure falls where the speed rises.",
      "Read the live concept checks.",
    ],
    equations: [
      { label: "Continuity", lines: ["A₁v₁ = A₂v₂ = Q"] },
      { label: "Bernoulli, per unit volume", lines: ["P + ½ρv² + ρgh = constant"] },
      { label: "From Euler’s equation", lines: ["dP = −ρ(v dv + g dh)"] },
    ],
    observations: [
      "The colour of the liquid shows the local gauge pressure: orange is low, blue is high.",
      "If the absolute pressure drops below the vapour pressure the liquid boils or cavitates, and Bernoulli no longer applies.",
      "Tube widths are exaggerated relative to heights so the shape is visible.",
    ],
  },
  {
    id: "sim051", title: "Bicycle Friction Lab", slug: "bicycle-friction", category: "mechanics", status: "live",
    file: "/sim-files/bicycle-friction.html", thumbnail: "/assets/thumbnails/bicycle-friction.jpg", free: true,
    description: "Find the direction and size of the road’s friction on the front and rear wheels of a bicycle in pure rolling, while pedalling, braking or freewheeling.",
    levels: [],
    keywords: ["bicycle", "friction", "rolling", "static friction", "pure rolling", "wheel", "torque", "braking", "traction"],
    objectives: [
      "Find the direction of the friction on each wheel when pedalling, braking and coasting.",
      "See why the friction on a rolling wheel is static and does no work.",
      "Show that a free wheel has friction only while its speed changes.",
      "Compare an ideal bicycle with one that has realistic resistance.",
    ],
    equations: [
      { label: "Pure rolling", lines: ["v = ωR,   a = αR", "|f| ≤ μN"] },
      { label: "Each wheel", lines: ["I·α = τ − R·f   so   f = τ/R − (I/R²)·a"] },
      { label: "Whole bicycle and rider", lines: ["a = (P − D + Στ/R) / (M + 2I/R²)"] },
    ],
    observations: [
      "The contact point of the wheel has velocity v − ωR = 0, so the friction is static and does no work.",
      "The top of the wheel moves at 2v, the hub at v and the contact point at 0.",
      "Friction f > 0 means forward and f < 0 backward (the force of the road on the tyre).",
    ],
  },
  {
    id: "sim052", title: "Binary System and Centre of Mass", slug: "binary-system-com", category: "mechanics", status: "live",
    file: "/sim-files/binary-system-com.html", thumbnail: "/assets/thumbnails/binary-system-com.jpg",
    description: "Two bodies move under their mutual gravity while the centre of mass stays fixed. Change the masses and separation and watch each body orbit the centre of mass.",
    levels: [],
    keywords: ["binary system", "centre of mass", "center of mass", "gravity", "two body", "orbit", "reduced mass", "mutual gravitation"],
    objectives: [
      "See that the centre of mass of the system stays fixed at the origin.",
      "Find how far each body is from the centre of mass for different masses.",
      "Change the masses and the separation and compare the paths.",
    ],
    equations: [
      { label: "Centre of mass", lines: ["m₁r₁ = m₂r₂"] },
    ],
    observations: [
      "The centre of mass always lies on the line joining the two masses.",
      "Each mass orbits the centre of mass at a distance inversely proportional to its mass.",
      "The simulation uses G = 1.",
    ],
  },
  {
    id: "sim053", title: "Block Toppling Simulator", slug: "block-toppling", category: "mechanics", status: "live",
    file: "/sim-files/block-toppling.html", thumbnail: "/assets/thumbnails/block-toppling.jpg",
    description: "Push or tilt a block on a rough surface and see whether it slides or topples, with the shift of the normal reaction shown live.",
    levels: [],
    keywords: ["block toppling", "friction", "sliding", "normal reaction", "torque", "inclined plane", "centre of mass", "tipping"],
    objectives: [
      "Find when a block starts to slide and when it starts to topple.",
      "See the normal reaction shift away from the centre as the force grows.",
      "Compare a horizontal surface with an inclined plane.",
      "Compare the sizes of all the force arrows on one common scale.",
    ],
    equations: [
      { label: "Normal reaction and sliding", lines: ["N = mg cosθ", "Friction holds while |F − mg sinθ| ≤ μN"] },
      { label: "Shift of the normal reaction", lines: ["x = (F·h − mg sinθ·H/2) / N", "Topples when |x| = half the base width"] },
    ],
    observations: [
      "The block topples about a corner, and the pivot is assumed not to slip.",
      "All arrows share one scale (length proportional to force), so sizes can be compared directly.",
    ],
  },
  {
    id: "sim054", title: "Bubbles, Drops and Plates", slug: "bubbles-plates", category: "properties-of-matter", status: "live",
    file: "/sim-files/bubbles-plates.html", thumbnail: "/assets/thumbnails/bubbles-plates.jpg",
    description: "Explore surface tension in 3D: the excess pressure in a drop and a soap bubble, two bubbles on a tube, a double bubble, and liquid between parallel plates.",
    levels: [],
    keywords: ["surface tension", "excess pressure", "soap bubble", "drop", "laplace", "double bubble", "parallel plates", "capillary", "pressure"],
    objectives: [
      "Find the excess pressure in a liquid drop, a soap bubble and an air bubble in a liquid.",
      "See why a smaller bubble has a larger excess pressure.",
      "Follow the derivation from the force on half a sphere and check it by the energy method.",
      "Explore two bubbles on a tube, a double bubble and parallel plates.",
    ],
    equations: [
      { label: "Excess pressure", lines: ["ΔP = 2T/R  (drop, n = 1)", "ΔP = 4T/R  (soap bubble, n = 2)"] },
      { label: "Half-sphere balance", lines: ["Pressure force = ΔP·πR²", "Tension force = n·T·2πR"] },
    ],
    observations: [
      "A soap bubble has two surfaces, so it needs twice the excess pressure of a drop of the same size.",
      "The ΔP against 1/R graph is a straight line through the origin.",
    ],
  },
  {
    id: "sim055", title: "Archimedes and Floatation Lab", slug: "archimedes-floatation", category: "properties-of-matter", status: "live",
    file: "/sim-files/archimedes-floatation.html", thumbnail: "/assets/thumbnails/archimedes-floatation.jpg",
    description: "Immerse objects in liquids from kerosene to mercury and see the buoyant force, apparent weight, fraction submerged and level change, with melting ice and floating ship experiments.",
    levels: [],
    keywords: ["archimedes", "buoyancy", "floatation", "buoyant force", "density", "apparent weight", "melting ice", "ship", "spring balance"],
    objectives: [
      "Find the buoyant force and the apparent weight on a spring balance.",
      "Find the fraction of a floating object that is submerged.",
      "See what happens to the water level when floating ice melts.",
      "See how a ship’s depth changes with the density of the liquid.",
    ],
    equations: [
      { label: "Buoyant force", lines: ["B = ρ_liquid · g · V_submerged"] },
      { label: "Floatation", lines: ["Floats if ρ_obj < ρ_liq,  V_sub / V = ρ_obj / ρ_liq"] },
      { label: "Weight and level", lines: ["Apparent weight = W − B", "Level rise = V_sub / A_tank"] },
    ],
    observations: [
      "The live readings compare the measured submerged fraction with the theoretical ρ_obj / ρ_liq.",
    ],
  },
  {
    id: "sim056", title: "Dielectric in a Parallel-Plate Capacitor", slug: "capacitor-dielectric", category: "electrostatics", status: "live",
    file: "/sim-files/capacitor-dielectric.html", thumbnail: "/assets/thumbnails/capacitor-dielectric.jpg",
    description: "Slide a dielectric slab into a charged parallel-plate capacitor in 3D, with the battery connected or disconnected, and see the charge, field, energy and force.",
    levels: [],
    keywords: ["capacitor", "dielectric", "parallel plate", "capacitance", "energy stored", "polarisation", "bound charge", "battery", "dielectric constant"],
    objectives: [
      "Compare inserting the slab with the battery connected and with it disconnected.",
      "See how the capacitance, charge, voltage and energy change.",
      "See the free and bound charges, the molecular dipoles and the field lines.",
      "Find the force on the slab and the work done by the external agent.",
    ],
    equations: [
      { label: "Energy and charge", lines: ["Q = CV,   U = ½CV²"] },
      { label: "Force on the slab", lines: ["F = ½V² · dC/dx"] },
    ],
    observations: [
      "The force stays constant while the slab is partly inside.",
      "With the battery connected, the battery supplies V·ΔQ: half is stored and half is taken up by the external agent holding the slab back.",
      "The field always pulls the slab into the capacitor.",
    ],
  },
  {
    id: "sim057", title: "Centre of Mass: Explosion, Wedge and Semi-Cylinder", slug: "centre-of-mass", category: "mechanics", status: "live",
    file: "/sim-files/centre-of-mass.html", thumbnail: "/assets/thumbnails/centre-of-mass.jpg",
    description: "Four 3D experiments on the centre of mass: a projectile that bursts in mid-air, a block on a wedge, a semi-cylindrical wedge and a concave quarter-cylinder.",
    levels: [],
    keywords: ["centre of mass", "center of mass", "explosion", "momentum conservation", "wedge", "semi-cylinder", "projectile", "internal forces"],
    objectives: [
      "See that internal forces in an explosion do not change the path of the centre of mass.",
      "Change the burst type, the speed and the direction of the pieces.",
      "Compare the momentum and kinetic energy before and after the burst.",
      "Explore the wedge, semi-cylinder and quarter-cylinder experiments.",
    ],
    equations: [
      { label: "Centre of mass, before the pieces land", lines: ["R_cm = Σ mᵢrᵢ / M,   a_cm = g"] },
    ],
    observations: [
      "Momentum is conserved through the burst, but kinetic energy is not.",
      "Only when a piece reaches the ground does an external force bend the centre of mass away from its parabola.",
    ],
  },
  {
    id: "sim058", title: "Conductor with Cavities", slug: "conductor-cavity", category: "electrostatics", status: "live",
    file: "/sim-files/conductor-cavity.html", thumbnail: "/assets/thumbnails/conductor-cavity.jpg",
    description: "Place charges inside cavities in a charged conductor and see the induced surface charge, the field lines and the shielding, solved live by a boundary-element method.",
    levels: [],
    keywords: ["conductor", "cavity", "electrostatic induction", "shielding", "surface charge density", "earthing", "electrostatic shielding", "field lines", "induced charge"],
    objectives: [
      "See the induced charge on a cavity wall and on the outer surface.",
      "Move a charge inside a cavity and see how the charge on the surfaces redistributes.",
      "Add an external charge and see that it cannot change anything inside a cavity.",
      "Compare an isolated conductor with an earthed one.",
    ],
    observations: [
      "An external charge rearranges the outer surface charge but cannot change anything inside a cavity.",
      "The conductor is isolated by default, so its charge Q is conserved; the Earthing option changes this.",
      "Hover over a surface to read its charge density σ.",
    ],
  },
  {
    id: "sim059", title: "Door Mechanics", slug: "door-mechanics", category: "mechanics", status: "live",
    file: "/sim-files/door-mechanics.html", thumbnail: "/assets/thumbnails/door-mechanics.jpg",
    description: "Push a 3D door and see the torque about the hinge axis, the applied force and the reaction force on each hinge, live.",
    levels: [],
    keywords: ["door", "torque", "hinge", "reaction force", "moment", "lever arm", "rotation", "applied force", "angular acceleration"],
    objectives: [
      "See the torque change with the handle distance and the force direction.",
      "Compare a normal push, a push near the hinge and an angled push.",
      "See the reaction force on each hinge, in its components and as a total.",
      "Change the door mass, the number of hinges and the damping.",
    ],
    equations: [
      { label: "Torque about the hinge axis", lines: ["τ = d · F⟂"] },
    ],
    observations: [
      "The weight carried by the bottom hinge is a setting, and the rest is shared among the other hinges.",
      "The wall gap is shown so the hinge geometry is visible.",
    ],
  },
  {
    id: "sim060", title: "Electric Flux and Gauss’s Law", slug: "electric-flux", category: "electrostatics", status: "live",
    file: "/sim-files/electric-flux.html", thumbnail: "/assets/thumbnails/electric-flux.jpg",
    description: "Explore electric flux through a plane, cone, cylinder, hemisphere and sphere in 3D, with field lines, the area vector and Gauss’s law checked against a built-in self-test.",
    levels: [],
    keywords: ["electric flux", "gauss's law", "gauss law", "area vector", "field lines", "closed surface", "electric field", "solid angle"],
    objectives: [
      "Find the flux through an open surface from the angle between E and the area vector.",
      "See that the flux through a closed surface depends only on the charge inside.",
      "See that charges outside and the position of the charge inside do not matter.",
      "Try the presets, such as a charge at the centre of a sphere or a charge outside a cylinder.",
    ],
    equations: [
      { label: "Flux through a surface", lines: ["Φ = ∫ E·n̂ dA", "Uniform field: Φ = E A cosθ"] },
      { label: "Gauss’s law (closed surface)", lines: ["Φ = Q_inside / ε₀"] },
    ],
    observations: [
      "Gauss’s law does not apply to open surfaces.",
      "The flux through an open surface equals the flux through the flat disc that spans its rim.",
      "A built-in self-test runs the model against exact results.",
    ],
  },
  {
    id: "sim061", title: "Hydraulic Lift and Brake", slug: "hydraulic-lift-brake", category: "properties-of-matter", status: "live",
    file: "/sim-files/hydraulic-lift-brake.html", thumbnail: "/assets/thumbnails/hydraulic-lift-brake.jpg",
    description: "Pump a hydraulic lift and a hydraulic brake in 3D and see Pascal’s law, the pressure, the mechanical advantage and the work done.",
    levels: [],
    keywords: ["hydraulic lift", "hydraulic brake", "pascal's law", "pressure", "mechanical advantage", "piston", "force multiplier", "incompressible fluid"],
    objectives: [
      "See that pressure applied to an enclosed fluid is transmitted equally everywhere.",
      "Find the output force and the mechanical advantage from the piston areas.",
      "Find the least effort that will lift a load, and see the pump stall when it is too low.",
      "Compare the work done on the effort piston and by the load piston.",
    ],
    equations: [
      { label: "Pascal’s law", lines: ["P = F₁/A₁ = F₂/A₂"] },
      { label: "Volume", lines: ["A₁·d₁ = A₂·d₂"] },
      { label: "Lift", lines: ["Output force F₂ = P·A₂", "Mechanical advantage = A₂/A₁"] },
    ],
    observations: [
      "If the output force F₂ is less than the load’s weight, the pump stalls.",
      "Choose a load preset (a motorbike, car, SUV or truck) or set your own mass.",
    ],
  },
  {
    id: "sim062", title: "Inclined Rod Rotation", slug: "inclined-rod-rotation", category: "mechanics", status: "live",
    file: "/sim-files/inclined-rod-rotation.html", thumbnail: "/assets/thumbnails/inclined-rod-rotation.jpg",
    description: "Spin a thin rod about a vertical axis at a fixed angle to it and see why the angular momentum points away from the angular velocity, and the torque that results.",
    levels: [],
    keywords: ["inclined rod", "angular momentum", "angular velocity", "torque", "moment of inertia", "precession", "rigid body", "rotation"],
    objectives: [
      "See why L and ω are not parallel for an inclined rod.",
      "See L sweep out a cone around the axis once per turn.",
      "Find the components of L and the torque the bearing must supply.",
      "Change the angle, spin rate, mass, length and pivot point.",
    ],
    equations: [
      { label: "Angular momentum", lines: ["L = I⊥ (ω − (ω·ê) ê)", "Lz = I⊥ ω sin²α", "|Lx,y| = I⊥ ω sinα cosα"] },
      { label: "Torque", lines: ["τ = ω × L"] },
      { label: "Moment of inertia", lines: ["I⊥ = Mℓ²/3  (pivot at one end)", "I⊥ = Mℓ²/12  (pivot at the centre)"] },
    ],
    observations: [
      "A thin rod has almost no moment of inertia about its own axis, so only the part of ω perpendicular to the rod contributes to L.",
      "Unless α = 90°, L points away from ω.",
      "This simulation loads Three.js and fonts from the internet (cdnjs, Google Fonts), so it needs a connection.",
    ],
  },
  {
    id: "sim063", title: "Magnus Effect Lab", slug: "magnus-effect", category: "properties-of-matter", status: "live",
    file: "/sim-files/magnus-effect.html", thumbnail: "/assets/thumbnails/magnus-effect.jpg",
    description: "Launch a spinning ball and see it swerve: the air moves faster on one side, so the pressure there is lower and the ball is pushed sideways.",
    levels: [],
    keywords: ["magnus effect", "spinning ball", "bernoulli", "swing", "lift coefficient", "drag", "football", "cricket ball", "spin"],
    objectives: [
      "See why a spinning ball is pushed perpendicular to its velocity and its spin axis.",
      "Compare the path with spin and without spin, in side view and top view.",
      "Try ball presets (football, tennis, baseball, cricket, golf, table tennis).",
      "Read the air flow around the ball in the zoomed Bernoulli panel.",
    ],
    equations: [
      { label: "Magnus force", lines: ["F_M = ½ ρ A C_L v²", "direction: ω̂ × v̂"] },
      { label: "Spin parameter", lines: ["S = rω / v"] },
    ],
    observations: [
      "Zero spin, zero air density or a vacuum gives zero Magnus force.",
      "The flow panel is an idealised 2-D potential flow with exaggerated spin coupling, for insight and not exact numbers.",
    ],
  },
  {
    id: "sim064", title: "Images in Two Inclined Plane Mirrors", slug: "plane-mirrors-inclined", category: "optics", status: "live",
    file: "/sim-files/plane-mirrors-inclined.html", thumbnail: "/assets/thumbnails/plane-mirrors-inclined.jpg",
    description: "Place an object between two plane mirrors at any angle and see every image, the number of reflections that made it, and whether it is inverted.",
    levels: [],
    keywords: ["plane mirrors", "inclined mirrors", "images", "number of images", "reflection", "angle between mirrors", "lateral inversion", "kaleidoscope"],
    objectives: [
      "Find the number of images for different angles between the mirrors.",
      "Follow how each image is made by one or more reflections.",
      "Compare an object on the bisector with one off it.",
      "See which images are laterally inverted.",
    ],
    equations: [
      { label: "Number of images (m = 360°/θ)", lines: ["m even:  n = m − 1", "e.g. 360°/θ = 6 (even)  →  n = 5"] },
    ],
    observations: [
      "All images lie on a circle centred on the hinge.",
      "Odd-order images (1, 3, 5 … reflections) are laterally inverted; even-order images keep the object’s handedness.",
    ],
  },
  {
    id: "sim065", title: "Projectile Motion Lab", slug: "projectile-motion", category: "mechanics", status: "live",
    file: "/sim-files/projectile-motion.html", thumbnail: "/assets/thumbnails/projectile-motion.jpg",
    description: "Launch a projectile with and without air resistance in 3D, with graphs of height, acceleration, velocity and distance side by side, on Earth, the Moon, Mars or Jupiter.",
    levels: [],
    keywords: ["projectile motion", "range", "maximum height", "time of flight", "air resistance", "drag", "trajectory", "launch angle", "gravity"],
    objectives: [
      "Compare the paths with and without air resistance.",
      "Change the speed, angle, azimuth, launch height and gravity.",
      "Read the graphs: h–t, a–t, v–t, v–h, speed–h and s–t.",
      "Compare the time of flight, maximum height, range and landing speed and angle.",
    ],
    observations: [
      "Both cases run side by side and a table gives the live values for each.",
      "The air-drag factor can be set directly or from an object preset such as a cricket ball, football or tennis ball.",
    ],
  },
  {
    id: "sim066", title: "Pulley String-Constraint Lab", slug: "pulley-string-constraint", category: "mechanics", status: "live",
    file: "/sim-files/pulley-string-constraint.html", thumbnail: "/assets/thumbnails/pulley-string-constraint.jpg",
    description: "Move masses by hand and see how the string length ties their motion together, then release them and see the dynamics, for four pulley systems.",
    levels: [],
    keywords: ["pulley", "string constraint", "atwood machine", "floating pulley", "block and tackle", "constraint relation", "tension", "acceleration"],
    objectives: [
      "Use the fixed-length string to find the constraint between the positions and speeds.",
      "Move the masses by hand and watch the string-length ledger balance.",
      "Compare a fixed pulley, a floating pulley, a mixed system and a block and tackle.",
      "Release the system and compare the dynamics with the constraint result.",
    ],
    equations: [
      { label: "Constraint (one fixed pulley)", lines: ["y₁ + y₂ + πR = L", "v₁ + v₂ = 0   so   a₂ = −a₁"] },
      { label: "Dynamics", lines: ["a₁ = (m₁ − m₂)g / (m₁ + m₂)", "T = 2m₁m₂g / (m₁ + m₂)"] },
    ],
    observations: [
      "The pulleys are ideal and massless and the string is inextensible.",
      "A single fixed pulley only redirects the string.",
    ],
  },
  {
    id: "sim067", title: "Rotating Liquid Lab", slug: "rotating-liquid", category: "properties-of-matter", status: "live",
    file: "/sim-files/rotating-liquid.html", thumbnail: "/assets/thumbnails/rotating-liquid.jpg",
    description: "Spin a container of liquid and watch its surface become a paraboloid. Change the speed, liquid, gravity, fill level and container, and see the forces and pressures.",
    levels: [],
    keywords: ["rotating liquid", "paraboloid", "free surface", "centrifugal force", "angular velocity", "pressure", "vortex", "fluid in rotating container"],
    objectives: [
      "See the free surface of a rotating liquid take the shape of a paraboloid.",
      "Find the heights at the axis and at the wall, and the slope at the wall.",
      "Sweep one parameter and see its effect on the surface in a chart.",
      "See the dry-floor vortex, spilling and the closed-lid case.",
    ],
    equations: [
      { label: "Free surface", lines: ["z = z₀ + ω²r² / (2g)"] },
      { label: "Force on a fluid element", lines: ["Centrifugal force F_c = mω²r"] },
    ],
    observations: [
      "z₀ is solved numerically so that the liquid volume is conserved, including the dry-floor vortex, the rim (spill) limit and the closed-lid case.",
      "The spin-up time constant lets the liquid lag behind the container.",
    ],
  },
  {
    id: "sim068", title: "Static Friction: Self-Adjusting Force", slug: "static-friction", category: "mechanics", status: "live",
    file: "/sim-files/static-friction.html", thumbnail: "/assets/thumbnails/static-friction.jpg",
    description: "Apply a force to a block on a horizontal surface or an inclined plane and see static friction adjust itself, up to its limit, before the block slips.",
    levels: [],
    keywords: ["static friction", "kinetic friction", "inclined plane", "angle of repose", "normal reaction", "limiting friction", "coefficient of friction"],
    objectives: [
      "See that static friction grows or shrinks to match the force trying to move the block.",
      "Find the maximum static friction and the point where the block starts to slide.",
      "Tilt the plane and find the critical angle.",
      "Compare the static and kinetic friction on different planets.",
    ],
    equations: [
      { label: "Normal force and limits", lines: ["N = mg cosθ", "Max static friction = μs·N", "Kinetic friction = μk·N"] },
      { label: "Critical angle", lines: ["θ = tan⁻¹(μs)"] },
    ],
    observations: [
      "Friction on a resting block adjusts itself up to a limit of μs·N.",
      "This simulation loads Three.js from the internet (jsDelivr), so it needs a connection.",
    ],
  },
  {
    id: "sim060", title: "Convex Lens: 3D Candle Image Formation", slug: "convex-lens-candle", category: "optics", status: "live",
    file: "/sim-files/convex-lens-candle.html", thumbnail: "/assets/thumbnails/convex-lens-candle.png", recordsReadings: true,
    description: "Explore image formation by a convex lens in 3D with a moving candle, screen, principal rays, and object-image velocity relation.",
    levels: [],
    keywords: ["convex lens", "candle", "image formation", "thin lens", "magnification", "ray diagram", "optics", "3d"],
    objectives: [
      "Verify the thin-lens formula 1/u + 1/v = 1/f and magnification m = −v/u.",
      "Observe real inverted images on the screen and virtual erect images when u < f.",
      "Verify the longitudinal velocity relation v_i = m² v_o.",
    ],
    equations: [
      { label: "Thin-lens equation", lines: ["1/u + 1/v = 1/f", "m = −v/u"] },
      { label: "Image velocity", lines: ["v_i = m² · v_o"] },
    ],
    observations: [
      "When u < f, the image is virtual, erect, and magnified on the same side as the candle.",
    ],
  },
  {
    id: "sim061", title: "2D Convex Lens Parallax Lab", slug: "convex-lens-parallax-2d", category: "optics", status: "live",
    file: "/sim-files/convex-lens-parallax-2d.html", thumbnail: "/assets/thumbnails/convex-lens-parallax-2d.png", recordsReadings: true,
    description: "Find the focal length of a convex lens by removing parallax between the inverted image and an image needle on a 2D optical bench.",
    levels: [],
    keywords: ["convex lens", "parallax", "u-v method", "focal length", "optical bench", "optics", "2d", "lab"],
    objectives: [
      "Remove parallax between the image needle tip and the inverted image tip.",
      "Determine the focal length f = uv / (u − v) from multiple u–v readings.",
    ],
    equations: [
      { label: "Focal length (u–v method)", lines: ["1/f = 1/v − 1/u", "f = uv / (u − v)"] },
    ],
    observations: [
      "No relative movement between the two tips as the eye moves means parallax is removed.",
    ],
  },
  {
    id: "sim062", title: "Refractive Index of a Glass Slab: Travelling Microscope Lab", slug: "travelling-microscope", category: "optics", status: "live",
    file: "/sim-files/travelling-microscope.html", thumbnail: "/assets/thumbnails/travelling-microscope.png", recordsReadings: true,
    description: "Measure the refractive index of a glass slab using a 3D travelling microscope and the apparent-depth method with vernier readings and lycopodium powder.",
    levels: [],
    keywords: ["travelling microscope", "refractive index", "glass slab", "apparent depth", "vernier", "lycopodium", "optics", "3d", "lab"],
    objectives: [
      "Focus on the ink cross without the slab (R1), through the slab (R2), and on lycopodium powder on top (R3).",
      "Read the vertical vernier scale and calculate μ = (R3 − R1) / (R3 − R2).",
      "Observe how backlash, working distance, dispersion, and spherical aberration affect measurements.",
    ],
    equations: [
      { label: "Apparent depth & refractive index", lines: ["μ = Real depth / Apparent depth", "μ = (R₃ − R₁) / (R₃ − R₂)"] },
    ],
    observations: [
      "Approaching focus from the same direction each time cancels screw backlash.",
      "This simulation loads Three.js from the internet (jsDelivr), so it needs a connection.",
    ],
  },
  {
    id: "sim063", title: "3D Concave Lens Parallax Lab", slug: "concave-lens-parallax-3d", category: "optics", status: "live",
    file: "/sim-files/concave-lens-parallax-3d.html", thumbnail: "/assets/thumbnails/concave-lens-parallax-3d.png", recordsReadings: true,
    description: "Find the focal length of a concave lens using a convex lens on a 3D optical bench by removing parallax in two steps.",
    levels: [],
    keywords: ["concave lens", "parallax", "optical bench", "focal length", "convex lens", "combination", "optics", "3d"],
    objectives: [
      "Locate the real inverted image formed by the convex lens alone and remove parallax with the image needle.",
      "Insert the concave lens between the convex lens and the image, then shift the image needle to the new image position.",
      "Record object and image distances for the concave lens and compute its focal length f = uv / (u − v).",
    ],
    equations: [
      { label: "Thin-lens & concave lens formula", lines: ["1/v − 1/u = 1/f", "f = uv / (u − v)"] },
    ],
    observations: [
      "The real image from the convex lens acts as a virtual object for the concave lens.",
      "Move the eye left and right in eye-end view to confirm zero relative shift between the image and needle tips.",
    ],
  },
  {
    id: "sim064", title: "2D Concave Lens Parallax Lab", slug: "concave-lens-parallax-2d", category: "optics", status: "live",
    file: "/sim-files/concave-lens-parallax-2d.html", thumbnail: "/assets/thumbnails/concave-lens-parallax-2d.png", recordsReadings: true,
    description: "Find the focal length of a concave lens using an auxiliary convex lens on a 2D virtual optical bench with eye-view parallax testing.",
    levels: [],
    keywords: ["concave lens", "parallax", "optical bench", "focal length", "convex lens", "optics", "2d"],
    objectives: [
      "Align the object needle, convex lens, and image needle along the principal axis and remove parallax.",
      "Add the concave lens and shift the image needle to locate the shifted real image.",
      "Use the recorded u and v values relative to the concave lens to determine its focal length.",
    ],
    equations: [
      { label: "Concave lens focal length", lines: ["1/v − 1/u = 1/f", "f = uv / (u − v)"] },
    ],
    observations: [
      "Because the concave lens diverges the converging rays, the final image shifts further away from the lens.",
      "Matching the needle tip height to the principal axis makes parallax removal accurate.",
    ],
  },
  {
    id: "sim065", title: "2D Concave Mirror Parallax Lab", slug: "concave-mirror-parallax-2d", category: "optics", status: "live",
    file: "/sim-files/concave-mirror-parallax-2d.html", thumbnail: "/assets/thumbnails/concave-mirror-parallax-2d.png", recordsReadings: true,
    description: "Determine the focal length of a concave mirror on a 2D optical bench by removing parallax between the inverted real image and an image needle.",
    levels: [],
    keywords: ["concave mirror", "parallax", "optical bench", "focal length", "mirror formula", "optics", "2d"],
    objectives: [
      "Place the object needle beyond the focal point F and align both needle tips on the principal axis.",
      "Move the image needle and test parallax in the eye view until the inverted image and needle tip move together.",
      "Record u and v readings and verify f = uv / (u + v) (magnitudes).",
    ],
    equations: [
      { label: "Mirror formula", lines: ["1/v + 1/u = 1/f", "f = uv / (u + v) (for real image magnitudes)"] },
    ],
    observations: [
      "When the image needle is at the true image plane, shifting the eye left or right produces no relative displacement.",
      "You can record multiple (u, v) pairs and export them as CSV.",
    ],
  },
  {
    id: "sim066", title: "3D Concave Mirror Parallax Lab", slug: "concave-mirror-parallax-3d", category: "optics", status: "live",
    file: "/sim-files/concave-mirror-parallax-3d.html", thumbnail: "/assets/thumbnails/concave-mirror-parallax-3d.png", recordsReadings: true,
    description: "Determine the focal length of a concave mirror on an interactive 3D optical bench with a live eye-view inset for parallax testing.",
    levels: [],
    keywords: ["concave mirror", "parallax", "optical bench", "focal length", "mirror formula", "optics", "3d"],
    objectives: [
      "Orbit the 3D optical bench and position the object and image needles along the scale.",
      "Use the eye-view inset while shifting the eye left and right to eliminate parallax between the inverted image and needle.",
      "Record u and v values across trials to calculate the mirror's focal length.",
    ],
    equations: [
      { label: "Mirror formula", lines: ["1/v + 1/u = 1/f", "f = uv / (u + v) (for real image magnitudes)"] },
    ],
    observations: [
      "The inset view shows what the observer sees along the optical bench as the eye moves horizontally.",
      "Zero parallax occurs only when the image needle tip coincides with the real inverted image.",
    ],
  },
  {
    id: "sim069", title: "Angular Momentum Collision Lab", slug: "angular-momentum-collision", category: "mechanics", status: "live",
    file: "/sim-files/angular-momentum-collision.html", thumbnail: "/assets/thumbnails/angular-momentum-collision.png",
    description: "Simulate a particle colliding perpendicularly with a free or hinged uniform rod on a smooth horizontal table and compare linear momentum, angular momentum, and kinetic energy about any axis.",
    levels: [],
    keywords: ["angular momentum", "collision", "rod", "hinge", "centre of percussion", "impulse", "restitution", "conservation", "mechanics"],
    objectives: [
      "Compare free and hinged rod collisions across elastic, partially elastic, and sticking cases.",
      "Check conservation of angular momentum L about different fixed axes before and after impact.",
      "Locate the centre of percussion where the hinge experiences zero impulse.",
    ],
    equations: [
      { label: "Free rod collision", lines: ["J = (1 + e)u / (1/m + 1/M + d²/I)", "I = Mℓ² / 12,  ω = Jd / I"] },
      { label: "Hinged rod & centre of percussion", lines: ["J = (1 + e)u / (1/m + b²/I_h)", "d = −ℓ² / (12h) ⇒ zero hinge impulse"] },
    ],
    observations: [
      "For a free rod, angular momentum is conserved about every fixed axis.",
      "For a hinged rod, angular momentum is conserved about the hinge axis, while linear momentum changes due to the hinge impulse.",
    ],
  },
  {
    id: "sim070", title: "Angular Momentum Simulator (2D)", slug: "angular-momentum-2d", category: "mechanics", status: "live",
    file: "/sim-files/angular-momentum-2d.html", thumbnail: "/assets/thumbnails/angular-momentum-2d.png",
    description: "Visualize angular momentum L = r × p, lever arm r⊥, and torque τ = r × F about any movable axis for straight-line, circular, elliptical, wavy, and projectile motion.",
    levels: [],
    keywords: ["angular momentum", "torque", "lever arm", "cross product", "orbit", "projectile", "kepler", "mechanics", "2d"],
    objectives: [
      "Drag the axis O to see how L and τ change for the same motion.",
      "Observe that L stays constant in straight-line motion about any axis and in circular/elliptical motion about the force centre.",
      "Verify that the slope of the L-versus-time graph equals the torque τ.",
    ],
    equations: [
      { label: "Angular momentum & torque", lines: ["L = r × p = m(x v_y − y v_x)", "|L| = m v r⊥", "τ = r × F = dL / dt"] },
    ],
    observations: [
      "Even when distance r changes continuously in straight-line motion, L stays constant because r⊥ is fixed.",
      "In an elliptical orbit, L is constant about the focus but varies about the centre or the other focus.",
    ],
  },
  {
    id: "sim071", title: "Angular Velocity Simulator (2D)", slug: "angular-velocity-2d", category: "mechanics", status: "live",
    file: "/sim-files/angular-velocity-2d.html", thumbnail: "/assets/thumbnails/angular-velocity-2d.png",
    description: "Explore how angular velocity ω = v⊥ / r depends on the chosen axis O across straight-line, circular, elliptical, sine-wave, and projectile paths.",
    levels: [],
    keywords: ["angular velocity", "radial velocity", "transverse velocity", "projectile", "circle", "ellipse", "mechanics", "2d"],
    objectives: [
      "Decompose velocity into radial (v∥) and perpendicular (v⊥) components relative to axis O.",
      "See how moving axis O changes the ω(t) graph and direction of rotation.",
      "Compare ω about a chosen axis with the turning rate of the velocity vector in projectile motion.",
    ],
    equations: [
      { label: "Angular velocity about axis O", lines: ["ω = v⊥ / r = (r × v) / r²", "v∥ = (r · v) / r"] },
    ],
    observations: [
      "Only the component v⊥ perpendicular to r contributes to rotation about O.",
      "For a point on a circle, ω about a point on the circumference is constant and equals v / (2R).",
    ],
  },
  {
    id: "sim072", title: "Relative Angular Velocity on a Rigid Body", slug: "relative-angular-velocity", category: "mechanics", status: "live",
    file: "/sim-files/relative-angular-velocity.html", thumbnail: "/assets/thumbnails/relative-angular-velocity.png",
    description: "Pick symmetric or asymmetric 2D rigid bodies, drag points A, B, and axis O, and verify that the relative angular velocity ω of B with respect to A always equals the body's ω.",
    levels: [],
    keywords: ["relative angular velocity", "rigid body", "planar motion", "rotation", "translation", "asymmetric body", "mechanics", "2d"],
    objectives: [
      "Test discs, rings, triangles, L-shapes, irregular plates, and unequal dumbbells under combined rotation and translation.",
      "Compare the velocity of B relative to A with the angular velocity ω_B/A = (r × v_B/A) / d².",
      "Contrast the body-fixed observer A with a ground-fixed observer P.",
    ],
    equations: [
      { label: "Relative kinematics on a rigid body", lines: ["v_B/A = v_B − v_A = ω × r", "ω_B/A = (r_x v_y − r_y v_x) / d² = ω", "a_B/A = α × r − ω² r"] },
    ],
    observations: [
      "Every pair of distinct points on a rigid body has the exact same relative angular velocity, independent of shape, axis position, or translation.",
      "A ground-fixed observer P generally measures a different angular velocity for B than an observer fixed at A.",
    ],
  },
  {
    id: "sim073", title: "Ohm's Law (resistance/cm)", slug: "ohms-law-resistance-per-cm", category: "current-electricity", status: "live",
    file: "/sim-files/ohms-law-resistance-per-cm.html", thumbnail: "/assets/thumbnails/ohms-law-resistance-per-cm.png",
    description: "Measure the potential difference V and current I across a resistance wire on a 3D lab bench, vary the rheostat and wire length, plot V vs I, and determine resistance per unit length (R/L).",
    levels: [], recordsReadings: true,
    keywords: ["ohm's law", "resistance per cm", "resistivity", "ammeter", "voltmeter", "rheostat", "current electricity", "3d lab"],
    objectives: [
      "Connect and read the DC supply, voltmeter, ammeter, and rheostat on a 3D laboratory bench.",
      "Record V and I across multiple rheostat settings and wire lengths (L) with optional zero-error practice.",
      "Plot V against I to find total resistance R and calculate resistance per centimetre (R/L).",
    ],
    equations: [
      { label: "Ohm's law & resistance per unit length", lines: ["V = I R", "R = ρ L / A", "Resistance per cm = R / L (Ω/cm)"] },
    ],
    observations: [
      "For a uniform wire at constant temperature, the V–I graph is a straight line passing through the origin.",
      "Doubling the wire length L doubles the resistance R, keeping R/L constant for a given material and gauge.",
    ],
  },

  // ─────────────────── COMING SOON (placeholders) ───────────────────
  // Titles below are standard-curriculum placeholders so the library has shape.
  // Replace or delete them to match your real list of ~100 files.
  ...[
    ["sim003", "Atwood Machine", "atwood-machine", "mechanics", ["JEE Main"]],
    ["sim005", "Terminal Velocity in a Viscous Liquid", "terminal-velocity-viscous-liquid", "properties-of-matter", ["JEE Main", "NEET"]],
    ["sim006", "Specific Heat by Method of Mixtures", "specific-heat-method-of-mixtures", "thermal-physics", ["NEET"]],
    ["sim007", "Ideal Gas Laws", "ideal-gas-laws", "thermal-physics", ["JEE Main", "NEET"]],
    ["sim008", "Simple Pendulum", "simple-pendulum", "oscillations", ["JEE Main", "NEET"]],
    ["sim012", "Electric Field of Point Charges", "electric-field-point-charges", "electrostatics", ["JEE Main", "JEE Advanced"]],
    ["sim013", "Capacitors in Series and Parallel", "capacitors-series-parallel", "electrostatics", ["JEE Main"]],
    ["sim014", "Ohm’s Law and Resistivity", "ohms-law-resistivity", "current-electricity", ["NEET"]],
    ["sim016", "Charged Particle in a Magnetic Field", "charged-particle-magnetic-field", "magnetism", ["JEE Main", "JEE Advanced", "NEET"]],
    ["sim017", "Biot–Savart Law", "biot-savart-law", "magnetism", ["JEE Advanced"]],
    ["sim018", "Faraday’s Law and Lenz’s Law", "faraday-lenz-law", "electromagnetic-induction", ["JEE Main", "NEET"]],
    ["sim019", "AC Generator", "ac-generator", "electromagnetic-induction", ["JEE Main"]],
    ["sim020", "Convex Lens: Focal Length by Displacement", "convex-lens-focal-length", "optics", ["NEET"]],
    ["sim021", "Young’s Double Slit Experiment", "youngs-double-slit", "optics", ["JEE Main", "JEE Advanced"]],
    ["sim022", "Photoelectric Effect", "photoelectric-effect", "modern-physics", ["JEE Main", "NEET"]],
    ["sim023", "Bohr Model of the Hydrogen Atom", "bohr-hydrogen-atom", "modern-physics", ["JEE Main", "NEET"]],
    ["sim025", "Logic Gates", "logic-gates", "electronics", ["NEET"]],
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
export const freeSimulations = () => SIMULATIONS.filter((s) => s.status === "live" && s.free);
/** Live simulations that need the paid pass. */
export const paidSimulations = () => SIMULATIONS.filter((s) => s.status === "live" && !s.free);
/** 3D Labs page: live simulations where readings are recorded. */
export const labSimulations = () => SIMULATIONS.filter((s) => s.status === "live" && s.recordsReadings);
/** Complex Concepts page: every other live simulation. Exact complement of labSimulations, so nothing repeats. */
export const conceptSimulations = () => SIMULATIONS.filter((s) => s.status === "live" && !s.recordsReadings);
export const simulationsIn = (cat: CategoryId) => SIMULATIONS.filter((s) => s.category === cat);

/** Same category first, live before coming-soon; never the simulation itself. */
export function relatedTo(sim: Simulation, limit = 3): Simulation[] {
  const score = (s: Simulation) => (s.category === sim.category ? 2 : 0) + (s.status === "live" ? 1 : 0);
  return SIMULATIONS.filter((s) => s.id !== sim.id)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}
