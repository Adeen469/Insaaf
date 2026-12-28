import { aiConfigured, runAi, type AiTask } from "@/lib/server/ai";
import { cleanString, fail, json, rateLimit, readJson, sameOrigin } from "@/lib/server/security";
import { LANGUAGES } from "@/lib/i18n";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TASKS: AiTask[] = ["assistant", "who-is-criminal", "summarizer", "recommender", "draft"];
const MAX_INPUT: Record<AiTask, number> = {
  assistant: 4000,
  "who-is-criminal": 6000,
  summarizer: 20000,
  recommender: 6000,
  draft: 6000,
};

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, "forbidden");
  if (!rateLimit(req, 10)) return fail(429, "rate_limited");
  const body = await readJson(req);
  if (!body) return fail(400, "invalid_body");

  const task = body.task as AiTask;
  if (!TASKS.includes(task)) return fail(400, "invalid_task");
  const input = cleanString(body.input, MAX_INPUT[task]);
  if (!input) return fail(400, "invalid_input");
  const language =
    typeof body.language === "string" && LANGUAGES.some((l) => l.code === body.language)
      ? body.language
      : "hinglish";

  if (!aiConfigured()) return fail(503, "ai_not_configured");
  const answer = await runAi(task, input, language);
  if (!answer) return fail(502, "ai_unavailable");
  return json({ ok: true, answer });
}
