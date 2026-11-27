# black-friday-deal-finder-2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/allurapereng/black-friday-deal-finder-2026/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/allurapereng/black-friday-deal-finder-2026/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

PriceProof — a Black Friday deal finder that proves every price. 54 real Black Friday and Cyber Monday deals, each found and checked on 27 November 2026, with an honest verdict on every one (NEW LOW, STRONG, ROUTINE, or INFLATED), a 0–100 deal score, search and filters by category, store and discount, sorting, and the same product compared across stores for 10 products. A static site: no build step, no network request, works on desktop and on a phone.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## How the deals were checked

Every deal lists the store, the sale price, the usual price, when the price was checked (UTC, 27 November 2026) and the source that showed it — a store page or a deals roundup that names the store and the price. A deal whose “sale” price is its usual price is shown as INFLATED, not hidden. See `TEST_LOG.md` for the check log, deal by deal.

## Referral

Built for the make.fun bounty — join with my referral: https://make.fun/r/jmspvkv8
