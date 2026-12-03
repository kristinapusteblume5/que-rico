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

async function callGemini({ system, user, tool, maxTokens = 2000 }: { system: string; user: string; tool: Tool; maxTokens?: number }): Promise<unknown> {
  const base = process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com";
  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  const res = await fetch(`${base}/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: { responseMimeType: "application/json", responseJsonSchema: tool.input_schema, maxOutputTokens: Math.max(maxTokens, 4000) },
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
  const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Gemini: keine gültige JSON-Antwort");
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
