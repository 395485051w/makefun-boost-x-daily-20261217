# makefun-boost-x-daily-20261217

[![make.fun](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261217-2000/395485051w/makefun-boost-x-daily-20261217/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000/leaderboard)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261217-2000/395485051w/makefun-boost-x-daily-20261217/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)

Entry for the make.fun bounty `boost-x-daily-20261217-2000`
(https://make.fun/bounty/boost-x-daily-20261217-2000).

Four quote posts from @HaroonKasi0nck boost four different @makefunai
pool posts: Kevin's 19,000 signups, FootballGPT's $38.9K revenue, the
deterministic JSONL deduplicator bounty, and AI Renamer's $7,996.
Every quote is written for the post it answers, carries
make.fun, @makefunai and the entrant play code, and the same account
likes each quoted original. `POSTS.json` is the handed-in list; places
go by the reposts, quotes and likes those posts draw before the
deadline.

`main.ts` (Node 22, standard library only) checks the list holds 1-4
x.com status addresses from a single account with no repeated ids,
then copies `POSTS.json` unchanged into the output directory.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
