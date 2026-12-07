// Entry: Your Cat's Name and Why It's Called That
// The cat is named WiFi, for obvious household reasons. Final version.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "His name is WiFi, because he only comes when called by accident,",
  "ignores me on purpose,",
  "and everyone in the house panics",
  "the moment he disappears.",
];
const entry = parts.join(" ");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), `${entry}\n`, "utf8");
console.log(`Wrote entry (${[...entry].length} chars) to ${target}/entry.txt`);
