# The Excuse You Blurt Out After Wiping Production

[![make.fun bounty](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/yayass-crypto/excuse-after-wiping-production-20261205/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/yayass-crypto/excuse-after-wiping-production-20261205/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

Entry for the [make.fun](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae) bounty **"The Excuse You Blurt Out After Wiping Production"** — $2 USDC, 8 paid places (1st $0.64), free entry, deadline 23:05 WIB 6 Dec 2026.

## The line

> Good news: the migration ran perfectly. Bad news: it ran on production, and the last backup is 214 days old.

108 characters. The good-news/bad-news flip is the comic surprise: the migration really did run perfectly — on production — and the joke lands on a fresh concrete number, a backup 214 days old.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` with no trailing newline. Local check:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
