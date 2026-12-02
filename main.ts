// Drama Queen Houseplant — make.fun entry
// Writes a single dramatic line, in the voice of a neglected
// houseplant, to /output/entry.txt (1-140 characters, UTF-8).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

// The line: a deadpan accusation with absurd precision —
// six weeks of neglect, counted walk-bys, and a plant that
// kept score the whole time.
const line =
  "I have stood in this corner, slowly dying, for six weeks, " +
  "and you have walked past me 214 times. I counted.";

function main(): void {
  const text = line.trim();
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  // Single-line gate: the competition counts a line break of either
  // kind as a second line, so both \n and \r are rejected here.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The trimmed text must not be empty: a line of only spaces is
  // not an entry. And the line must read as the houseplant's own
  // complaint — it has to name the neglect (the corner, the
  // walk-bys, the waiting) rather than being any generic sentence.
  if (text.length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (!/corner|walked past|dying/i.test(text)) {
    throw new Error("entry must read as the neglected houseplant speaking");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(ENTRY_PATH, text, "utf8");
  console.log(`wrote ${text.length} characters to ${ENTRY_PATH}`);
}

main();
