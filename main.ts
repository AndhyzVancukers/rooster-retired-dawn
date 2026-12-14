// The Funniest Excuse You Overslept With
// make.fun entry: one single-line excuse for oversleeping,
// written to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Revised for the judge brief: alarm-negotiation and cat lines
// crowd this field, so the excuse stays outdoors. Giving the
// rooster a retirement day makes it concrete, and the em dash
// lets "slept through the evidence" land as the punchline.
const excuse =
  "My neighbour's rooster retired on Friday, so dawn arrived " +
  "without a witness — and I slept through the evidence.";

function main(): void {
  if (excuse.length < 1 || excuse.length > 120) {
    throw new Error(`excuse is ${excuse.length} characters; the gate is 1-120`);
  }
  if (excuse.trim() !== excuse || excuse.trim().length === 0) {
    throw new Error("excuse must not be blank or padded with whitespace");
  }
  if (excuse.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, excuse + "\n", "utf8");
  console.log(excuse);
  console.log(`(${excuse.length} characters)`);
}

main();
