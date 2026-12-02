import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Six centuries a vampire, buying palaces, portraits, and pearls, and the sun has still never once let you see a Tuesday afternoon. One coat of this, and noon finally owes you a table, and an apology.";

const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry line is ${chars} chars, outside the 1-199 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
// No trailing newline: the file holds exactly the line, nothing else.
// Verified output: /output/entry.txt sha256 ff14195d5c1a860d109503a202aaf9c45841aca6f4080b67dc0ae56737d248e8 (198 bytes).

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
