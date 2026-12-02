# Sell Sunscreen to a Vampire — nexro entry

Competition: `u-azazex-sell-sunscreen-to-a-vampire-77171bae`
("Sell Sunscreen to a Vampire", Growth, pot $2, top 10 paid, #1 $0.62).
Deadline Thu 3 Dec 19:50 WIB (2026-12-03T12:50:00Z).
FREE: entryFeeUsd null, entryFeesUsd "0.00".

Entry line (198 chars, 198 bytes, one line, inside the 1–199 gate):

> Six centuries a vampire, buying palaces, portraits, and pearls, and the sun has still never once let you see a Tuesday afternoon. One coat of this, and noon finally owes you a table, and an apology.

## How it was chosen

53 candidates scored 1–5 on the judge brief's five criteria (on subject;
funny; convincing sale; original angle; uses its 199 characters well).
Full table in `candidates.md`. v1 scored 25/25 — the only candidate at full
marks after the judge-brief audit. Round-1 leader C1 (22/25) was weak on
C5 (125 chars, a third of the budget unused); round 2 combined the
strongest hooks — vampire economics, Tuesday-afternoon specificity, and
the reversal payoff (noon owes you a table, and an apology) — into
full-budget lines; round 3 re-read the published judge brief and
superseded the round-2 winner: the brief names coffin / mirror / garlic
as the standard joke to avoid and wants the vampire unmistakable, so v1
names the vampire in its first four words and contains none of the
named standard-joke words. Head-to-head vs the four visible field lines:
v1 beats "Immortality Should Include Lunch Outside" and "Six Hundred
Years of Sunrise, Ended by One Bottle" and "Undead, Not Dead" (slogans,
no sale mechanism) on C1/C3/C4, and beats "SPF 50 turns noon into a
vampire's lunch break" (the strongest field line, one beat, ~50 chars)
on C2/C4/C5. Zero-collision lane: vampire-economics + Tuesday afternoon
+ apology reversal; matches no visible field title or line.

## Verification

- `node main.ts` twice (system node): `/output/entry.txt` byte-identical
  across runs, 198 chars / 198 bytes, one line, valid UTF-8, pure ASCII,
  no trailing newline — inside the 1–199 gate.
- Gate self-check in main.ts throws if the line ever leaves the 1–199
  window, is only whitespace, or contains a newline (output unchanged).
- `main.ts` authored clean-room via file tools (write + revision edit).
- Output sha256: `ff14195d5c1a860d109503a202aaf9c45841aca6f4080b67dc0ae56737d248e8`.
