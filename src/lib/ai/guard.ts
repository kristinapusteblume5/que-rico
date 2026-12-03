import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE, verifyToken } from "../auth.ts";
import { aiConfigured } from "./claude.ts";

/** Prüft Login und Einrichtung. Gibt eine Fehlerantwort zurück – oder null, wenn alles passt. */
export async function guard() {
  if (!aiConfigured() || !process.env.APP_PASSWORD) return NextResponse.json({ error: "not-configured" }, { status: 503 });
  const jar = await cookies();
  if (!verifyToken(jar.get(COOKIE)?.value)) return NextResponse.json({ error: "login" }, { status: 401 });
  return null;
}

export const clip = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
