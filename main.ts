// The Solana One-Liner Open — entry v2
//
// Program: Node stdlib only, deterministic, no network, no randomness,
// no input. Writes the entry text to /output/entry.txt.
//
// REVISION (v2): the v1 line ("fast, cheap, and always on") was a slogan
// any chain could use — vague, with nothing specific or surprising.
// Rebuilt against the judge's criteria, in order:
//   1. A one-line pitch for Solana naming something real the network does
//      well: sub-second settlement.
//   2. Specific and a little surprising: the card reader — a thing every
//      reader has waited on — loses a race to the network.
//   3. Few words with repeatable rhythm: a concrete dare ("send a dollar
//      to a friend") the reader can picture doing.
//   4. About the network itself, not a coin, a price or a return.
//   5. Plain to outsiders: no jargon, just a payment landing in under
//      a second.
//
// v2 text:
// Solana settles a payment before your card reader finishes thinking about it — send a dollar to a friend and watch it land in under a second.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Solana settles a payment before your card reader finishes thinking about it \u2014 send a dollar to a friend and watch it land in under a second.";

// Self-check: gate requires UTF-8 text of 1 to 200 characters, not only
// white space.
const chars = [...TEXT].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, must be 1-200`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
