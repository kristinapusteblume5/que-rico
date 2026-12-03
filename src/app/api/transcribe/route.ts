import { NextResponse } from "next/server";
import { guard } from "@/lib/ai/guard";
import { audioConfigured, transcribe } from "@/lib/openai";

export const maxDuration = 60;
const MAX = 4 * 1024 * 1024; // ca. 4 MB – reicht für einige Minuten

export async function POST(req: Request) {
  if (!audioConfigured()) return NextResponse.json({ error: "not-configured" }, { status: 503 });
  const denied = await guard();
  if (denied) return denied;
  const form = await req.formData().catch(() => null);
  const file = form?.get("audio");
  if (!(file instanceof Blob) || file.size === 0) return NextResponse.json({ error: "empty" }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: "too-long" }, { status: 413 });
  const ext = file.type.includes("mp4") || file.type.includes("m4a") ? "m4a" : file.type.includes("ogg") ? "ogg" : file.type.includes("wav") ? "wav" : "webm";
  try {
    const text = await transcribe(file, `aufnahme.${ext}`);
    return NextResponse.json({ text });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
}
