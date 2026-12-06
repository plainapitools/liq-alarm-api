import { createPublicKey, verify } from "node:crypto";
import { B58 } from "./util.ts";

const ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const SPKI_ED25519 = Buffer.from("302a300506032b6570032100", "hex"); // DER prefix for a raw 32-byte ed25519 key

export function b58decode(s: string): Buffer {
  let n = 0n;
  for (const ch of s) n = n * 58n + BigInt(ALPHABET.indexOf(ch));
  const hex = n.toString(16);
  const body = n === 0n ? Buffer.alloc(0) : Buffer.from(hex.length % 2 ? "0" + hex : hex, "hex");
  return Buffer.concat([Buffer.alloc(s.length - s.replace(/^1+/, "").length), body]);
}

/** True if `signature` is the ed25519 signature of `message` by the key behind `address`. Stores nothing. */
export function verifyArm(address: string, message: Buffer, signature: Buffer): boolean {
  if (!B58.test(address) || signature.length !== 64) return false;
  const pub = b58decode(address);
  if (pub.length !== 32) return false;
  try {
    return verify(null, message, createPublicKey({ key: Buffer.concat([SPKI_ED25519, pub]), format: "der", type: "spki" }), signature);
  } catch {
    return false;
  }
}

