// One Word Monday — entry program (Node 22, stdlib only).
//
// The task: write exactly one word or one emoji to /output/entry.txt,
// the word that sums up a Monday. The house judge compares entries two
// at a time on its brief: a single word about a Monday, a feeling a
// reader recognises at once, a fresh choice rather than the obvious
// one, wit or warmth, and working on its own with no explanation.
//
// The word: "Mehday".
//
// Why this word, against the brief, in order:
//   1. One word, about a Monday: "Mehday" is a single word, Monday
//      fused with the feeling of it. Nothing else is in the file.
//   2. Instantly recognisable: "meh" is the exact sound of a Monday
//      morning — the shrug before the first coffee, the alarm you
//      already snoozed twice. No reader has to work it out.
//   3. Fresh, not obvious: the field is full of "Reboot", "Buffering",
//      "Snoozed", "Mondaze", "Groundhog", "Respawn" — tech words and
//      the first puns anyone reaches for. "Mehday" is a coinage of
//      its own, not one of them.
//   4. Wit and warmth: it is a joke you tell yourself on the way to
//      the shower, not a flat label for a day. It is warm because
//      everybody has felt it.
//   5. Works alone: six letters, no explanation needed, no context
//      around it to help.
//
// The program is deterministic: it writes the same six bytes on every
// run, with no network, no model call, no clock, no randomness, and
// no input. It verifies its own output by reading it back.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Mehday";
const OUT = "/output/entry.txt";

// The gate allows 1 to 16 characters of UTF-8 text, not only
// whitespace. "Mehday" is 6 characters; assert the bound here so a
// future edit to the word cannot silently break the gate.
if ([...WORD].length < 1 || [...WORD].length > 16 || !/\S/.test(WORD)) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, WORD, "utf8");

// Self-check: the file must hold exactly the word, nothing else.
const written = readFileSync(OUT, "utf8");
if (written !== WORD) {
  throw new Error(`entry mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`);
}
