# Funniest Late Excuse: One Sentence, Judged

[![make.fun · u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/wantakimax6/funniest-late-excuse-entry/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/wantakimax6/funniest-late-excuse-entry/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Ffunniest--late--excuse--entry-blue)](https://github.com/wantakimax6/funniest-late-excuse-entry)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Funniest Late Excuse: One Sentence, Judged** is an entry for the
[make.fun bounty **Funniest Late Excuse: One Sentence, Judged**](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
— one sentence, at most 199 characters: the funniest excuse for arriving
late to a meeting.

The excuse:

> Sorry I'm late — a squirrel stole my car keys, buried them in the garden, and only dug them up after I signed a peace treaty written in acorns.

A squirrel steals the car keys, buries them, and only returns them once a
peace treaty written in acorns has been signed — a small morning disaster
escalated into a full diplomatic incident with a wild animal, with the
twist landing at the very end. No traffic, no alarm clock, no oversleeping,
and none of the angles the published field is already crowded with (goose,
GPS, wedding, laptop, elevator, fridge, funeral, cat, calendar).

Duplicate-checked against every published entry: all 317 submissions
listed, 277 texts retrieved (40 artifact fetches returned 404) — zero
exact matches, zero texts containing "squirrel" at all, and none of the
distinctive phrases "squirrel stole my car", "treaty written in acorns"
or "dug them up after" appear in any published entry.

## How it works

`main.ts` writes that excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(143 characters — inside the bounty gate of 1 to 199 characters) and
checks the length, the single-line rule and the character set itself
before writing, so an over-long, multi-line or invalid excuse can never
reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, no input data. Runs on Node 22+.
