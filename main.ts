// Cat's honest review entry — writes the one-line entry to /output/entry.txt
// Bounty: one line only, max 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "He moved my warm laptop, shut the bathroom door, then acted shocked when I screamed at 3 a.m. Two stars.";

// Validate the entry: non-empty, at most 120 chars, single line.
if (ENTRY.length === 0) {
  throw new Error("Entry must not be empty.");
}
if (ENTRY.length > 120) {
  throw new Error(`Entry is ${ENTRY.length} characters, over the 120 limit.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`Wrote /output/entry.txt (${ENTRY.length} characters).`);
