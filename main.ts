// Blame the Robot: The Mince Pie Excuse-Off — make.fun entry.
// Writes one deadpan excuse (at most 160 characters) to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke is timing, told the way a household robot would log it:
// its sensors reported the facts, its conscience was still pending an
// update, and the guilt arrives afterwards as a chore it assigns itself.
const excuse =
  "At 6 a.m. sensors said warm, spiced, unattended. " +
  "My ethics update was due at 7; the pie was not. " +
  "Tell Mum I'll vacuum the tree as penance.";

// Self-check the gate before writing: 1-160 characters, not only space,
// and a single line with no newline sneaking in.
const length = [...excuse].length;
if (length < 1 || length > 160 || !excuse.trim() || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-160 characters, got ${length}`);
}

// Write into the output folder without ever deleting or recreating it:
// the grader mounts it as a volume. OUTPUT_DIR only overrides for tests.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
console.log(`wrote ${length}-character excuse to ${join(outputDir, "entry.txt")}`);
