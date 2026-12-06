import { verifyArm } from "@/lib/arm";
import { json, OPTIONS } from "@/lib/util";
export { OPTIONS };

export const dynamic = "force-dynamic";

// message and signature are base64 (as the wallet returns them). The signed text must name this address and the arm statement.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b.address !== "string" || typeof b.message !== "string" || typeof b.signature !== "string")
    return json({ error: "need {address, message, signature}" }, 400);
  const message = Buffer.from(b.message, "base64");
  const text = message.toString("utf8");
  if (!text.includes(b.address) || !text.includes("Arm Liq Alarm")) return json({ ok: false, error: "message does not match" }, 400);
  const ok = verifyArm(b.address, message, Buffer.from(b.signature, "base64"));
  return json({ ok }, ok ? 200 : 400);
}
