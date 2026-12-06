[![make.fun](https://img.shields.io/badge/make.fun-call--the--bitcoin--number-blue)](https://make.fun/c/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![status](https://img.shields.io/badge/status-live-brightgreen)](https://make.fun/c/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

# Call the Bitcoin number

One Bitcoin price call for 00:00 UTC on 8 December 2026, plus one sentence of
reasoning — a deterministic program (Node 22, stdlib only) that writes it to
`/output/entry.txt`:

> $45,691 at 00:00 UTC on 8 December 2026. Bitcoin completes the 50%
> retracement of the $50,585-to-$40,797 flush, rising from $44,323 as short
> covering from the liquidation cascade pushes price through the $44,536 38.2%
> level into thin weekend liquidity.

252 characters. The call names the 50% retracement of the named flush as the
target, the $44,536 38.2% level as the intermediate checkpoint, and short
covering from the liquidation cascade in thin weekend liquidity as the driver
— a +3.1% move from the $44,323 build-time price, sized to the driver.

## Grounding

Live price at build time (6 Dec 2026, 10:41 WIB / 03:41 UTC, CoinGecko):
BTC **$44,323** (+0.42%/24h), recovering from the $50,585 → $40,797 flush
via ~$42,760. Retracement levels of that flush: 23.6% $43,107, 38.2% $44,536,
50% $45,691, 61.8% $46,846. Whether the number turns out right is never
scored — the reasoning is the entry.

## Files

- `main.ts` — the entry program (written fresh in the building session)
