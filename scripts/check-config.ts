// Fails the build if the places that must agree about pricing and free demos do not.
// Run by `npm run build`; also: npm run check:config
import { DEFAULT_ACCESS_DAYS, DEFAULT_AMOUNT_PAISE } from "../api/[action]";
import { FREE_SLUGS } from "../middleware";
import { PRICING } from "../src/data/pricing";
import { SIMULATIONS } from "../src/data/simulations";

const problems: string[] = [];
const free = SIMULATIONS.filter((s) => s.status === "live" && s.free).map((s) => s.slug).sort();

if (free.length === 0) problems.push("Expected at least one free demo, found none.");
if (JSON.stringify(free) !== JSON.stringify([...FREE_SLUGS].sort())) problems.push(`Free demos differ: registry [${free}] vs middleware.ts FREE_SLUGS [${FREE_SLUGS}].`);
for (const s of SIMULATIONS) if (s.free && (s.status !== "live" || !s.file)) problems.push(`${s.slug} is marked free but is not a live simulation.`);
if (PRICING.amount * 100 !== DEFAULT_AMOUNT_PAISE) problems.push(`Price differs: src/data/pricing.ts says ₹${PRICING.amount}, api/[action].ts says ${DEFAULT_AMOUNT_PAISE} paise.`);
if (PRICING.accessDays !== DEFAULT_ACCESS_DAYS) problems.push(`Access duration differs: pricing.ts ${PRICING.accessDays} days vs api ${DEFAULT_ACCESS_DAYS} days.`);

if (problems.length) { console.error("✗ config mismatch:\n  - " + problems.join("\n  - ")); process.exit(1); }
console.log(`✓ config consistent: free demo = ${free[0]}, price = ₹${PRICING.amount}, access = ${PRICING.accessDays} days`);
