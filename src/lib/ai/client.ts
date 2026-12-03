"use client";

import type { Article } from "../types";
import type { AiError, FeedbackRequest, FeedbackResult, TextRequest } from "./types";

export type AiResult<T> = { ok: true; data: T } | { ok: false; error: AiError };

async function post<T>(url: string, body: unknown): Promise<AiResult<T>> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    if (res.status === 503) return { ok: false, error: "not-configured" };
    if (res.status === 401) return { ok: false, error: "login" };
    if (!res.ok) return { ok: false, error: "failed" };
    return { ok: true, data: (await res.json()) as T };
  } catch {
    return { ok: false, error: "offline" };
  }
}

export const getFeedback = (r: FeedbackRequest) => post<FeedbackResult>("/api/feedback", r);
export const generateText = (r: TextRequest) => post<Article>("/api/text", r);

export async function transcribeAudio(blob: Blob): Promise<AiResult<{ text: string }>> {
  const form = new FormData();
  form.append("audio", blob, "aufnahme");
  try {
    const res = await fetch("/api/transcribe", { method: "POST", body: form });
    if (res.status === 503) return { ok: false, error: "not-configured" };
    if (res.status === 401) return { ok: false, error: "login" };
    if (!res.ok) return { ok: false, error: "failed" };
    return { ok: true, data: await res.json() };
  } catch {
    return { ok: false, error: "offline" };
  }
}
