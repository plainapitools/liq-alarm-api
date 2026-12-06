export const CORS = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type" };
export const json = (b: unknown, status = 200) => Response.json(b, { status, headers: CORS });
export const OPTIONS = () => new Response(null, { status: 204, headers: CORS });
export const B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
export const SYMBOLS = ["SOL", "ETH", "BTC"] as const;
export const COIN: Record<string, string> = { SOL: "solana", ETH: "ethereum", BTC: "bitcoin" };

export async function cg(path: string, revalidate: number) {
  const r = await fetch(`https://pro-api.coingecko.com/api/v3${path}`, {
    headers: { "x-cg-pro-api-key": process.env.COINGECKO_PRO_KEY ?? "" },
    next: { revalidate }, signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error(`coingecko ${r.status}`);
  return r.json();
}

export function sym(req: Request) {
  const s = new URL(req.url).searchParams.get("symbol")?.toUpperCase() ?? "";
  return (SYMBOLS as readonly string[]).includes(s) ? s : null;
}
