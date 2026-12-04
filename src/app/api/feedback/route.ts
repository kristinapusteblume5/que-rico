import { NextResponse } from "next/server";
import { AiNotConfigured, callTool } from "@/lib/ai/claude";
import { clip, guard } from "@/lib/ai/guard";
import { feedbackSystem, feedbackTool, feedbackUser } from "@/lib/ai/prompts";
import { normalizeFeedback } from "@/lib/ai/validate";

export const maxDuration = 60;

export async function POST(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const body = await req.json().catch(() => ({}));
  const answer = clip(body.answer, 2000).trim();
  if (!answer) return NextResponse.json({ error: "empty" }, { status: 400 });
  const share = Number(body.share) || 0;
  try {
    const raw = await callTool({
      system: feedbackSystem(share),
      user: feedbackUser({ task: clip(body.task, 500), answer, focus: clip(body.focus, 80) }),
      tool: feedbackTool,
      maxTokens: 1500,
    });
    const result = normalizeFeedback(raw);
    if (!result) return NextResponse.json({ error: "failed" }, { status: 502 });
    return NextResponse.json(result);
  } catch (e) {
    if (e instanceof AiNotConfigured) return NextResponse.json({ error: "not-configured" }, { status: 503 });
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
}
