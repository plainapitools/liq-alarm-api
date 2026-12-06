# Liq Alarm API

Small Next.js (route handlers only) proxy for the Liq Alarm Android app: warns Jupiter Perps traders before liquidation. It keeps the CoinGecko Pro key server-side.

Market data powered by [CoinGecko](https://www.coingecko.com) API.

## Routes (JSON, CORS open)
- `GET /api/positions?owner=<base58>` open Jupiter Perps positions (SOL/ETH/BTC) with liquidation price and `distancePct` (from Jupiter perps API v2).
- `GET /api/market?symbol=SOL|ETH|BTC` price, 24h change, 30 days of hourly OHLC and the share of 1h candles that moved >= 1/2/3/5/10% (`badHour`, plus `badHourDirectional` down/up). CoinGecko, cached 5 min. `perpsCrowd` has open-interest-weighted funding (`fundingPct`, per funding period, venues differ) and `fundingState` (`longs` above +0.03%, `shorts` below -0.01%, else `neutral`).
- `GET /api/crowd?symbol=SOL|ETH|BTC` top 8 liquidation clusters (0.5% bins, +/-25%) from the [Liquidation Wall](https://github.com/plainapitools/liquidation-wall) snapshot. `distancePct` is signed (negative = below price).
- `POST /api/tx/decrease` body `{positionPubkey, entirePosition?, sizeUsdDelta?, receiveToken?}` returns `{tx, summary}`: an unsigned base64 transaction from Jupiter, to be signed in the user's wallet. Nothing is sent from here.
- `POST /api/arm` body `{address, message, signature}` (base64 message and signature from Sign-In With Solana) returns `{ok}` after verifying the ed25519 signature. Stores nothing.
- `GET /api/health`

## Run
```
cp .env.example .env.local   # set COINGECKO_PRO_KEY
npm i && npm run dev
npm run check                # unit checks for the odds and cluster math
```
Deploy on Vercel with env var `COINGECKO_PRO_KEY`.

MIT license.
