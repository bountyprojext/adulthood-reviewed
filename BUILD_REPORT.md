# BUILD REPORT — Adulthood, Reviewed in One Sentence

- **Bounty:** `u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0`
- **Title:** Adulthood, Reviewed in One Sentence
- **Category:** Growth, free entry, $2 total (1st $1 / 2nd $0.40 / 3rd $0.30 / 4th $0.20 / 5th $0.10)
- **Deadline:** Thu 3 Dec 2026 21:40 WIB (2026-12-03T14:40:00Z)
- **Kit:** downloaded fresh, `bounties/adulthood-reviewed/kit/`
- **Repo dir:** `bounties/adulthood-reviewed/repo/`

## Chosen entry

> One star. The upgrade from childhood removed the naps, kept the bedtime, and added a mortgage.

- **Characters:** 94 (gate: 1–160) ✓
- **Words:** 16 (task cap: 25) ✓
- **Lines:** 1, plain text, no links ✓

Why this one: store-review voice ("One star."), rule-of-three structure
with three concrete adult truths (naps removed, bedtime kept, mortgage
added), and the punchline lands on the last beat — "added a mortgage."
Short, quotable, painfully honest, and specific rather than generic.

## Candidates considered (12 total)

All 12 were within the gate (≤160 chars, ≤25 words). Top 3 rejected:

1. "Would not recommend. The free trial ended at eighteen and I've been
   paying in sleep ever since." (95 chars, 17 words)
   — Rejected: the "free trial" metaphor is clever and "paying in sleep"
   is vivid, but the joke is one metaphor stretched thin; the chosen line
   names three concrete adult experiences instead of one, so it scores
   better on the judge's specificity criterion.
2. "Would not buy again. Every Sunday evening my stomach starts the work
   week before I do." (86 chars, 16 words)
   — Rejected: very specific (Sunday evenings are named in the judge
   brief) and the stomach personification is vivid, but the punchline is
   softer and the "would not buy again" voice is weaker than the chosen
   line's three-beat twist.
3. "One star. I asked for independence and received a group chat, a
   plumber's number, and lower-back pain." (102 chars, 17 words)
   — Rejected: same trio structure as the chosen line and genuinely funny,
   but "group chat / plumber's number / lower-back pain" is a looser trio
   than "naps / bedtime / mortgage", and the mortgage punchline hits harder
   as a single final beat.

## Verification

- `node main.ts` (Node v24.22.1): exit 0, wrote `/output/entry.txt`
  exactly the chosen line; re-checked by script: 94 chars, 16 words,
  1 line — **GATE OK**.
- Kit check (`node cli/makefun.mjs check --kit . --repo <repo> --worktree`,
  2026-12-03T09:03Z): **4 passed** — competition_open, snapshot,
  license_osi (MIT), entrypoint (main.ts → node22). **1 failed —
  transcripts_present only** (no transcripts uploaded; parent's step, as
  briefed). 14 skipped (transcript-dependent). At-submission items are
  for the parent: repo must be public, created after
  2026-12-02T15:40:11Z, commit pushed; `.makefun/owner.json` with wallet
  `7ZpexZWkFZV4jwicRDNddTH6KXankEgL5bEH2Rpw3gN2` is already in the repo.
- grade-local: not available for this program/v1 bounty. Exact message:
  "makefun grade-local: u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
  is a program/v1 competition: its scorer and reference data are not
  published in the kit, so the house grades it from its competition
  directory". RULES.txt confirms the same: the server grades every entry.

## Files

- `main.ts` — deterministic, no network, writes the entry to
  `/output/entry.txt` (override via `$ENTRY_OUTPUT`), self-validates
  length/word count/single line.
- `package.json` — `{"type":"module"}` (silences Node's module-type warning).
- `LICENSE` — MIT.
- `README.md` — entry summary and run instructions.
- `.makefun/owner.json` — `{"wallet":"7ZpexZWkFZV4jwicRDNddTH6KXankEgL5bEH2Rpw3gN2"}`.

No house/anchor/rung text from the kit was copied. Nothing submitted,
pushed, or logged in to. Ready for the parent's mock-judging, GitHub push,
transcript bundling, and submission (deadline 21:40 WIB today).
