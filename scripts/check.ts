import assert from "node:assert/strict";
import { badHours, clusters, fundingState } from "../lib/math.ts";
import { b58decode, verifyArm } from "../lib/arm.ts";

// 4 candles: ranges 0.5%, 2%, 6%, 12% of open 100
const cs = [
  { t: 0, o: 100, h: 100.3, l: 99.8, c: 100 }, // range .5, down .2, up .3
  { t: 1, o: 100, h: 100.5, l: 98.5, c: 100 }, // range 2, down 1.5, up .5
  { t: 2, o: 100, h: 101, l: 95, c: 100 },     // range 6, down 5, up 1
  { t: 3, o: 100, h: 112, l: 100, c: 112 },    // range 12, down 0, up 12
];
const r = badHours(cs);
assert.deepEqual(r.badHour, { p1: 0.75, p2: 0.75, p3: 0.5, p5: 0.5, p10: 0.25 });
assert.deepEqual(r.badHourDirectional.down, { p1: 0.5, p2: 0.25, p3: 0.25, p5: 0.25, p10: 0 });
assert.deepEqual(r.badHourDirectional.up, { p1: 0.5, p2: 0.25, p3: 0.25, p5: 0.25, p10: 0.25 });

// price 100: two longs at 90.1/90.2 share a bin; short at 110; long above price ignored; out of range ignored; wrong symbol ignored
const ps = [
  { symbol: "SOL", side: "long" as const, size: 10, liq: 90.1 },
  { symbol: "SOL", side: "long" as const, size: 10, liq: 90.2 },
  { symbol: "SOL", side: "short" as const, size: 1, liq: 110 },
  { symbol: "SOL", side: "long" as const, size: 99, liq: 105 },
  { symbol: "SOL", side: "long" as const, size: 99, liq: 50 },
  { symbol: "ETH", side: "long" as const, size: 99, liq: 95 },
];
const c = clusters(ps, "SOL", 100);
assert.equal(c.counted, 3);
assert.equal(c.levels.length, 2);
assert.equal(c.levels[0].side, "long");
assert.ok(Math.abs(c.levels[0].usd - (901 + 902)) < 1e-9);
assert.ok(c.levels[0].distancePct < -9.7 && c.levels[0].distancePct > -9.9);
assert.equal(c.levels[1].side, "short");

assert.deepEqual([0.0065, 0.031, -0.011, -0.005, 0.03].map(fundingState), ["neutral", "longs", "shorts", "neutral", "neutral"]);

// arm: a real ed25519 signature verifies, a tampered message does not
import { generateKeyPairSync, sign } from "node:crypto";
const A = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const b58 = (b: Buffer) => { let n = BigInt("0x" + b.toString("hex")), o = ""; while (n > 0n) { o = A[Number(n % 58n)] + o; n /= 58n; } return "1".repeat(b.findIndex((x) => x !== 0) < 0 ? b.length : b.findIndex((x) => x !== 0)) + o; };
const kp = generateKeyPairSync("ed25519");
const raw = (kp.publicKey.export({ format: "der", type: "spki" }) as Buffer).subarray(12);
const addr = b58(raw);
assert.deepEqual(b58decode(addr), raw);
const msg = Buffer.from("Arm Liq Alarm " + addr), sig = sign(null, msg, kp.privateKey);
assert.ok(verifyArm(addr, msg, sig));
assert.ok(!verifyArm(addr, Buffer.from("Arm Liq Alarm x"), sig));
console.log("check ok");
