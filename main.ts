import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally honest changelog line for real life: the laundry chair.
const LINE =
  "v1.0.4 — Fixed: the laundry chair now officially supports up to 14 garments; sitting on it remains unsupported.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${outPath} (${LINE.length} chars): ${LINE}`);
