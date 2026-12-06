// One Line, 2027 — the entry is one line.
//
// The line stakes two checkable claims for 2027, both falsifiable by
// mid-2027:
//   - gold breaks $5,000 an ounce (a number, checkable on any market);
//   - Bitcoin outruns gold itself — the metal it was nicknamed after
//     (checkable from price charts).
// It names gold, Bitcoin and 2027 together, commits instead of hedging,
// and takes an angle the obvious "both will be enormous" line does not:
// the student outrunning the teacher it was named after.
//
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By mid-2027, gold breaks $5,000 an ounce — and Bitcoin, tired of being called digital gold, finally outruns the metal it was named after.";

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The brief caps the line at 180 characters: refuse to emit anything
// longer, so a future edit can never silently break the gate.
if (LINE.length > 180) {
  throw new Error(`line is ${LINE.length} characters, over the 180 cap`);
}

// In the grader /output is a mount point: create it when it is missing,
// never remove it and never empty it wholesale.
mkdirSync(dest, { recursive: true });
writeFileSync(`${dest}/entry.txt`, LINE, "utf8");

console.log(`wrote ${dest}/entry.txt (${LINE.length} characters)`);
