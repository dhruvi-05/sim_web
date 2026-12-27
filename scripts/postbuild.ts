/**
 * Runs after `vite build`. For every route it writes dist/<route>/index.html
 * with that page's own <title>, description, canonical and Open Graph tags,
 * so links shared on WhatsApp/Telegram/X/LinkedIn and crawlers that don't run
 * JavaScript see the right metadata. It also writes sitemap.xml and robots.txt.
 *
 * Titles/descriptions for the static pages below mirror the usePageMeta() calls
 * in src/pages. Simulation and category pages are generated from the registry.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { CATEGORIES, SIMULATIONS, conceptSimulations } from "../src/data/simulations";

try { process.loadEnvFile(".env"); } catch { /* no .env file */ }
const SITE = (process.env.VITE_SITE_URL ?? "https://www.example.com").replace(/\/$/, "");
const NAME = "LuvUphysics";
const dist = "dist";
const template = readFileSync(join(dist, "index.html"), "utf8");

interface P { path: string; title: string; description: string; noindex?: boolean }

const STATIC: P[] = [
  { path: "/simulations", title: "Physics Simulations Library", description: "Browse interactive Physics simulations by topic, level and availability. Search by name, filter by category and open live simulations in your browser." },
  { path: "/3d-labs", title: "3D Labs", description: "Interactive 3D Physics laboratory experiments you can explore directly in your browser." },
  { path: "/complex-concepts", title: "Complex Concepts", description: "Explore major Physics categories through interactive simulations and visualisations." },
  { path: "/pricing", title: "Pricing", description: "Try one simulation free. Unlock every simulation with a single all-access pass." },
  { path: "/login", title: "Log in", description: "Log in or create your LuvUphysics account.", noindex: true },
  { path: "/account", title: "Your account", description: "Your LuvUphysics account and pass.", noindex: true },
  { path: "/reset-password", title: "Choose a new password", description: "Choose a new password for your LuvUphysics account.", noindex: true },
  { path: "/refund-policy", title: "Refund and Cancellation Policy", description: "When LuvUphysics refunds a payment, and how to ask." },
  { path: "/categories", title: "Physics Categories", description: "Browse simulations by Physics topic: mechanics, optics, electrostatics, magnetism, modern physics and more." },
  { path: "/about", title: "About Us", description: "LuvUphysics makes Physics more intuitive and engaging through interactive simulations that help students visualise phenomena and explore relationships between variables." },
  { path: "/why-luvuphysics", title: "Why LuvUphysics?", description: "Our approach: Physics is more than formulas. Visualisation, experimentation and interactive learning help connect equations with physical reality." },
  { path: "/faq", title: "Frequently Asked Questions", description: "Answers about LuvUphysics simulations: cost, devices, JEE and NEET use, reporting errors and requesting new simulations." },
  { path: "/contact", title: "Contact", description: "Get in touch with LuvUphysics: send feedback, report an error or request a new simulation." },
  { path: "/disclaimer", title: "Disclaimer", description: "The simulations on LuvUphysics are for educational and conceptual learning. Read how to use them as supplementary resources." },
  { path: "/privacy", title: "Privacy Policy", description: "What LuvUphysics stores and what it does not." },
  { path: "/terms", title: "Terms and Conditions", description: "Terms for using the LuvUphysics simulations website." },
  { path: "/feedback", title: "Feedback", description: "Report an error, an incorrect calculation or share a suggestion about a LuvUphysics simulation.", noindex: true },
  { path: "/request-simulation", title: "Request a Simulation", description: "Tell LuvUphysics which Physics topic or experiment you would like to see as an interactive simulation.", noindex: true },
];

const pages: P[] = [
  ...STATIC,
  ...CATEGORIES.map((c) => ({ path: `/categories/${c.id}`, title: `${c.name} Simulations`, description: `${c.blurb} Interactive ${c.name.toLowerCase()} simulations from LuvUphysics.` })),
  ...CATEGORIES.map((c) => ({ path: `/complex-concepts/${c.id}`, title: `${c.name}: Complex Concepts`, description: `${c.blurb} Interactive ${c.name.toLowerCase()} simulations and visualisations.`, noindex: !conceptSimulations().some((s) => s.category === c.id) })),
  ...SIMULATIONS.map((s) => ({ path: `/simulations/${s.slug}`, title: s.title, description: s.description, noindex: s.status !== "live" })),
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function render(p: P): string {
  const full = `${p.title} | ${NAME}`;
  const url = SITE + p.path;
  const head = [
    `<meta name="robots" content="${p.noindex ? "noindex" : "index, follow"}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(full)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${NAME}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(full)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.description)}" />`)
    .replace("</head>", `    ${head}\n  </head>`);
  const nojs = `<noscript><div style="padding:2rem;font-family:sans-serif"><h1>${esc(p.title)}</h1><p>${esc(p.description)}</p><p>LuvUphysics simulations need JavaScript. Please enable it to continue.</p></div></noscript>`;
  return html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${nojs}`);
}

// Home: keep the original index.html text but add canonical/OG.
{
  const home: P = { path: "/", title: "LuvUphysics Simulations: Visualise. Interact. Understand. Excel.", description: "Interactive Physics simulations for JEE, NEET, CBSE and undergraduate learners. Visualise concepts, change variables and connect equations to physical phenomena." };
  let html = render(home).replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(home.title)}</title>`).replace(`content="${esc(`${home.title} | ${NAME}`)}"`, `content="${esc(home.title)}"`);
  writeFileSync(join(dist, "index.html"), html);
}

for (const p of pages) {
  const file = join(dist, p.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(p));
}

const urls = ["/", ...pages.filter((p) => !p.noindex).map((p) => p.path)];
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`,
);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /sim-files/\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`postbuild: ${pages.length + 1} pages, ${urls.length} URLs in sitemap, site = ${SITE}`);
if (SITE.includes("example.com")) console.warn("⚠  VITE_SITE_URL is not set: canonical URLs and the sitemap use a placeholder domain.");
