# One Line, No Mercy: Roast Your Codebase

[![make.fun bounty](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/Cube-666/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/Cube-666/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

A deterministic Node program that writes one brutally honest line about a
messy codebase to `/output/entry.txt`: the "temporary" cron job from a 2021
migration that still runs production every night, with the migration team
now reporting to it.

> The cron job marked 'temporary — remove after migration' in 2021 still runs production every night, and the migration team now reports to it.

The line is validated before writing: UTF-8, a single line, 1–180
characters, not only whitespace. No network, no randomness, no input files —
every run writes exactly the same bytes.

## Run

Requires Node 22.18 or later (runs TypeScript directly).

```sh
node main.ts
```

This writes the roast to `/output/entry.txt`. For a local test, override the
destination with `OUTPUT_PATH`:

```sh
OUTPUT_PATH=./entry.txt node main.ts
cat entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Entered on [make.fun](https://make.fun/?ref=k11s2hyb&utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2) with referral link https://make.fun/?ref=k11s2hyb&utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2
