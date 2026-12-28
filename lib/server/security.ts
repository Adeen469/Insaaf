// Server-only security helpers. Auth baad me aayega; tab tak ye layer har API ko bachati hai:
// same-origin check, body size limit, rate limit, no-store, generic errors (koi internal detail leak nahi).

const MAX_BODY = 32_768; // 32 KB
const WINDOW_MS = 60_000;
const buckets = new Map<string, { count: number; reset: number }>();

export function clientKey(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return fwd || req.headers.get("x-real-ip") || "unknown";
}

/** Per-IP rate limit. Serverless par per-instance hai; auth ke baad Redis/Upstash par jayega. */
export function rateLimit(req: Request, limit: number): boolean {
  const now = Date.now();
  const key = clientKey(req);
  const b = buckets.get(key);
  if (!b || now > b.reset) {
    buckets.set(key, { count: 1, reset: now + WINDOW_MS });
    if (buckets.size > 10_000) buckets.clear();
    return true;
  }
  b.count += 1;
  return b.count <= limit;
}

/** POST sirf apni site se (CSRF / bahar ke abuse ke khilaf pehli deewar). */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

export function json(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

export function fail(status: number, error: string): Response {
  return json({ ok: false, error }, status);
}

/** JSON body size-limit ke saath padho; galat type/size par null. */
export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return null;
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > MAX_BODY) return null;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY) return null;
    const parsed = JSON.parse(text) as unknown;
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

/** String field validate karo: type, trim, length. Control characters hatao. */
export function cleanString(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const s = v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  return s.length >= 1 && s.length <= max ? s : null;
}
