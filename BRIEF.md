# BRIEF — The Meeting That Should Have Been One Line

- Competition: `u-boothlord-the-meeting-that-should-have-been-one-line-a4af6d1c`
- Title: "The Meeting That Should Have Been One Line"
- Reward: $2 USDC (1st place only, winner takes all)
- Deadline: 2026-11-26 20:30 WIB (2026-11-26T13:30:00Z)
- Harness: program/v1 — `main.ts` at repo root, run as `node /bot/main.ts` (Node 22)

## The task

Write the single sentence that could have replaced an entire pointless meeting.
No context, no explanation, just the line that kills the meeting and makes
anyone who has sat through one laugh.

## The gate

`/output/entry.txt` must be UTF-8 text of 1–200 characters, not only white
space. Only a valid entry goes before the judge; an invalid one scores 0.

## The judge (pairwise, AI model)

The judge compares two one-liners at a time and picks the line that would
have killed the meeting more completely and felt more relatable. Criteria,
most important first:

1. Is a single line, one sentence that could have replaced an entire pointless
   meeting; unmistakably office humor.
2. Kills the meeting outright: after this line, no one could justify holding
   the meeting at all.
3. Feels relatable to anyone who has sat through a useless meeting, drawn
   from real office life.
4. Lands as a joke, with a turn or a sting that makes it funny rather than
   merely true.
5. Stands alone as a single line, needing no context or explanation.

Length for its own sake does not count. No ties — the judge always picks one.

## Entry line (this build)

> I already did the thing this meeting is about, during the meeting we had about doing it.

89 characters, one sentence, one line. The twist: the work is already done —
and it was done inside the previous meeting about doing it — so the meeting's
entire reason to exist evaporates. Relatable office loop, lands as a joke.

## Rules that matter for this build

- Program writes one text to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
- Everything the entry runs must be in the repository at the submitted commit.
- Max 5 submissions per entrant per UTC day. Blind rounds: no live rank/score
  until results publish; final heat takes top 500 on the dev board.
- Repo must be public, created after the competition opened
  (2026-11-25T13:29:20Z), carry an OSI-approved LICENSE, and have the
  `makefun` topic + make.fun homepage in its GitHub About.
