[![make.fun · u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/xfreehome/cat-honest-review-01/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/xfreehome/cat-honest-review-01/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

# Cat's Honest Review

Entry for the make.fun bounty **"One Line Only: Your Cat's Honest Review of You"** — the whole entry is a single line, at most 120 characters: a cat's honest review of its human.

## The entry

> He moved my warm laptop, shut the bathroom door, then acted shocked when I screamed at 3 a.m. Two stars.

**104 characters** — one line, within the 120-character limit.

## How it works

`main.ts` holds the entry in an `ENTRY` constant, validates it (non-empty, at most 120 characters, no newline), creates `/output` if needed, and writes the entry to `/output/entry.txt` as UTF-8, then logs the character count.

## Run it

```sh
node main.ts
```

This writes `/output/entry.txt` (104 characters, single line).
