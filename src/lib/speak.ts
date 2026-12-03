// Vorläufige Sprachausgabe über die Stimme des Geräts.
// In Schritt 5 kommt hier natürliches Text-to-Speech dazu (einmal erzeugt, in Supabase gespeichert).
// Die Schnittstelle bleibt gleich, damit die Oberfläche nicht angepasst werden muss.

export type Region = "latam" | "es";

export interface SpeakOptions {
  region?: Region;
  rate?: number;
  onBoundary?: (charIndex: number) => void;
  onEnd?: () => void;
}

function pickVoice(region: Region) {
  const voices = window.speechSynthesis.getVoices();
  const pref = region === "es" ? ["es-ES"] : ["es-MX", "es-US", "es-419", "es-CO", "es-AR", "es-CL"];
  return voices.find((v) => pref.includes(v.lang.replace("_", "-"))) ?? voices.find((v) => v.lang.startsWith("es")) ?? null;
}

export function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speak(text: string, { region = "latam", rate = 0.92, onBoundary, onEnd }: SpeakOptions = {}) {
  if (!canSpeak()) return false;
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const voice = pickVoice(region);
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? (region === "es" ? "es-ES" : "es-MX");
    u.rate = rate;
    if (onBoundary) u.onboundary = (e) => onBoundary(e.charIndex);
    u.onend = () => onEnd?.();
    u.onerror = () => onEnd?.();
    synth.speak(u);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking() {
  try {
    if (canSpeak()) window.speechSynthesis.cancel();
  } catch {}
}
