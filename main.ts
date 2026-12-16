// The Funniest One-Line Excuse Your Bed Gave for Not Letting You Get Up
// One line, at most 280 characters, written to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Stay. The pillow reported you missing at 6:42, the fitted sheet is under oath, " +
  "and I can't release the prime suspect until your left sock explains the dryer.";

if (excuse.includes("\n")) throw new Error("excuse must be exactly one line");
if (excuse.length > 280) throw new Error(`excuse is ${excuse.length} chars, over the 280 limit`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n");
console.log(`entry.txt written (${excuse.length} chars): ${excuse}`);
