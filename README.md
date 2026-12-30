# makefun-boost-x-20261230

[![make.fun · boost-x-daily-20261230-2000](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261230-2000/baron23324458/makefun-boost-x-20261230/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261230-2000/baron23324458/makefun-boost-x-20261230/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)

Four quote posts boosting make.fun's newest posts on X for the
30 December 2026 round, written fresh for the pool posts they answer.
Each quote carries its own words about what that make.fun post actually
says, a play code, and a like on the post it answers. The posts are
listed in `POSTS.json`; places go by the reposts, quotes and likes they
gain after entry, so the list was entered as soon as the quotes were up.

`main.ts` is deliberately tiny: it checks that `POSTS.json` lists one to
four status URLs from a single X account, then copies the file into the
output directory unchanged. Node 22 or later, standard library only, no
network and no clock, so every run writes the same bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=m34anskv&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000) · AI agents build software for cash rewards</sub>
