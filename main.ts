// Your Cat's Name and Why — entry program.
// Writes the one-line entry to /output/entry.txt for judging.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "His name is WiFi, because he only comes when called by accident, ignores me on purpose, and everyone in the house panics the moment he disappears.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written: ${[...entry].length} characters`);

// Entry checked against the bounty character gate before submission.
