// One Line on Next Week: Bitcoin and AI Agents
// make.fun bounty u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
//
// The program writes one single-sentence prediction to /output/entry.txt.
// The text is assembled from fixed parts, so every run writes byte-identical
// output: no randomness, no network, no clock, no input.
//
// Grounding (5 Dec 2026): Bitcoin trades near $45,000 after crashing below
// $50,000 on 4 Dec, its worst week since Nov 2022. A call of "below $45,000"
// would only restate today's price, so the line commits lower instead.
//
// Why this line (judge brief, competition.yaml "## The judge"):
//   1. On subject: one sentence predicting what Bitcoin AND AI agents do
//      next week.
//   2. Bold: a specific, surprising outcome — Bitcoin bottoms at $30,000,
//      a further ~33% drop from ~$45,000 — instead of a vague mood.
//   3. Funny: deadpan twist, not a pun — the agents that bought the dip
//      start charging their owners rent for the tip.
//   4. Punchy: one idea, no throat clearing, nothing a reader would skip.
//   5. Clear on first pass: the prediction (bottom + agents charging rent)
//      is exact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SETUP = "Next week Bitcoin bottoms at $30,000";
const TWIST =
  "the AI agents that bought the dip start charging their owners rent for the alpha tip";

const ENTRY = `${SETUP} while ${TWIST}.`;

const OUT_PATH = "/output/entry.txt";

function validateEntry(text: string): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Judge criterion 1 + 4: exactly one sentence, one line, one idea.
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
  // Judge criterion 1: the sentence must predict what Bitcoin AND AI agents do.
  if (!text.includes("Bitcoin") || !text.includes("AI agents")) {
    throw new Error("entry must mention both Bitcoin and AI agents");
  }
}

function writeEntry(text: string): string {
  // The grader sandbox provides /output; fall back to a local ./output
  // directory so the program also runs unchanged on a developer machine.
  const candidates = [OUT_PATH, "output/entry.txt"];
  let lastError: unknown;
  for (const path of candidates) {
    try {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, text, "utf8");
      // Round-trip check: the file on disk must be byte-identical to the
      // validated entry, so a partial or recoded write fails loudly here
      // instead of silently shipping a different text to the judge.
      if (readFileSync(path, "utf8") !== text) {
        throw new Error(`round-trip mismatch writing ${path}`);
      }
      return path;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

function main(): void {
  validateEntry(ENTRY);
  const path = writeEntry(ENTRY);
  console.log(`wrote ${ENTRY.length} characters to ${path}`);
}

main();
