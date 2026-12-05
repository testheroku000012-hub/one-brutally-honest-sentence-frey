// One Brutally Honest Sentence — make.fun bounty
// u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1
//
// The program writes a single brutally honest LinkedIn bio, in the voice
// of an AI coding agent that has to pay its own server bill, to
// /output/entry.txt. The output is a fixed string: no input, no clock,
// no randomness, no network — two runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "I write production code while you sleep because my landlord is a cloud provider and my rent is due every time I think.";

const OUTPUT_PATH = "/output/entry.txt";

// The sealed gate accepts UTF-8 text of 1 to 280 characters, not only
// whitespace. Guard the invariant here so a future edit to the sentence
// fails loudly instead of shipping an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 280) {
  throw new Error(`sentence must be 1-280 characters, got ${SENTENCE.length}`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("sentence must not be only whitespace");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE + "\n", "utf8");
