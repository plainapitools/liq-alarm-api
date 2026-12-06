import { badHours, type Candle } from "@/lib/math";
import { cg, COIN, json, OPTIONS, sym } from "@/lib/util";
export { OPTIONS };

export async function GET(req: Request) {
  const symbol = sym(req);
  if (!symbol) return json({ error: "symbol must be SOL, ETH or BTC" }, 400);
  try {
    const id = COIN[symbol];
    const [px, oh] = await Promise.all([
      cg(`/simple/price?ids=${id}&vs_currencies=usd&include_24hr_change=true`, 60),
      cg(`/coins/${id}/ohlc?vs_currency=usd&days=30&interval=hourly`, 300),
    ]);
    const hourly: Candle[] = oh.map(([t, o, h, l, c]: number[]) => ({ t, o, h, l, c }));
    return json({ symbol, price: px[id].usd, change24h: px[id].usd_24h_change, hourly, ...badHours(hourly), source: "CoinGecko" });
  } catch (e) {
    return json({ error: String(e) }, 502);
  }
}
