import { NextResponse } from "next/server";
import { checkPassword, COOKIE, createToken, MAX_AGE } from "@/lib/auth";

export async function POST(req: Request) {
  const { password } = await req.json().catch(() => ({ password: "" }));
  // kleine Verzögerung gegen Ausprobieren
  await new Promise((r) => setTimeout(r, 400));
  if (!process.env.APP_PASSWORD) return NextResponse.json({ error: "not-configured" }, { status: 503 });
  if (typeof password !== "string" || !checkPassword(password)) return NextResponse.json({ error: "wrong" }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, createToken(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: MAX_AGE, path: "/" });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE);
  return res;
}
