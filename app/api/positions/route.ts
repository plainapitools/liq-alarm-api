import { B58, json, OPTIONS } from "@/lib/util";
export { OPTIONS };

export const dynamic = "force-dynamic";
const usd = (s: string) => Number(s) / 1e6; // Jupiter returns 6-decimal integers as strings

export async function GET(req: Request) {
  const owner = new URL(req.url).searchParams.get("owner") ?? "";
  if (!B58.test(owner)) return json({ error: "owner must be a base58 address" }, 400);
  const r = await fetch(`https://perps-api.jup.ag/v2/positions?walletAddress=${owner}`, { headers: { "x-client-platform": "jupiter.cli" }, cache: "no-store", signal: AbortSignal.timeout(15000) }).catch(() => null);
  if (!r?.ok) return json({ error: `jupiter perps api ${r?.status ?? "unreachable"}` }, 502);
  const d = await r.json();
  const positions = (d.dataList ?? []).filter((p: any) => ["SOL", "ETH", "BTC"].includes(p.asset)).map((p: any) => {
    const markPrice = usd(p.markPriceUsd), liqPrice = usd(p.liquidationPriceUsd);
    return {
      pubkey: p.positionPubkey, market: p.asset, side: p.side, sizeUsd: usd(p.sizeUsd), collateralUsd: usd(p.collateralUsd),
      leverage: Number(p.leverage), entryPrice: usd(p.entryPriceUsd), markPrice, liqPrice,
      distancePct: (Math.abs(markPrice - liqPrice) / markPrice) * 100, pnlUsd: usd(p.pnlAfterFeesUsd),
    };
  });
  return json({ owner, positions, updatedAt: Date.now() });
}
