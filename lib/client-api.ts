// Browser se apne hi backend ko call. Koi key browser me nahi hoti.
export type AiTask = "assistant" | "who-is-criminal" | "summarizer" | "recommender" | "draft";

export async function callAi(task: AiTask, input: string, language: string): Promise<string | null> {
  try {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task, input, language }),
    });
    const data = (await res.json()) as { ok?: boolean; answer?: string };
    return res.ok && data.ok && data.answer ? data.answer : null;
  } catch {
    return null;
  }
}
