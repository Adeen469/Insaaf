import { aiConfigured } from "@/lib/server/ai";
import { json, rateLimit, fail } from "@/lib/server/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(req: Request) {
  if (!rateLimit(req, 60)) return fail(429, "rate_limited");
  return json({ ok: true, service: "insaaf-api", ai: aiConfigured() ? "configured" : "not_configured" });
}
