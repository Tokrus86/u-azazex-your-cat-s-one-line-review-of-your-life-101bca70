// Your Cat's One-Line Review of Your Life Choices.
// Writes one line, in the cat's own voice, reviewing its human's life
// choices, to /output/entry.txt. Node 22 stdlib only. No network, no build step.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "My human bought a bigger house",
  "with a smaller kitchen and called it a promotion;",
  "the mice disagree, and so do I.",
];
const line = parts.join(" ");

// Gate: one line, 1-199 characters, not only whitespace.
if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry line fails gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
