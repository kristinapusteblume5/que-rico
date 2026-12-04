"use client";

// Sprachausgabe: natürliche Stimme über /api/tts (einmal erzeugt, danach zwischengespeichert),
// sonst die Stimme des Geräts. Die Entscheidung fällt sofort beim Tippen, damit iOS das
// Abspielen erlaubt (Audio darf nur direkt nach einer Berührung starten).

export type Region = "latam" | "es";

export interface SpeakOptions {
  region?: Region;
  /** relative Geschwindigkeit: 1 = normal, 0.85, 0.7 … */
  speed?: number;
  /** Zeichenposition im Text (bei der natürlichen Stimme aus dem Zeitverlauf geschätzt) */
  onBoundary?: (charIndex: number) => void;
  onEnd?: () => void;
}

import { useSyncExternalStore } from "react";

let natural = false; // natürliche Stimme verfügbar und angemeldet?
let current: HTMLAudioElement | null = null;
const listeners = new Set<() => void>();
const setNatural = (v: boolean) => {
  if (natural === v) return;
  natural = v;
  listeners.forEach((l) => l());
};

/** Reagiert in der Oberfläche darauf, ob die natürliche Stimme verfügbar ist. */
export function useNaturalVoice() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => natural,
    () => false,
  );
}

/** Einmal beim Start abfragen (und nach dem Anmelden erneut). */
export async function refreshVoiceStatus() {
  try {
    const s = await fetch("/api/status").then((r) => r.json());
    setNatural(!!s.audioAuthed);
  } catch {
    setNatural(false);
  }
  return natural;
}
if (typeof window !== "undefined") void refreshVoiceStatus();

export const hasNaturalVoice = () => natural;

export function canSpeak() {
  return typeof window !== "undefined" && (natural || "speechSynthesis" in window);
}

function pickVoice(region: Region) {
  const voices = window.speechSynthesis.getVoices();
  const pref = region === "es" ? ["es-ES"] : ["es-MX", "es-US", "es-419", "es-CO", "es-AR", "es-CL"];
  return voices.find((v) => pref.includes(v.lang.replace("_", "-"))) ?? voices.find((v) => v.lang.startsWith("es")) ?? null;
}

/** iPhone/Safari: Nach Mikrofon-Nutzung bleibt der Ton im „Telefonat“-Modus (stumm oder Ohrhörer).
 *  Mit der Audio-Session-API stellen wir vor dem Vorlesen wieder auf normale Wiedergabe. */
export function setAudioMode(mode: "playback" | "play-and-record" | "auto") {
  try {
    const s = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (s) s.type = mode;
  } catch {}
}

// Referenz halten: Safari bricht sonst manchmal mitten im Satz ab (Utterance wird aufgeräumt)
let lastUtterance: SpeechSynthesisUtterance | null = null;

function speakDevice(text: string, { region = "latam", speed = 1, onBoundary, onEnd }: SpeakOptions) {
  if (!("speechSynthesis" in window)) return false;
  try {
    const synth = window.speechSynthesis;
    setAudioMode("playback");
    // Safari bleibt nach Unterbrechungen (Anruf, App-Wechsel) manchmal „pausiert“ hängen
    if (synth.paused) synth.resume();
    const u = new SpeechSynthesisUtterance(text);
    lastUtterance = u;
    const voice = pickVoice(region);
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? (region === "es" ? "es-ES" : "es-MX");
    u.rate = 0.92 * speed;
    if (onBoundary) u.onboundary = (e) => onBoundary(e.charIndex);
    u.onend = () => {
      if (lastUtterance === u) lastUtterance = null;
      onEnd?.();
    };
    u.onerror = () => {
      if (lastUtterance === u) lastUtterance = null;
      onEnd?.();
    };
    synth.speak(u);
    return true;
  } catch {
    return false;
  }
}

export function speak(text: string, opts: SpeakOptions = {}) {
  if (typeof window === "undefined") return false;
  const interrupted = stopSpeaking();
  if (!natural) {
    // Direkt nach einem Abbruch kurz warten, sonst ignoriert Safari die neue Ausgabe
    if (interrupted) {
      setTimeout(() => speakDevice(text, opts), 150);
      return "speechSynthesis" in window;
    }
    return speakDevice(text, opts);
  }

  setAudioMode("playback");
  const audio = new Audio(`/api/tts?t=${encodeURIComponent(text.slice(0, 1800))}`);
  current = audio;
  audio.playbackRate = opts.speed ?? 1;
  audio.preservesPitch = true;
  let failed = false;
  audio.ontimeupdate = () => {
    if (opts.onBoundary && audio.duration) opts.onBoundary(Math.floor((audio.currentTime / audio.duration) * text.length));
  };
  audio.onended = () => {
    if (current === audio) current = null;
    opts.onEnd?.();
  };
  audio.onerror = () => {
    // z. B. abgemeldet oder Kontingent erschöpft: auf die Gerätestimme ausweichen
    if (failed) return;
    failed = true;
    setNatural(false);
    if (current === audio) current = null;
    if (!speakDevice(text, opts)) opts.onEnd?.();
  };
  audio.play().catch(() => audio.onerror?.(new Event("error")));
  return true;
}

/** Stoppt jede Ausgabe. Gibt zurück, ob die Gerätestimme gerade gesprochen hat. */
export function stopSpeaking(): boolean {
  let wasSpeaking = false;
  try {
    if (current) {
      current.onended = null;
      current.onerror = null;
      current.pause();
      current = null;
    }
    // Nur abbrechen, wenn wirklich etwas läuft: Ein cancel() direkt vor speak() verschluckt
    // in Safari auf dem iPhone sonst die nächste Ausgabe.
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        wasSpeaking = true;
        synth.cancel();
      }
    }
  } catch {}
  return wasSpeaking;
}
