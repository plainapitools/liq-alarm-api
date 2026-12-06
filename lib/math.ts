// Pure math, no network. Used by routes and scripts/check.ts.
export type Candle = { t: number; o: number; h: number; l: number; c: number };
export const THRESH = [1, 2, 3, 5, 10] as const;
type Probs = { p1: number; p2: number; p3: number; p5: number; p10: number };

function frac(cs: Candle[], move: (c: Candle) => number): Probs {
  const out = {} as Probs;
  for (const t of THRESH) out[`p${t}` as keyof Probs] = cs.length ? cs.filter((c) => c.o > 0 && move(c) >= t / 100).length / cs.length : 0;
  return out;
}

/** Share of 1h candles whose move reached 1/2/3/5/10%: full range, down (open-low), up (high-open). */
export function badHours(cs: Candle[]) {
  return {
    badHour: frac(cs, (c) => (c.h - c.l) / c.o),
    badHourDirectional: { down: frac(cs, (c) => (c.o - c.l) / c.o), up: frac(cs, (c) => (c.h - c.o) / c.o) },
  };
}

export type Snap = { symbol: string; side: "long" | "short"; size: number; liq: number | null };
export type Level = { price: number; usd: number; side: "long" | "short"; distancePct: number };

/** Liquidation clusters in 0.5% bins within +/-rangePct of price; top n by usd. distancePct is signed (negative = below price). */
export function clusters(ps: Snap[], symbol: string, price: number, rangePct = 25, n = 8, bin = 0.5): { levels: Level[]; counted: number } {
  const m = new Map<number, { usd: number; pu: number; side: "long" | "short" }>();
  let counted = 0;
  for (const p of ps) {
    if (p.symbol !== symbol || p.liq == null || !(p.size > 0)) continue;
    if (p.side === "long" ? p.liq >= price : p.liq <= price) continue; // not reachable by price
    const d = ((p.liq - price) / price) * 100;
    if (Math.abs(d) > rangePct) continue;
    const k = Math.round(d / bin), usd = p.size * p.liq, e = m.get(k) ?? { usd: 0, pu: 0, side: p.side };
    e.usd += usd; e.pu += usd * p.liq; m.set(k, e); counted++;
  }
  const levels = [...m.values()].sort((a, b) => b.usd - a.usd).slice(0, n).map((e) => {
    const pr = e.pu / e.usd;
    return { price: pr, usd: e.usd, side: e.side, distancePct: ((pr - price) / price) * 100 };
  });
  return { levels, counted };
}

/** Funding is per funding period (mostly 8h). Neutral baseline is about +0.01%; crowded only well beyond it. */
export function fundingState(pct: number): "longs" | "shorts" | "neutral" {
  return pct > 0.03 ? "longs" : pct < -0.01 ? "shorts" : "neutral";
}
