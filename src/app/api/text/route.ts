import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { AiNotConfigured, callTool } from "@/lib/ai/claude";
import { clip, guard } from "@/lib/ai/guard";
import { textSystem, textTool, textUser } from "@/lib/ai/prompts";
import { normalizeArticle } from "@/lib/ai/validate";

export const maxDuration = 60;

export async function POST(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const body = await req.json().catch(() => ({}));
  const list = (v: unknown, n: number) => (Array.isArray(v) ? v.map((x) => clip(x, 60)).filter(Boolean).slice(0, n) : []);
  const topic = clip(body.topic, 80) || "Alltag";
  try {
    const raw = await callTool({
      system: textSystem(Number(body.share) || 0),
      user: textUser({ topic, kind: clip(body.kind, 40) || "kurze Geschichte", focus: list(body.focus, 3), words: list(body.words, 6) }),
      tool: textTool,
      maxTokens: 4000,
    });
    const article = normalizeArticle(raw, { topic, level: "A2–B1", id: randomBytes(3).toString("hex") });
    if (!article) return NextResponse.json({ error: "failed" }, { status: 502 });
    return NextResponse.json(article);
  } catch (e) {
    if (e instanceof AiNotConfigured) return NextResponse.json({ error: "not-configured" }, { status: 503 });
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
}
