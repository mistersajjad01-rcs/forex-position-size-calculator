# Forex Position Size Calculator

A free, private calculator that tells you how many lots to trade so a stopped-out trade loses no more than you chose. Built by RCS Traders.

## Features
- EURUSD, GBPUSD, AUDUSD, NZDUSD, USDJPY, USDCHF, USDCAD and gold (XAUUSD)
- Lot size always rounded down to 0.01
- Reward-to-risk ratio
- No sign-up, tracking or server

## Use
Open `index.html` in a browser (keep `calc.js` beside it).

## Host free on GitHub Pages
Settings > Pages > Deploy from a branch > `main` / `(root)`.

## Test
`node --test tests/calc.test.js`

## Formula
lots = (balance x risk%) / loss per lot at the stop

## Limits
USD accounts only. Assumes 100,000 units per forex lot, 100 oz per gold lot and a 0.1 gold pip. Excludes spread, commission, swap and slippage; price gaps can cause larger losses. Not financial advice.

## Licence
MIT
