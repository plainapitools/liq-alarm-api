import { B58, json, OPTIONS } from "@/lib/util";
export { OPTIONS };

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || !B58.test(b.positionPubkey ?? "")) return json({ error: "positionPubkey must be base58" }, 400);
  const receiveToken = b.receiveToken ?? "USDC";
  if (!["USDC", "SOL", "ETH", "BTC", "USDT"].includes(receiveToken)) return json({ error: "bad receiveToken" }, 400);
  const body: Record<string, unknown> = { positionPubkey: b.positionPubkey, receiveToken, maxSlippageBps: "200" };
  if (b.entirePosition) body.entirePosition = true;
  else {
    const n = b.sizeUsdDelta;
    if (typeof n !== "number" || !(n > 0) || n > 1e9) return json({ error: "give entirePosition:true or sizeUsdDelta (USD, number > 0)" }, 400);
    body.sizeUsdDelta = String(Math.round(n * 1e6)); // Jupiter wants 6-decimal integer USD
  }
  const r = await fetch("https://perps-api.jup.ag/v2/positions/decrease", {
    method: "POST", headers: { "content-type": "application/json", "x-client-platform": "jupiter.cli" }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000),
  }).catch(() => null);
  const d = await r?.json().catch(() => null);
  if (!r?.ok || !d?.serializedTxBase64) return json({ error: d?.message ?? d?.error ?? `jupiter perps api ${r?.status ?? "unreachable"}` }, 502);
  const q = d.quote ?? {};
  const summary = `${b.entirePosition ? "Close" : "Reduce by $" + b.sizeUsdDelta} position: receive ~$${(Number(q.transferAmountUsd) / 1e6).toFixed(2)} ${receiveToken}, fees $${(Number(q.totalFeeUsd) / 1e6).toFixed(2)}`;
  return json({ tx: d.serializedTxBase64, summary });
}
