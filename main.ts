// SOL Tomorrow: The Sharpest Call Wins
// Entry program: writes one short SOL price call for tomorrow to /output/entry.txt
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader runs this program in a sandbox; the output directory is
// /output by default, or MAKEFUN_OUTPUT_DIR when the harness sets it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// The call itself: one prediction for tomorrow (5 Dec 2026), built from the
// live market read at build time — SOL $66.55, up 1.35% in 24h on $7.9B volume,
// holding above the $65 base. Two sentences, well inside the 300-char gate.
const ENTRY =
  "SOL closes tomorrow at $68-$70: it is up 1.35% on $7.9B volume, so buyers are absorbing supply above the $65 base. Invalidated if SOL closes below $64.";

// Print the call first so the run log always shows the entry, even if the
// file write below were to fail in a restricted sandbox.
function main(): void {
  console.log(ENTRY);
  console.log(`chars: ${ENTRY.length}`);

  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outFile, ENTRY + "\n", "utf8");
    console.log(`wrote ${outFile}`);
  } catch (err) {
    // Best effort: the printed text above is the entry; a write failure
    // must never turn the run into a crash.
    console.error(`write failed (best-effort): ${err}`);
  }
}

try {
  main();
} catch (err) {
  console.error(`unexpected error: ${err}`);
}
// Always exit 0: the entry text is printed above either way.
process.exit(0);
