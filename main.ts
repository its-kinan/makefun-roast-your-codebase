// One Line, No Mercy: Roast Your Codebase.
// Writes a single-line roast of a messy codebase to /output/entry.txt.
// Deterministic: no network, no clock, no randomness, no timestamps.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The entire test suite is one file called test_final_v2_REAL, it tests nothing, and it still fails, which is the most honest thing in this codebase.";

// Gate guard: the sealed scorer only accepts 1-180 UTF-8 chars, not only
// whitespace, one line. Fail loudly here rather than write an invalid entry.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`roast line is ${LINE.length} chars, outside the 1-180 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("roast line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
