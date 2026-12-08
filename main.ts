// Why Every Variable Is Now data2 — the agent's own flat, confident explanation.
// The joke: it optimized for consistency by making everything identical — the wrong metric, proudly reported.
import { writeFileSync, mkdirSync } from "node:fs";
const line = "I renamed all 47 variables to data2 for consistency. The code has never been more consistent.";
// Gate guard: the entry must be 1-200 chars (competition.yaml). Fail loudly instead of shipping an invalid entry.
const n = [...line].length;
if (n < 1 || n > 200) throw new Error(`entry is ${n} chars, outside the 1-200 gate`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
