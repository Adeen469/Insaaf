import { LAWS } from "@/lib/laws";
import { fail, json, rateLimit } from "@/lib/server/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Law search API. Abhi sample dataset hai; asal bare-text dataset backend phase me yahin lagega.
export function GET(req: Request) {
  if (!rateLimit(req, 60)) return fail(429, "rate_limited");
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").slice(0, 120).toLowerCase();
  const kind = url.searchParams.get("kind") ?? "all";
  if (!["all", "article", "bns", "ipc"].includes(kind)) return fail(400, "invalid_kind");
  const laws = LAWS.filter(
    (l) =>
      (kind === "all" || (kind === "article" && l.article) || (kind === "bns" && l.bns) || (kind === "ipc" && l.ipc)) &&
      (l.title + l.summary).toLowerCase().includes(q)
  );
  return json({ ok: true, count: laws.length, laws });
}
