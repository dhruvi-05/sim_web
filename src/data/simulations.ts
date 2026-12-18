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
  /** Set true while theory/instructions still need the author's review. */
  contentNeedsReview?: boolean;
}

export const SIMULATIONS: Simulation[] = [
  // ───────────────────────────── LIVE ─────────────────────────────
  // Equations, objectives and observations below are taken from each simulation's own
  // theory / procedure panel and still await the author's review (contentNeedsReview).
  {
    id: "sim026", title: "Banked Road Simulator", slug: "banked-road", category: "mechanics", status: "live",
    file: "/sim-files/banked-road.html", thumbnail: "/assets/thumbnails/banked-road.jpg",
    description: "Drive a car, treated as a point mass, round a banked circular track. Change the bank angle, friction and radius and see the forces and the safe speed window.",
    levels: ["CBSE 9–12"],
    keywords: ["banked road", "circular motion", "centripetal force", "friction", "bank angle", "safe speed", "maximum speed"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12", "Undergraduate"],
    keywords: ["galvanometer", "half deflection", "figure of merit", "shunt", "resistance box", "current sensitivity", "practical", "lab"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12", "Undergraduate"],
    keywords: ["meter bridge", "metre bridge", "wheatstone bridge", "resistivity", "null point", "jockey", "unknown resistance", "practical", "lab"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12", "Undergraduate"],
    keywords: ["pn junction", "diode", "forward bias", "reverse bias", "V-I characteristic", "knee voltage", "depletion region", "semiconductor", "silicon", "germanium"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12"],
    keywords: ["prism", "minimum deviation", "refractive index", "angle of incidence", "dispersion", "pins", "practical", "lab"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12"],
    keywords: ["resonance tube", "speed of sound", "tuning fork", "air column", "end correction", "resonance", "practical", "lab"],
    contentNeedsReview: true,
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
    id: "sim032", title: "Screw Gauge: Diameter of a Pin", slug: "screw-gauge", category: "mechanics", status: "live",
    file: "/sim-files/screw-gauge.html", thumbnail: "/assets/thumbnails/screw-gauge.jpg", recordsReadings: true,
    description: "Practise reading a screw gauge in 3D: find the least count and zero error, then measure the diameter of a pin, with a magnified view of the scales.",
    levels: ["CBSE 9–12"],
    keywords: ["screw gauge", "micrometer", "least count", "zero error", "pitch", "thimble", "ratchet", "measurement", "practical", "lab"],
    contentNeedsReview: true,
    objectives: [
      "Find the least count from the pitch and the number of circular divisions.",
      "Find the zero error, with its sign, by closing the jaws with the ratchet.",
      "Read the main scale and circular scale to get the diameter of a pin.",
      "See how backlash, ratchet force, temperature and a tapered or out-of-round pin affect a reading.",
    ],
    equations: [
      { label: "Least count", lines: ["LC = p / N"] },
      { label: "Reading", lines: ["Observed = MSR + CSD × LC"] },
      { label: "Diameter", lines: ["Diameter = Observed − zero error"] },
    ],
    observations: [
      "After reversing, the thimble turns a little before an unloaded spindle moves (backlash). Always approach by closing.",
      "If the circular reading is just below N, a main-scale line peeping out at the thimble edge is not yet passed. Do not count it.",
    ],
  },
  {
    id: "sim033", title: "Young’s Modulus by Searle’s Apparatus", slug: "youngs-modulus-searle", category: "properties-of-matter", status: "live",
    file: "/sim-files/youngs-modulus-searle.html", thumbnail: "/assets/thumbnails/youngs-modulus-searle.jpg", recordsReadings: true,
    description: "Load a wire in a 3D Searle’s apparatus, level the spirit level with the micrometer screw, record loading and unloading readings, and calculate Young’s modulus.",
    levels: ["CBSE 9–12", "Undergraduate"],
    keywords: ["searle", "young's modulus", "stress", "strain", "wire", "extension", "micrometer", "spirit level", "elasticity", "practical", "lab"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12"],
    keywords: ["shm", "simple harmonic motion", "phase", "phase difference", "two particles", "reference circle", "time period", "numericals"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12"],
    keywords: ["spring constant", "hooke's law", "force constant", "oscillation", "time period", "extension", "load", "series", "parallel", "practical", "lab"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12", "Undergraduate"],
    keywords: ["waves", "rope", "reflection", "transmission", "pulse", "impedance", "wave speed", "tension", "linear density", "junction"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12"],
    keywords: ["vernier calliper", "vernier caliper", "least count", "zero error", "sphere", "cylinder", "inner diameter", "depth", "measurement", "practical", "lab"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12", "Undergraduate"],
    keywords: ["standing wave", "stationary wave", "string", "fixed ends", "harmonics", "nodes", "antinodes", "superposition", "wave speed", "tension"],
    contentNeedsReview: true,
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
    levels: ["CBSE 9–12", "Undergraduate"],
    keywords: ["standing wave", "stationary wave", "string", "free end", "odd harmonics", "nodes", "antinodes", "open end", "wave speed"],
    contentNeedsReview: true,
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
    levels: ["Undergraduate"],
    keywords: ["thin rod", "bending vibration", "flexural", "euler-bernoulli", "cantilever", "clamped", "modes", "nodes", "young's modulus", "bending stress"],
    contentNeedsReview: true,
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

  // ─────────────────── COMING SOON (placeholders) ───────────────────
  // Titles below are standard-curriculum placeholders so the library has shape.
  // Replace or delete them to match your real list of ~100 files.
  ...[
    ["sim002", "Projectile Motion", "projectile-motion", "mechanics", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim003", "Atwood Machine", "atwood-machine", "mechanics", ["CBSE 9–12", "JEE Main"]],
    ["sim005", "Terminal Velocity in a Viscous Liquid", "terminal-velocity-viscous-liquid", "properties-of-matter", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim006", "Specific Heat by Method of Mixtures", "specific-heat-method-of-mixtures", "thermal-physics", ["CBSE 9–12", "NEET"]],
    ["sim007", "Ideal Gas Laws", "ideal-gas-laws", "thermal-physics", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim008", "Simple Pendulum", "simple-pendulum", "oscillations", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim012", "Electric Field of Point Charges", "electric-field-point-charges", "electrostatics", ["CBSE 9–12", "JEE Main", "JEE Advanced"]],
    ["sim013", "Capacitors in Series and Parallel", "capacitors-series-parallel", "electrostatics", ["CBSE 9–12", "JEE Main"]],
    ["sim014", "Ohm’s Law and Resistivity", "ohms-law-resistivity", "current-electricity", ["CBSE 9–12", "NEET"]],
    ["sim016", "Charged Particle in a Magnetic Field", "charged-particle-magnetic-field", "magnetism", ["JEE Main", "JEE Advanced", "NEET"]],
    ["sim017", "Biot–Savart Law", "biot-savart-law", "magnetism", ["JEE Advanced", "Undergraduate"]],
    ["sim018", "Faraday’s Law and Lenz’s Law", "faraday-lenz-law", "electromagnetic-induction", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim019", "AC Generator", "ac-generator", "electromagnetic-induction", ["CBSE 9–12", "JEE Main"]],
    ["sim020", "Convex Lens: Focal Length by Displacement", "convex-lens-focal-length", "optics", ["CBSE 9–12", "NEET"]],
    ["sim021", "Young’s Double Slit Experiment", "youngs-double-slit", "optics", ["JEE Main", "JEE Advanced", "Undergraduate"]],
    ["sim022", "Photoelectric Effect", "photoelectric-effect", "modern-physics", ["CBSE 9–12", "JEE Main", "NEET"]],
    ["sim023", "Bohr Model of the Hydrogen Atom", "bohr-hydrogen-atom", "modern-physics", ["CBSE 9–12", "JEE Main", "NEET"]],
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
