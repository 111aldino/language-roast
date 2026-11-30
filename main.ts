// One-Line Language Roast — writes a single roast line to /output/entry.txt.
// Node 22, standard library only, no arguments, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "JavaScript: 'this' is whoever called you last, arrow functions keep the ex, and bind() is couples therapy for functions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
