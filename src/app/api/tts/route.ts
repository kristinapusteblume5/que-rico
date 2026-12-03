import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE, verifyToken } from "@/lib/auth";
import { audioConfigured, synthesize } from "@/lib/openai";

// GET, damit Vercel jede Vertonung zwischenspeichert: Jeder Text kostet nur beim ersten Abspielen.
export async function GET(req: Request) {
  const text = (new URL(req.url).searchParams.get("t") ?? "").trim().slice(0, 1800);
  if (!text) return NextResponse.json({ error: "empty" }, { status: 400 });
  if (!audioConfigured()) return NextResponse.json({ error: "not-configured" }, { status: 503 });
  const jar = await cookies();
  if (!verifyToken(jar.get(COOKIE)?.value)) return NextResponse.json({ error: "login" }, { status: 401 });
  try {
    const audio = await synthesize(text);
    return new NextResponse(audio, {
      headers: {
        "content-type": "audio/mpeg",
        "cache-control": "public, max-age=31536000, s-maxage=31536000, immutable",
      },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
}
