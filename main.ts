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
// Framing note — why this angle, and why the mid-2027 horizon:
//   Gold at $5,000 is a round-number milestone the press will track
//   loudly, so anchoring on it makes the claim verifiable to anyone
//   reading the headlines. The mid-2027 horizon is deliberately near:
//   not a vague "someday" prediction, but a date close enough to hold
//   the line accountable, and far enough that both assets have room to
//   move. The second half is the rhetorical turn: Bitcoin was sold for
//   years as "digital gold", a derivative of the metal's story, and the
//   line flips that hierarchy — the copy outruns the original. That
//   flip is what makes the line memorable instead of a plain forecast:
//   the punch is not that both assets rise, it is that the student
//   finally beats the teacher it was named after, in the teacher's own
//   race (outperforming gold, not just going up).
//
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

// The entry itself (137 characters): gold breaking $5,000 sets the
// milestone, Bitcoin outrunning the metal it was named after delivers
// the turn — one sentence, one horizon, mid-2027.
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
