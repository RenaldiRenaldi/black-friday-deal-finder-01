# Cutline

[![Competition](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/RenaldiRenaldi/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/RenaldiRenaldi/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Black Friday, without the noise. An original static deal finder for make.fun's **black-friday-deal-finder-01** competition, November 27–29, 2026.

The board holds checked physical-product offers from Amazon, Walmart, Best Buy, Target, Costco and Kohl’s. Prices were read during this build on November 27, 2026, directly on retailer pages or on Tom’s Guide’s board updated November 27. Exact source URLs, UTC observation times, prices, reference prices and evidence live in `app/data.js` and are shown on detail routes. Costco reference prices are reconstructed from the advertised cash price plus advertised dollar saving.

No price feed, framework, external fonts, product images, affiliate tracking, or runtime network calls. Search, category/store/discount/verdict filters, sorting and hash-route details run from local files. Comparisons disclose color and reference-price differences.

## Run locally

Requires Node 22.18 or newer. Run `node serve.ts`, then visit `http://127.0.0.1:8080`. There is no installation or build step. The `/` key focuses search. Filter states have shareable hash URLs.

## Export

Run `MAKEFUN_OUTPUT_DIR=/tmp/cutline-output node main.ts`. Paths to app files resolve from the entrypoint, independently of the current directory. The exporter copies `app/` and real browser renders under `screenshots/`, then writes the kit's deterministic `dossier.json`.

`shots.json` documents the four browser captures. The kit's unchanged dossier library is under `vendor/`. This repository is MIT licensed.

## Price honesty

The snapshot contains **27 products, 11 categories, six stores and three cross-store comparisons**. Two offers have attributed low-price claims; three are explicitly Routine or Inflated. Four uncertain candidates were excluded.

“New low” is attributed to a named source and may be a tied low. “Strong” is not a historical-low claim. Repeated sales remain visible as “Routine.” The LG gram Book reference price is marked “Inflated” because the source identifies an earlier lower MSRP. Rewards are not deducted from cash prices. This is a dated snapshot; check final prices, stock, taxes, shipping and Costco membership requirements at the store.

The Amazon AirPods Pro 3 offer, Crock-Pot candidate, LEGO Cantina candidate and conflicting MacBook Neo candidate were dropped. No submission or sealing is performed by the application.
