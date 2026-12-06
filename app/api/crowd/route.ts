import { clusters, type Snap } from "@/lib/math";
import { cg, COIN, json, OPTIONS, sym } from "@/lib/util";
export { OPTIONS };

// Written every ~10 min by a GitHub Action in plainapitools/liquidation-wall.
const SNAPSHOT = "https://raw.githubusercontent.com/plainapitools/liquidation-wall/data/snapshot.json";

export async function GET(req: Request) {
  const symbol = sym(req);
  if (!symbol) return json({ error: "symbol must be SOL, ETH or BTC" }, 400);
  try {
    const id = COIN[symbol];
    const [px, snap] = await Promise.all([
      cg(`/simple/price?ids=${id}&vs_currencies=usd`, 60),
      fetch(SNAPSHOT, { next: { revalidate: 120 }, signal: AbortSignal.timeout(15000) }).then((r) => { if (!r.ok) throw new Error(`snapshot ${r.status}`); return r.json(); }),
    ]);
    const price: number = px[id].usd;
    const { levels, counted } = clusters(snap.positions as Snap[], symbol, price);
    return json({ symbol, price, levels, positionsCounted: counted, snapshotAt: snap.at, source: "Liquidation Wall snapshot (Jupiter Perps + Pacifica); price by CoinGecko" });
  } catch (e) {
    return json({ error: String(e) }, 502);
  }
}
