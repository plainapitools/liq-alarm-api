import { badHours, type Candle } from "@/lib/math";
import { fundingState } from "@/lib/math";
import { cg, COIN, json, OPTIONS, sym } from "@/lib/util";
export { OPTIONS };

export async function GET(req: Request) {
  const symbol = sym(req);
  if (!symbol) return json({ error: "symbol must be SOL, ETH or BTC" }, 400);
  try {
    const id = COIN[symbol];
    const [px, oh, der] = await Promise.all([
      cg(`/simple/price?ids=${id}&vs_currencies=usd&include_24hr_change=true`, 60),
      cg(`/coins/${id}/ohlc?vs_currency=usd&days=30&interval=hourly`, 300),
      cg(`/derivatives`, 300).catch(() => []),
    ]);
    // Top 5 perpetuals by open interest for this coin across exchanges (CoinGecko /derivatives). funding_rate is % per funding period.
    const top = (der as any[]).filter((d) => d.index_id === symbol && d.contract_type === "perpetual" && d.open_interest > 0)
      .sort((a, b) => b.open_interest - a.open_interest).slice(0, 5);
    const oi = top.reduce((s, d) => s + d.open_interest, 0);
    // CoinGecko gives no funding interval per venue, so the rate is "per funding period" (mostly 8h), not normalized.
    // Open-interest weighted; the fetch is cached 5 min, so it does not flip every minute.
    const fundingPct = top.length ? top.reduce((s, d) => s + d.funding_rate * d.open_interest, 0) / oi : 0;
    const perpsCrowd = top.length ? {
      openInterestUsd: oi,
      fundingPct,
      fundingState: fundingState(fundingPct),
      venues: top.map((d) => ({ market: d.market, fundingPct: d.funding_rate, openInterestUsd: d.open_interest })),
    } : null;
    const hourly: Candle[] = oh.map(([t, o, h, l, c]: number[]) => ({ t, o, h, l, c }));
    return json({ symbol, price: px[id].usd, change24h: px[id].usd_24h_change, hourly, ...badHours(hourly), perpsCrowd, source: "CoinGecko" });
  } catch (e) {
    return json({ error: String(e) }, 502);
  }
}
