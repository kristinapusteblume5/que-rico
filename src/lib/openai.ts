import "server-only";

// Stimme (Text-to-Speech) und Transkription (Speech-to-Text) über OpenAI.
// Modelle und Stimme sind per Umgebungsvariable änderbar.

const base = () => process.env.OPENAI_BASE_URL || "https://api.openai.com";
export const audioConfigured = () => !!process.env.OPENAI_API_KEY;

const VOICE_INSTRUCTIONS =
  "Habla en español latinoamericano (acento mexicano neutro), con voz cálida y natural, como una amiga que lee una historia en voz alta. Ritmo tranquilo y claro, sin exagerar.";

export async function synthesize(text: string): Promise<ArrayBuffer> {
  const res = await fetch(`${base()}/v1/audio/speech`, {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: process.env.TTS_MODEL || "gpt-4o-mini-tts",
      voice: process.env.TTS_VOICE || "coral",
      input: text,
      instructions: VOICE_INSTRUCTIONS,
      response_format: "mp3",
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!res.ok) throw new Error(`TTS ${res.status}: ${(await res.text().catch(() => "")).slice(0, 200)}`);
  return res.arrayBuffer();
}

export async function transcribe(file: Blob, filename: string): Promise<string> {
  const form = new FormData();
  form.append("file", file, filename);
  form.append("model", process.env.STT_MODEL || "gpt-4o-mini-transcribe");
  form.append("language", "es");
  // Hinweis an das Modell: Lernerin – Fehler NICHT glätten, sonst sieht die Korrektur sie nicht
  form.append("prompt", "Transcribe exactly what is said, including grammar mistakes. The speaker is learning Spanish.");
  const res = await fetch(`${base()}/v1/audio/transcriptions`, {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: form,
    signal: AbortSignal.timeout(60_000),
  });
  if (!res.ok) throw new Error(`STT ${res.status}: ${(await res.text().catch(() => "")).slice(0, 200)}`);
  const data = (await res.json()) as { text?: string };
  return (data.text ?? "").trim();
}
