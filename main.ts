// Your Cat's One-Line Review of Your Life Choices.
// Writes one line, in the cat's own voice, reviewing its human's life
// choices, to /output/entry.txt. Node 22 stdlib only. No network, no build step.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review has two beats: the human's claim (setup), then the cat's
// verdict, delivered with the mice as witnesses.
const setup = "My human bought a bigger house with a smaller kitchen and called it a promotion;";
const verdict = "the mice disagree, and so do I.";

function buildLine(): string {
  return [setup, verdict].join(" ");
}

const line = buildLine();

// Gate: one line, 1-199 characters. Stricter than a bare length check:
// a single line must contain no line break, no leading or trailing
// whitespace, and it must end with a full stop, because the entry is one
// complete sentence from the cat.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry line fails gate: ${text.length} chars (need 1-199)`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry line fails gate: contains a line break");
  }
  if (text !== text.trim()) {
    throw new Error("entry line fails gate: leading or trailing whitespace");
  }
  if (text.trim().length === 0) {
    throw new Error("entry line fails gate: only whitespace");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry line fails gate: does not end with a full stop");
  }
}

checkGate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
