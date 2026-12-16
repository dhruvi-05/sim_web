// Verifies every "live" registry entry points at a real file and has unique slugs/ids.
import { existsSync } from "node:fs";
import { SIMULATIONS } from "../src/data/simulations";

let bad = 0;
const seen = new Set<string>();
for (const s of SIMULATIONS) {
  for (const k of [s.id, s.slug]) {
    if (seen.has(k)) { console.error(`✗ duplicate id/slug: ${k}`); bad++; }
    seen.add(k);
  }
  if (s.status === "live") {
    if (!s.file) { console.error(`✗ ${s.slug}: live but no "file"`); bad++; continue; }
    if (!existsSync(`public${s.file}`)) { console.error(`✗ ${s.slug}: missing public${s.file}`); bad++; }
    else console.log(`✓ ${s.slug} -> public${s.file}`);
  }
}
const live = SIMULATIONS.filter((s) => s.status === "live").length;
console.log(`\n${live} live, ${SIMULATIONS.length - live} coming soon.`);
process.exit(bad ? 1 : 0);
