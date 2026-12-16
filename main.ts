// The Funniest One-Line Excuse Your Bed Gave for Not Letting You Get Up
// make.fun entry: writes exactly one line (at most 280 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The bed is not being cosy, it is running a tiny courtroom: the pillow
// reported its human missing at 6:42, the fitted sheet is under oath,
// and the prime suspect cannot be released until the left sock explains
// the dryer. The oddly specific evidence (6:42, fitted sheet, left sock,
// dryer) keeps the line away from the generic five-more-minutes excuse.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Stay. The pillow reported you missing at 6:42, the fitted sheet is under oath, and I can't release the prime suspect until your left sock explains the dryer.";

// Validate the gate before writing anything: one English line, no
// paragraphs, no lists, no links, at most 280 characters.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("entry line must not contain links");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
// Read back and confirm the file holds exactly the validated line
// plus its single trailing newline, nothing else.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);
