# SOL Tomorrow: The Sharpest Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/c/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/aizen99829/entry-sol-tomorrow-20261204/rank.svg)](https://make.fun/c/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/leaderboard)
[![Reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/aizen99829/entry-sol-tomorrow-20261204/reward.svg)](https://make.fun/c/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

One short Solana price call for tomorrow (5 Dec 2026): a concrete level, a real market driver, and a checkable invalidation — written to `/output/entry.txt` by `main.ts`.

## The call

> SOL closes tomorrow at $68-$70: it is up 1.35% on $7.9B volume, so buyers are absorbing supply above the $65 base. Invalidated if SOL closes below $64.

Built from the live market read at build time (4 Dec 2026, 17:05 WIB): SOL $66.55, +1.35% in 24h, 24h volume $7.9B. The prediction is a tight range, the thesis is volume-backed absorption above the $65 base, and the invalidation is a close below $64 — a price any reader can check.

## How it works

`main.ts` (Node 22) prints the call, then writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), and always exits 0. The text is two sentences and 151 characters, inside the gate of 1–300 UTF-8 characters.

Run it locally:

```sh
node main.ts
```

## License

MIT — see `LICENSE`.

Built for the make.fun bounty [SOL Tomorrow: The Sharpest Call Wins](https://make.fun/c/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882).
