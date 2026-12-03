import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one fixed line selling sunscreen to a vampire.
// Twist: a vampire is immortal, but only ever lives half the day —
// every daylight hour is spent hiding. SPF 50 hands him the other half.
// Revision 2: name the buyer outright. The judge's first criterion needs
// BOTH sunscreen and vampire unmistakable — "immortal" only implies it,
// so the word "vampire" now appears in the line itself.
const LINE =
  "You're immortal, vampire, but you've only lived half your life — every day spent hiding from the sun. One bottle of SPF 50 buys you the other half: apply, step out, and finally see noon.";

const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
