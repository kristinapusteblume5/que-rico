import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { aiProvider } from "@/lib/ai/claude";
import { COOKIE, verifyToken } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const provider = aiProvider();
  const configured = !!provider && !!process.env.APP_PASSWORD;
  const jar = await cookies();
  const authed = configured && verifyToken(jar.get(COOKIE)?.value);
  const audio = !!process.env.OPENAI_API_KEY;
  // Stimme braucht nur OpenAI + Login; Korrektur braucht zusätzlich Anthropic
  const audioAuthed = audio && !!process.env.APP_PASSWORD && verifyToken(jar.get(COOKIE)?.value);
  return NextResponse.json({ configured, authed, audio, audioAuthed, provider });
}
