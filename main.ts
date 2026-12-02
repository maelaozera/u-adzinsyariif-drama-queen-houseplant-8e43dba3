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
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(ENTRY_PATH, text, "utf8");
  console.log(`wrote ${text.length} characters to ${ENTRY_PATH}`);
}

main();
