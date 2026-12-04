import "server-only";

// Aufruf der Claude-API. Der Schlüssel bleibt auf dem Server (Umgebungsvariable in Vercel).

export class AiNotConfigured extends Error {}

type Tool = { name: string; description: string; input_schema: object };

/** Welche KI? Anthropic (bezahlt), sonst Gemini (Gratis-Kontingent). */
export const aiProvider = () => (process.env.ANTHROPIC_API_KEY ? "anthropic" : process.env.GEMINI_API_KEY ? "gemini" : null);
export const aiConfigured = () => !!aiProvider();

export async function callTool(opts: { system: string; user: string; tool: Tool; maxTokens?: number }): Promise<unknown> {
  const provider = aiProvider();
  if (!provider) throw new AiNotConfigured();
  return provider === "anthropic" ? callClaude(opts) : callGemini(opts);
}

// Gemini im Gratis-Kontingent ist zeitweise überlastet (503) oder kurz begrenzt (429).
// Dann kurz warten und erneut versuchen; zuletzt auf das kleinere „Lite“-Modell ausweichen.
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const RETRY = new Set([429, 500, 503, 504]);

async function callGemini(opts: { system: string; user: string; tool: Tool; maxTokens?: number }): Promise<unknown> {
  const main = process.env.GEMINI_MODEL || "gemini-flash-latest";
  const fallback = process.env.GEMINI_FALLBACK_MODEL || "gemini-flash-lite-latest";
  const attempts = [main, main, fallback, fallback];
  let lastError: unknown;
  for (let i = 0; i < attempts.length; i++) {
    if (i > 0) await sleep(i === 1 ? 1200 : 2000);
    try {
      return await geminiOnce(attempts[i], opts);
    } catch (e) {
      lastError = e;
      const status = (e as { status?: number }).status;
      if (status && !RETRY.has(status) && status !== 404) throw e; // z. B. falscher Schlüssel: nicht wiederholen
      if (status === 404 && attempts[i] === fallback) throw e;
      if (status === 404) i = 1; // Hauptmodell gibt es nicht → direkt zum Ersatzmodell
    }
  }
  throw lastError;
}

async function geminiOnce(model: string, { system, user, tool, maxTokens = 2000 }: { system: string; user: string; tool: Tool; maxTokens?: number }) {
  const base = process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com";
  const res = await fetch(`${base}/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: { responseMimeType: "application/json", responseJsonSchema: tool.input_schema, maxOutputTokens: Math.max(maxTokens, 4000) },
    }),
    signal: AbortSignal.timeout(25_000),
  });
  if (!res.ok) {
    const err = new Error(`Gemini ${res.status} (${model}): ${(await res.text().catch(() => "")).slice(0, 300)}`) as Error & { status: number };
    err.status = res.status;
    throw err;
  }
  const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Gemini (${model}): keine gültige JSON-Antwort`);
  }
}

async function callClaude({ system, user, tool, maxTokens = 2000 }: { system: string; user: string; tool: Tool; maxTokens?: number }): Promise<unknown> {
  const key = process.env.ANTHROPIC_API_KEY!;
  const base = process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com";
  const res = await fetch(`${base}/v1/messages`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.AI_MODEL || "claude-sonnet-5-5",
      max_tokens: maxTokens,
      system,
      messages: [{ role: "user", content: user }],
      tools: [tool],
      tool_choice: { type: "tool", name: tool.name },
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Claude ${res.status}: ${detail.slice(0, 300)}`);
  }
  const data = (await res.json()) as { content?: { type: string; name?: string; input?: unknown }[] };
  const block = data.content?.find((c) => c.type === "tool_use" && c.name === tool.name);
  if (!block) throw new Error("Claude: keine strukturierte Antwort");
  return block.input;
}
