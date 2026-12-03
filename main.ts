// Adulthood, Reviewed in One Sentence
// make.fun bounty: u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
//
// Writes one single-line product review of being an adult to
// /output/entry.txt. Deterministic, self-contained, no network access:
// the entry is a single hand-crafted line chosen against the judge brief
// (funny, painfully honest, specific adult experience, store-review
// voice, as few words as possible).
//
// Gate: UTF-8 text, 1-160 characters, at most 25 words, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "One star. The upgrade from childhood removed the naps, kept the bedtime, and added a mortgage.";

const words = ENTRY.split(/\s+/).filter(Boolean);
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-160`);
}
if (words.length > 25) {
  throw new Error(`entry is ${words.length} words, must be at most 25`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters (${words.length} words) to ${outPath}`);
console.log(ENTRY);
