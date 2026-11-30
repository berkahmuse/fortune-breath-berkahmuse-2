// Fortune in One Breath — entry for @berkahmuse-2.
// Writes one line of fortune-cookie wisdom for a human living in 2026
// to /output/entry.txt. Deterministic: the same bytes on every run,
// no network, no randomness, no environment secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "In a world that never stops scrolling, the bravest act is to pause and look up.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
const dir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(outPath, FORTUNE, "utf8");
console.log(`wrote ${FORTUNE.length} chars to ${outPath}`);
